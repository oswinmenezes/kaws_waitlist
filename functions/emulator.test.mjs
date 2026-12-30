// Intentionally restricted to the demo Firestore emulator, never production.
import { test } from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { signup } from "./signup.mjs";

test("Firestore transactions enforce the minute limit and email uniqueness", async t => {
  assert.match(process.env.FIRESTORE_EMULATOR_HOST ?? "", /^(127\.0\.0\.1|localhost):8080$/,
    "Run with firebase emulators:exec for demo-kaws on localhost:8080.");
  const { initializeApp, deleteApp } = await import("firebase-admin/app");
  const { getFirestore, FieldValue } = await import("firebase-admin/firestore");
  const app = initializeApp({ projectId: "demo-kaws" });
  t.after(() => deleteApp(app));
  const db = getFirestore(app);
  const prefix = randomUUID();
  const secret = randomUUID();
  const submit = (id, ip) => signup({
    db, ip, secret, timestamp: () => FieldValue.serverTimestamp(),
    data: { name: "Example", email: prefix + id + "@example.com", consent: true, policyVersion: "2026-12-26" },
  });
  const attempts = await Promise.all(Array.from({ length: 6 }, (_, i) => submit(i, "192.0.2.1")));
  assert.equal(attempts.filter(x => x.status === "success").length, 5);
  assert.equal(attempts.filter(x => x.status === "limited").length, 1);
  const duplicates = await Promise.all([submit(7, "192.0.2.2"), submit(7, "192.0.2.3")]);
  assert.ok(duplicates.every(x => x.status === "success"));
  const saved = (await db.collection("waitlist").get()).docs
    .map(doc => doc.data()).filter(row => row.email.startsWith(prefix));
  assert.equal(saved.length, 6);
  assert.equal(saved.filter(row => row.email === prefix + "7@example.com").length, 1);
  assert.ok(saved.every(row => row.status === "pending" && row.createdAt.toMillis() > 0));
});
