// Use "npm run test:rules" against the demo emulator. Signup data validation
// now lives in the callable and is covered by npm run test:spam.
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { after, test } from "node:test";
import { assertFails, assertSucceeds, initializeTestEnvironment } from "@firebase/rules-unit-testing";
import { collection, deleteDoc, doc, getDoc, getDocs, serverTimestamp, setDoc, updateDoc } from "firebase/firestore";

const env = await initializeTestEnvironment({
  projectId: "demo-kaws",
  firestore: { rules: readFileSync("firestore.rules", "utf8") },
});
after(() => env.cleanup());

const entry = (db, email = "ada@example.com") =>
  doc(db, "waitlist", createHash("sha256").update(email).digest("hex"));
const record = email => ({
  name: "Ada Lovelace", email, consent: true, policyVersion: "2026-12-26",
  status: "pending", createdAt: serverTimestamp(),
});
const bucket = db => doc(db, "waitlistLimits", "test-source");

await env.withSecurityRulesDisabled(async ctx => {
  const db = ctx.firestore();
  await setDoc(entry(db), record("ada@example.com"));
  await setDoc(bucket(db), { attempts: [1] });
  await setDoc(doc(db, "admins", "boss@kaws.example"), { role: "admin" });
});

const guest = env.unauthenticatedContext().firestore();
const user = env.authenticatedContext("u1", { email: "someone@example.com" }).firestore();
const admin = env.authenticatedContext("a1", { email: "boss@kaws.example" }).firestore();

for (const [role, db] of Object.entries({ guest, user, admin })) {
  test(role + " cannot create a valid signup directly", async () => {
    const email = role + "@example.com";
    await assertFails(setDoc(entry(db, email), record(email)));
  });

  test(role + " cannot inspect rate limits", async () => {
    await assertFails(getDoc(bucket(db)));
    await assertFails(getDocs(collection(db, "waitlistLimits")));
  });

  test(role + " cannot create, reset or delete counters", async () => {
    await assertFails(setDoc(doc(db, "waitlistLimits", role), { attempts: [] }));
    await assertFails(updateDoc(bucket(db), { attempts: [] }));
    await assertFails(deleteDoc(bucket(db)));
  });

  if (db === admin) continue;
  test(role + " cannot read or list signups", async () => {
    await assertFails(getDoc(entry(db)));
    await assertFails(getDoc(entry(db, "nobody@example.com")));
    await assertFails(getDocs(collection(db, "waitlist")));
  });
  test(role + " cannot overwrite, modify or delete signups", async () => {
    await assertFails(setDoc(entry(db), record("ada@example.com")));
    await assertFails(updateDoc(entry(db), { status: "approved" }));
    await assertFails(deleteDoc(entry(db)));
  });
}

test("admin can read, list, update and delete existing signups", async () => {
  await assertSucceeds(getDoc(entry(admin)));
  await assertSucceeds(getDocs(collection(admin, "waitlist")));
  await assertSucceeds(updateDoc(entry(admin), { status: "approved" }));
  await assertSucceeds(deleteDoc(entry(admin)));
});

test("unrelated private paths remain closed", async () => {
  await assertFails(setDoc(doc(guest, "anything", "x"), { a: 1 }));
  await assertFails(getDoc(doc(guest, "waitlistKeys", "private")));
});
