/**
 * Firebase, loaded on demand by the waitlist form so the landing page does not
 * pay for the SDK (or reCAPTCHA) until someone starts filling it in.
 *
 * App Check is initialised before Firestore, so every Firestore request
 * carries an App Check token. Enforcement is switched on in the console.
 */

import { initializeApp, type FirebaseApp } from "firebase/app";
import {
  getToken,
  initializeAppCheck,
  ReCaptchaEnterpriseProvider,
  type AppCheck,
} from "firebase/app-check";
import {
  connectFirestoreEmulator,
  doc,
  getFirestore,
  serverTimestamp,
  setDoc,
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
let appCheck: AppCheck | null = null;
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

  appCheck = initializeAppCheck(app, {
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

/** Thrown when App Check could not verify this browser. */
export class UnverifiedError extends Error {
  readonly code = "unverified";
}

/**
 * Writes one signup with a single create and no reads.
 *
 * The doc id is the SHA-256 of the email and the rules allow create only, so
 * writing an email that is already registered is refused. App Check is checked
 * first: once this browser holds a valid token and the data passes the same
 * checks the rules make, a refusal can only mean the email already exists.
 */
export async function addToWaitlist(
  name: string,
  email: string,
  policyVersion: string,
): Promise<"success" | "duplicate"> {
  const firestore = getDb();

  try {
    await getToken(appCheck!, false);
  } catch {
    throw new UnverifiedError("App Check could not verify this browser.");
  }

  const key = await sha256Hex(email);
  try {
    await setDoc(doc(firestore, "waitlist", key), {
      name,
      email,
      consent: true,
      policyVersion,
      status: "pending",
      createdAt: serverTimestamp(),
    });
    return "success";
  } catch (error) {
    if ((error as { code?: string }).code === "permission-denied") return "duplicate";
    throw error;
  }
}
