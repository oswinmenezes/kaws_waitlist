/**
 * Firebase, loaded on demand by the waitlist form so the landing page does not
 * pay for the SDK (or reCAPTCHA) until someone starts filling it in.
 *
 * The callable verifies App Check and owns all waitlist writes.
 */

import { initializeApp, type FirebaseApp } from "firebase/app";
import {
  CustomProvider,
  getToken,
  initializeAppCheck,
  ReCaptchaEnterpriseProvider,
  type AppCheck,
} from "firebase/app-check";
import { connectFunctionsEmulator, getFunctions, httpsCallable, type Functions } from "firebase/functions";
import { debugToken, firebaseConfigured, firebaseOptions, siteKey } from "./firebaseConfig";

let app: FirebaseApp | null = null;
let appCheck: AppCheck | null = null;
let functions: Functions | null = null;

function getApp(): FirebaseApp {
  if (app) return app;
  if (!firebaseConfigured) {
    throw new Error("Firebase is not configured. See .env.example.");
  }

  const instance = initializeApp(firebaseOptions);

  if (debugToken) {
    (self as unknown as { FIREBASE_APPCHECK_DEBUG_TOKEN: string | boolean }).FIREBASE_APPCHECK_DEBUG_TOKEN =
      debugToken === "true" ? true : debugToken;
  }

  // The SDK exchanges the debug token itself. Avoid loading reCAPTCHA on
  // localhost and fail closed if the SDK didn't activate debug mode.
  appCheck = initializeAppCheck(instance, {
    provider: debugToken
      ? new CustomProvider({
          async getToken() {
            throw new UnverifiedError("App Check debug mode is inactive.");
          },
        })
      : new ReCaptchaEnterpriseProvider(siteKey!),
    isTokenAutoRefreshEnabled: true,
  });

  app = instance;
  return app;
}

function getBackend(): Functions {
  if (functions) return functions;
  functions = getFunctions(getApp());
  if (import.meta.env.DEV && import.meta.env.VITE_USE_FIRESTORE_EMULATOR === "true") {
    connectFunctionsEmulator(functions, "127.0.0.1", 5001);
  }
  return functions;
}

/** Start App Check early (on first interaction) so a token is ready by submit. */
export function warmUpFirebase() {
  if (firebaseConfigured) getApp();
}

/** Thrown when App Check could not verify this browser. */
export class UnverifiedError extends Error {
  readonly code = "unverified";
}

/** New and existing addresses get the same response to keep membership private. */
export async function addToWaitlist(
  name: string,
  email: string,
  policyVersion: string,
): Promise<"success"> {
  const backend = getBackend();
  try {
    await getToken(appCheck!, false);
  } catch {
    throw new UnverifiedError("App Check could not verify this browser.");
  }

  const join = httpsCallable<
    { name: string; email: string; consent: true; policyVersion: string },
    { status: "success" }
  >(backend, "joinWaitlist");
  const { data } = await join({ name, email, consent: true, policyVersion });
  if (data?.status !== "success") throw new Error("Unexpected signup response.");
  return data.status;
}
