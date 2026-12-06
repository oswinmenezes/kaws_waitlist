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
  doc,
  getDoc,
  getDocs,
  runTransaction,
  serverTimestamp,
  setDoc,
  deleteDoc,
  writeBatch,
} from "firebase/firestore";

const env = await initializeTestEnvironment({
  projectId: "demo-kaws",
  firestore: { rules: readFileSync("firestore.rules", "utf8") },
});
const db = env.unauthenticatedContext().firestore();
const key = (email) => createHash("sha256").update(email).digest("hex");

/** Same write the site makes (src/lib/firebase.ts). */
async function signup(name, email, phone = "+919876543210", id = key(email)) {
  const markerRef = doc(db, "waitlistKeys", id);
  try {
    return await runTransaction(db, async (tx) => {
      const marker = await tx.get(markerRef);
      if (marker.exists()) return "duplicate";
      tx.set(doc(db, "waitlist", id), { name, email, phone, createdAt: serverTimestamp() });
      tx.set(markerRef, { createdAt: serverTimestamp() });
      return "success";
    });
  } catch (error) {
    if (error.code === "permission-denied" && (await getDoc(markerRef)).exists()) return "duplicate";
    throw error;
  }
}

function batchSignup(data, id = key(data.email)) {
  const batch = writeBatch(db);
  batch.set(doc(db, "waitlist", id), { phone: "+919876543210", ...data, createdAt: serverTimestamp() });
  batch.set(doc(db, "waitlistKeys", id), { createdAt: serverTimestamp() });
  return batch.commit();
}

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
  assert.equal(await signup("Ada Lovelace", "ada@example.com"), "success");
});

await test("the same email again is a duplicate", async () => {
  assert.equal(await signup("Ada", "ada@example.com"), "duplicate");
});

await test("concurrent signups for one email: one success, rest duplicates", async () => {
  const out = await Promise.all(Array.from({ length: 5 }, () => signup("Racer", "race@example.com")));
  assert.equal(out.filter((s) => s === "success").length, 1);
  assert.equal(out.filter((s) => s === "duplicate").length, 4);
  let stored = 0;
  await env.withSecurityRulesDisabled(async (ctx) => {
    const snap = await getDocs(collection(ctx.firestore(), "waitlist"));
    stored = snap.docs.filter((d) => d.data().email === "race@example.com").length;
  });
  assert.equal(stored, 1);
});

await test("an existing signup cannot be overwritten or deleted", async () => {
  const id = key("ada@example.com");
  await assertFails(setDoc(doc(db, "waitlist", id), { name: "X", email: "ada@example.com", phone: "+919876543210", createdAt: serverTimestamp() }));
  await assertFails(batchSignup({ name: "X", email: "ada@example.com" }));
  await assertFails(deleteDoc(doc(db, "waitlist", id)));
  await assertFails(deleteDoc(doc(db, "waitlistKeys", id)));
});

await test("a doc id that is not the email's hash is refused (no duplicates by renaming)", async () => {
  await assertFails(batchSignup({ name: "Ada", email: "ada@example.com" }, "something-else"));
  await assertFails(batchSignup({ name: "Ada", email: "ada@example.com" }, key("ADA@example.com")));
});

await test("upper-case or padded emails are refused (must be normalised)", async () => {
  await assertFails(batchSignup({ name: "B", email: "Bob@Example.com" }));
  await assertFails(batchSignup({ name: "B", email: " bob@example.com" }));
});

await test("bad data is refused", async () => {
  await assertFails(batchSignup({ name: "", email: "c@example.com" }));
  await assertFails(batchSignup({ name: "x".repeat(101), email: "c@example.com" }));
  await assertFails(batchSignup({ name: "C", email: "not-an-email" }));
  await assertFails(batchSignup({ name: "C", email: "c@example.com", admin: true }));
});

await test("the phone number must be E.164", async () => {
  await assertFails(batchSignup({ name: "P", email: "p1@example.com", phone: "9876543210" }));
  await assertFails(batchSignup({ name: "P", email: "p1@example.com", phone: "+91 98765 43210" }));
  await assertFails(batchSignup({ name: "P", email: "p1@example.com", phone: "+0123456789" }));
  await assertFails(batchSignup({ name: "P", email: "p1@example.com", phone: "+1234567" }));
  await assertFails(batchSignup({ name: "P", email: "p1@example.com", phone: "+1234567890123456" }));
  await assertFails(batchSignup({ name: "P", email: "p1@example.com", phone: 919876543210 }));
  await assertSucceeds(batchSignup({ name: "P", email: "p2@example.com", phone: "+14155550123" }));
});

await test("a phone number is required", async () => {
  const batch = writeBatch(db);
  const id = key("p3@example.com");
  batch.set(doc(db, "waitlist", id), { name: "P", email: "p3@example.com", createdAt: serverTimestamp() });
  batch.set(doc(db, "waitlistKeys", id), { createdAt: serverTimestamp() });
  await assertFails(batch.commit());
});

await test("a signup without its marker (or a marker alone) is refused", async () => {
  const id = key("d@example.com");
  await assertFails(setDoc(doc(db, "waitlist", id), { name: "D", email: "d@example.com", phone: "+919876543210", createdAt: serverTimestamp() }));
  await assertFails(setDoc(doc(db, "waitlistKeys", id), { createdAt: serverTimestamp() }));
});

await test("nobody can read or list signups", async () => {
  await assertFails(getDoc(doc(db, "waitlist", key("ada@example.com"))));
  await assertFails(getDocs(collection(db, "waitlist")));
  await assertFails(getDocs(collection(db, "waitlistKeys")));
  await assertSucceeds(getDoc(doc(db, "waitlistKeys", key("ada@example.com"))));
});

await test("other collections are closed", async () => {
  await assertFails(setDoc(doc(db, "anything", "x"), { a: 1 }));
});

await env.cleanup();
console.log(results.join("\n"));
