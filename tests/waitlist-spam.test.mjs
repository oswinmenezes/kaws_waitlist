// Run from kaws_waitlist with node --test tests/waitlist-spam.test.mjs.
// No network, Firebase credentials, or running emulator required.
import { test } from "node:test";
import assert from "node:assert/strict";
import { build } from "vite";
import { signup } from "../functions/signup.mjs";

const data = {
  name: "Test Person", email: "test@example.com", consent: true, policyVersion: "2026-12-26",
};

test("the current form filters the trap, fast submissions and missing consent before Firebase", async t => {
  // Exercise the actual client through its callable boundary, never the live project.
  const [bundle] = await build({
    configFile: false, envFile: false, logLevel: "error",
    define: Object.fromEntries(["FIREBASE_API_KEY", "FIREBASE_APP_ID", "FIREBASE_PROJECT_ID",
      "RECAPTCHA_ENTERPRISE_SITE_KEY"].map(k => ["import.meta.env.VITE_" + k, '"demo"'])),
    plugins: [{
      name: "record-waitlist", enforce: "pre",
      resolveId(id) {
        if (["firebase/app", "firebase/app-check", "firebase/functions"].includes(id)) return "\0" + id;
        if (id === "firebase/firestore") throw Error("The form must not write directly to Firestore");
      },
      load(id) {
        if (id === "\0firebase/app") return "export const initializeApp = () => ({});";
        if (id === "\0firebase/app-check") return `
          export class CustomProvider {}
          export class ReCaptchaEnterpriseProvider {}
          export const initializeAppCheck = () => ({});
          export const getToken = async () => { if (window.deny) throw Error("Not verified"); };
        `;
        if (id === "\0firebase/functions") return `
          export const getFunctions = () => ({});
          export function connectFunctionsEmulator() {}
          export const httpsCallable = (_, name) => async payload => {
            window.sent.push({ name, payload });
            if (window.failure) throw window.failure;
            return { data: { status: "success" } };
          };
        `;
      },
    }],
    build: { write: false, lib: { entry: "src/lib/waitlist.ts", formats: ["es"] },
      rolldownOptions: { output: { codeSplitting: false } } },
  });
  const entry = bundle.output.find(file => file.isEntry);
  assert.ok(Object.hasOwn(entry.modules, "\0firebase/functions"));
  globalThis.window = { location: { search: "" }, sent: [] };
  t.after(() => { delete globalThis.window; });
  const { submitWaitlist } = await import("data:text/javascript;base64," + Buffer.from(entry.code).toString("base64"));
  const form = { ...data, website: "", startedAt: Date.now() - 3000 };
  assert.equal((await submitWaitlist({ ...form, website: "filled" })).status, "success");
  await assert.rejects(submitWaitlist({ ...form, startedAt: Date.now() }), { kind: "invalid" });
  await assert.rejects(submitWaitlist({ ...form, consent: false }), { kind: "invalid" });
  assert.equal(window.sent.length, 0);
  await submitWaitlist({ ...form, email: " TEST@example.com " });
  assert.deepEqual(window.sent, [{ name: "joinWaitlist", payload: data }]);
  window.deny = true;
  await assert.rejects(submitWaitlist(form), { kind: "unverified" });
  assert.equal(window.sent.length, 1);
  window.deny = false;
  window.failure = { code: "functions/resource-exhausted", details: { retryAfter: 49 } };
  await assert.rejects(submitWaitlist(form), { kind: "limited", message: /49 seconds/ });
  window.failure = { code: "functions/permission-denied" };
  await assert.rejects(submitWaitlist(form), { kind: "unverified" });
  window.failure = { code: "functions/invalid-argument" };
  await assert.rejects(submitWaitlist(form), { kind: "invalid" });
});

// Serial in-memory transactions model committed state, not Firestore's locking or retries.
function fixture() {
  let time = 10_000_000;
  let tail = Promise.resolve();
  const records = new Map();
  const db = {
    doc: path => path,
    runTransaction(callback) {
      tail = tail.then(async () => {
        const writes = new Map();
        const result = await callback({
          get(path) {
            assert.equal(writes.size, 0);
            return { exists: records.has(path), data: () => records.get(path) };
          },
          set(path, value) { writes.set(path, value); },
          create(path, value) { assert.ok(!records.has(path)); writes.set(path, value); },
        });
        for (const [k, v] of writes) records.set(k, v);
        return result;
      });
      return tail;
    },
  };
  return {
    db,
    send: (i, changes = {}, ip = "192.0.2.1") => signup({
      db, ip, secret: "unit-test-only", now: () => time, timestamp: () => time,
      data: { ...data, email: i + "@example.com", ...changes },
    }),
    advance(ms) { time += ms; },
    rows: () => [...records].filter(([path]) => path.startsWith("waitlist/")).map(([, v]) => v),
  };
}

test("five different emails pass, sixth waits, independent clients still work", async () => {
  const f = fixture();
  const results = await Promise.all(Array.from({ length: 6 }, (_, i) => f.send(i)));
  assert.equal(results.filter(r => r.status === "success").length, 5);
  assert.deepEqual(results[5], { status: "limited", retryAfter: 60 });
  assert.equal(f.rows().length, 5);
  assert.equal((await f.send(6, {}, "192.0.2.2")).status, "success");
  f.advance(59_999);
  assert.deepEqual(await f.send(7), { status: "limited", retryAfter: 1 });
  f.advance(1);
  assert.equal((await f.send(7)).status, "success");
});

test("duplicates consume quota without replacing a signup or disclosing membership", async () => {
  const f = fixture();
  await f.send(1);
  for (let i = 0; i < 4; i++) assert.equal((await f.send(1, { name: "Different" })).status, "success");
  assert.equal((await f.send(2)).status, "limited");
  assert.equal(f.rows().length, 1);
  assert.equal(f.rows()[0].name, data.name);
  assert.equal(f.rows()[0].status, "pending");
});

test("invalid payloads consume quota but never create signups", async () => {
  const f = fixture();
  for (const change of [{ name: "A" }, { email: "invalid" }, { consent: false },
    { status: "approved" }, { policyVersion: "old" }]) {
    assert.equal((await f.send(1, change)).status, "invalid");
  }
  assert.equal((await f.send(2)).status, "limited");
  assert.equal(f.rows().length, 0);
});

test("rolling hour limit works even if expired counters have not been deleted", async () => {
  const f = fixture();
  for (let i = 0; i < 20; i++) {
    assert.equal((await f.send(i)).status, "success");
    f.advance(15_000);
  }
  assert.deepEqual(await f.send(20), { status: "limited", retryAfter: 3300 });
  assert.equal(f.rows().length, 20);
  f.advance(3_300_000);
  assert.equal((await f.send(20)).status, "success");
});

test("missing client address or secret fails closed", async () => {
  await assert.rejects(signup({ ip: undefined, secret: "test", data }), /Missing trusted/);
  await assert.rejects(signup({ ip: "192.0.2.1", secret: "", data }), /Missing trusted/);
});

test("server accepts diverse names and refuses links, malformed addresses and server-owned fields", async () => {
  for (const name of ["Saranya E", "Ma'ria D'Souza-Iyer", "सिद्धार्थ शेनॉय"]) {
    assert.equal((await fixture().send(0, { name })).status, "success");
  }
  for (const bad of [
    ...["", "A", "x".repeat(81), " Padded", "www.example.com", "https://example.com", "<b>", "me@host"].map(name => ({ name })),
    ...["TEST@example.com", " test@example.com", "invalid", "a".repeat(255) + "@example.com"].map(email => ({ email })),
    { consent: "yes" }, { consent: undefined }, { createdAt: 0 }, { policyVersion: "2026-12-08" }, { extra: true },
  ]) {
    const f = fixture();
    assert.equal((await f.send(0, bad)).status, "invalid");
    assert.equal(f.rows().length, 0);
  }
});

test("IPv4 and its mapped IPv6 representation share one counter", async () => {
  const f = fixture();
  for (let i = 0; i < 5; i++) await f.send(i);
  assert.equal((await f.send(5, {}, "::ffff:192.0.2.1")).status, "limited");
});

test("callable requires the expected app and maps committed rate limits to retry responses", async t => {
  const f = fixture();
  // Exercise the actual handler with local adapters for the SDK and the database.
  const mocks = {
    "firebase-admin/app": "export function initializeApp() {}",
    "firebase-admin/firestore": `
      export const getFirestore = () => globalThis.demoWaitlistDb;
      export const FieldValue = { serverTimestamp: () => 123 };
    `,
    "firebase-functions/params": `
      export const defineSecret = () => ({ value: () => "test-only" });
      export const defineString = () => ({ value: () => "test-app" });
    `,
    "firebase-functions/v2/https": `
      export const onCall = (options, run) => ({ options, run });
      export class HttpsError extends Error {
        constructor(code, message, details) { super(message); this.code = code; this.details = details; }
      }
    `,
  };
  const [bundle] = await build({
    configFile: false, envFile: false, logLevel: "error",
    plugins: [{
      name: "local-admin", enforce: "pre",
      resolveId(id) { if (Object.hasOwn(mocks, id)) return "\0" + id; },
      load(id) { if (id.startsWith("\0")) return mocks[id.slice(1)]; },
    }],
    build: {
      write: false, lib: { entry: "functions/index.mjs", formats: ["es"] },
      rolldownOptions: { external: ["node:net", "node:crypto"] },
    },
  });
  const code = bundle.output.find(file => file.isEntry).code;
  globalThis.demoWaitlistDb = f.db;
  t.after(() => { delete globalThis.demoWaitlistDb; });
  const { joinWaitlist } = await import("data:text/javascript;base64," + Buffer.from(code).toString("base64"));
  assert.equal(joinWaitlist.options.enforceAppCheck, true);
  const request = { rawRequest: { ip: "192.0.2.4" }, data };
  await assert.rejects(joinWaitlist.run(request), { code: "permission-denied" });
  await assert.rejects(joinWaitlist.run({ ...request, app: { appId: "other-app" } }), { code: "permission-denied" });
  request.app = { appId: "test-app" };
  await assert.rejects(joinWaitlist.run({ ...request, data: {} }), { code: "invalid-argument" });
  for (let i = 0; i < 4; i++) assert.equal((await joinWaitlist.run(request)).status, "success");
  await assert.rejects(joinWaitlist.run(request), error =>
    error.code === "resource-exhausted" && error.details.retryAfter > 0);
  assert.equal(f.rows().length, 1);
});
