import { initializeApp } from "firebase-admin/app";
import { getFirestore, FieldValue } from "firebase-admin/firestore";
import { defineSecret, defineString } from "firebase-functions/params";
import { HttpsError, onCall } from "firebase-functions/v2/https";
import { signup } from "./signup.mjs";

initializeApp();
const db = getFirestore();
const secret = defineSecret("WAITLIST_RATE_SECRET");
const appId = defineString("WAITLIST_WEB_APP_ID");

export const joinWaitlist = onCall({
  enforceAppCheck: true,
  secrets: [secret],
  maxInstances: 5,
}, async request => {
  if (!request.app?.appId || request.app.appId !== appId.value()) {
    throw new HttpsError("permission-denied", "Unrecognized app.");
  }
  // Only use this adapter on an ingress where req.ip is trustworthy.
  // Verify the proxy configuration in staging before relying on this key.
  const result = await signup({
    db, data: request.data, ip: request.rawRequest.ip,
    secret: secret.value(), timestamp: () => FieldValue.serverTimestamp(),
  });
  // Throw after the transaction commits so invalid requests count.
  if (result.status === "limited") {
    throw new HttpsError("resource-exhausted", "Too many attempts.", { retryAfter: result.retryAfter });
  }
  if (result.status === "invalid") {
    throw new HttpsError("invalid-argument", "Check your details and refresh the page.");
  }
  return result;
});
