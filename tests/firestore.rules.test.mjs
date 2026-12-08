/**
 * Firestore rules tests for the waitlist. Runs against the emulator:
 *   npm run test:rules        (needs Java)
 */

import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
} from "@firebase/rules-unit-testing";
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  serverTimestamp,
  setDoc,
  updateDoc,
} from "firebase/firestore";

const env = await initializeTestEnvironment({
  projectId: "demo-kaws",
  firestore: { rules: readFileSync("firestore.rules", "utf8") },
});
const db = env.unauthenticatedContext().firestore();
const key = (email) => createHash("sha256").update(email).digest("hex");

/** The doc the site writes (src/lib/firebase.ts), with optional overrides. */
const record = (email, extra = {}) => ({
  name: "Ada Lovelace",
  email,
  consent: true,
  policyVersion: "2026-12-08",
  status: "pending",
  createdAt: serverTimestamp(),
  ...extra,
});

/** Same write the site makes: one create, no reads. */
async function signup(email, extra = {}, id = key(email)) {
  try {
    await setDoc(doc(db, "waitlist", id), record(email, extra));
    return "success";
  } catch (error) {
    if (error.code === "permission-denied") return "duplicate";
    throw error;
  }
}

const write = (email, extra = {}, id = key(email)) =>
  setDoc(doc(db, "waitlist", id), record(email, extra));

const results = [];
async function test(name, fn) {
  try {
    await fn();
    results.push(`ok   ${name}`);
  } catch (error) {
    results.push(`FAIL ${name}\n     ${error.message}`);
    process.exitCode = 1;
  }
}

await test("a new signup is stored", async () => {
  assert.equal(await signup("ada@example.com"), "success");
});

await test("the same email again is refused (duplicate)", async () => {
  assert.equal(await signup("ada@example.com", { name: "Someone Else" }), "duplicate");
});

await test("concurrent signups for one email: exactly one stored", async () => {
  const out = await Promise.all(Array.from({ length: 5 }, () => signup("race@example.com")));
  assert.equal(out.filter((s) => s === "success").length, 1);
  assert.equal(out.filter((s) => s === "duplicate").length, 4);
});

await test("an existing signup cannot be updated, overwritten or deleted", async () => {
  const ref = doc(db, "waitlist", key("ada@example.com"));
  await assertFails(setDoc(ref, record("ada@example.com", { name: "Mallory" })));
  await assertFails(updateDoc(ref, { name: "Mallory" }));
  await assertFails(deleteDoc(ref));
});

await test("a doc id that is not the email's hash is refused", async () => {
  await assertFails(write("b@example.com", {}, "something-else"));
  await assertFails(write("b@example.com", {}, key("B@example.com")));
});

await test("upper-case or padded emails are refused (must be normalised)", async () => {
  await assertFails(write("Bob@Example.com"));
  await assertFails(write(" bob@example.com"));
});

await test("bad names are refused", async () => {
  await assertFails(write("c1@example.com", { name: "" }));
  await assertFails(write("c1@example.com", { name: "A" }));
  await assertFails(write("c1@example.com", { name: "x".repeat(81) }));
  await assertFails(write("c1@example.com", { name: " Padded" }));
  await assertFails(write("c1@example.com", { name: "Buy now https://spam.example" }));
  await assertFails(write("c1@example.com", { name: "visit www.spam.example" }));
  await assertFails(write("c1@example.com", { name: "<script>x</script>" }));
  await assertFails(write("c1@example.com", { name: "me@spam.example" }));
  await assertSucceeds(write("c2@example.com", { name: "Saranya E" }));
  await assertSucceeds(write("c3@example.com", { name: "Ma'ria D'Souza-Iyer" }));
  await assertSucceeds(write("c4@example.com", { name: "सिद्धार्थ शेनॉय" }));
});

await test("bad emails and extra fields are refused", async () => {
  await assertFails(write("not-an-email"));
  await assertFails(write("d@example.com", { admin: true }));
  await assertFails(write("d@example.com", { phone: "+919876543210" }));
});

await test("consent is required and must be true", async () => {
  await assertFails(write("e@example.com", { consent: false }));
  await assertFails(write("e@example.com", { consent: "yes" }));
  const { consent: _c, ...noConsent } = record("e@example.com");
  await assertFails(setDoc(doc(db, "waitlist", key("e@example.com")), noConsent));
});

await test("the policy version must be a date", async () => {
  await assertFails(write("f@example.com", { policyVersion: "latest" }));
  await assertFails(write("f@example.com", { policyVersion: 20261208 }));
});

await test("status must be pending", async () => {
  await assertFails(write("s@example.com", { status: "approved" }));
  const { status: _s, ...noStatus } = record("s@example.com");
  await assertFails(setDoc(doc(db, "waitlist", key("s@example.com")), noStatus));
});

await test("createdAt must be the server time", async () => {
  await assertFails(write("g@example.com", { createdAt: new Date("2020-01-01") }));
});

await test("nobody can read or list signups", async () => {
  await assertFails(getDoc(doc(db, "waitlist", key("ada@example.com"))));
  await assertFails(getDoc(doc(db, "waitlist", key("nobody@example.com"))));
  await assertFails(getDocs(collection(db, "waitlist")));
});

await test("an admin can read, list and update signups; a non-admin cannot", async () => {
  await env.withSecurityRulesDisabled((ctx) =>
    setDoc(doc(ctx.firestore(), "admins", "boss@kaws.example"), { role: "admin" }),
  );
  const admin = env.authenticatedContext("a1", { email: "boss@kaws.example" }).firestore();
  const user = env.authenticatedContext("u1", { email: "someone@example.com" }).firestore();
  const ref = (fs) => doc(fs, "waitlist", key("ada@example.com"));
  await assertSucceeds(getDoc(ref(admin)));
  await assertSucceeds(getDocs(collection(admin, "waitlist")));
  await assertSucceeds(updateDoc(ref(admin), { status: "approved" }));
  await assertFails(getDoc(ref(user)));
  await assertFails(getDocs(collection(user, "waitlist")));
  await assertFails(updateDoc(ref(user), { status: "approved" }));
});

await test("other collections are closed", async () => {
  await assertFails(setDoc(doc(db, "anything", "x"), { a: 1 }));
  await assertFails(getDoc(doc(db, "waitlistKeys", key("ada@example.com"))));
});

await env.cleanup();
console.log(results.join("\n"));
