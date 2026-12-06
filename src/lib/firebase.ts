/**
 * Firebase, loaded on demand by the waitlist form so the landing page does not
 * pay for the SDK (or reCAPTCHA) until someone starts filling it in.
 *
 * App Check is initialised before Firestore, so every Firestore request
 * carries an App Check token. Enforcement is switched on in the console.
 */

import { initializeApp, type FirebaseApp } from "firebase/app";
import { initializeAppCheck, ReCaptchaEnterpriseProvider } from "firebase/app-check";
import {
  connectFirestoreEmulator,
  doc,
  getDoc,
  getFirestore,
  runTransaction,
  serverTimestamp,
  type Firestore,
} from "firebase/firestore";

const env = import.meta.env;

export const firebaseConfigured = Boolean(
  env.VITE_FIREBASE_API_KEY &&
    env.VITE_FIREBASE_PROJECT_ID &&
    env.VITE_FIREBASE_APP_ID &&
    env.VITE_RECAPTCHA_ENTERPRISE_SITE_KEY,
);

let app: FirebaseApp | null = null;
let db: Firestore | null = null;

function getApp(): FirebaseApp {
  if (app) return app;
  if (!firebaseConfigured) {
    throw new Error("Firebase is not configured. See .env.example.");
  }

  app = initializeApp({
    apiKey: env.VITE_FIREBASE_API_KEY,
    authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: env.VITE_FIREBASE_PROJECT_ID,
    appId: env.VITE_FIREBASE_APP_ID,
  });

  if (env.DEV && env.VITE_APPCHECK_DEBUG_TOKEN) {
    // Localhost cannot pass reCAPTCHA; a registered debug token stands in.
    (self as unknown as { FIREBASE_APPCHECK_DEBUG_TOKEN: string | boolean }).FIREBASE_APPCHECK_DEBUG_TOKEN =
      env.VITE_APPCHECK_DEBUG_TOKEN === "true" ? true : env.VITE_APPCHECK_DEBUG_TOKEN;
  }

  initializeAppCheck(app, {
    provider: new ReCaptchaEnterpriseProvider(env.VITE_RECAPTCHA_ENTERPRISE_SITE_KEY!),
    isTokenAutoRefreshEnabled: true,
  });

  return app;
}

function getDb(): Firestore {
  if (db) return db;
  db = getFirestore(getApp());
  if (env.DEV && env.VITE_USE_FIRESTORE_EMULATOR === "true") {
    connectFirestoreEmulator(db, "127.0.0.1", 8080);
  }
  return db;
}

/** Start App Check early (on first interaction) so a token is ready by submit. */
export function warmUpFirebase() {
  if (firebaseConfigured) getApp();
}

async function sha256Hex(value: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

/**
 * Writes one signup. Both docs are keyed by the SHA-256 of the email, and the
 * rules make them create-only, so a second signup for the same email (even a
 * concurrent one) is reported as a duplicate and never stored.
 */
export async function addToWaitlist(
  name: string,
  email: string,
  phone: string,
): Promise<"success" | "duplicate"> {
  const firestore = getDb();
  const key = await sha256Hex(email);
  const signupRef = doc(firestore, "waitlist", key);
  const markerRef = doc(firestore, "waitlistKeys", key);

  try {
    return await runTransaction(firestore, async (tx) => {
      const marker = await tx.get(markerRef);
      if (marker.exists()) return "duplicate" as const;
      tx.set(signupRef, { name, email, phone, createdAt: serverTimestamp() });
      tx.set(markerRef, { createdAt: serverTimestamp() });
      return "success" as const;
    });
  } catch (error) {
    // Two signups for one email at the same instant: the loser's write is
    // refused by the rules. If the record now exists, it was a duplicate.
    if ((error as { code?: string }).code === "permission-denied") {
      const marker = await getDoc(markerRef).catch(() => null);
      if (marker?.exists()) return "duplicate";
    }
    throw error;
  }
}
