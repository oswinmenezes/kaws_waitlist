/**
 * Waitlist submission.
 *
 * The callable enforces App Check, validation, rate limits and email uniqueness.
 * A filled hidden field (honeypot) gets a fake success. Quick submissions, including
 * autofill, can retry without losing their details.
 *
 * Development without Firebase config: falls back to a localStorage stub so
 * the UI states can still be reviewed. A production build without config
 * fails loudly instead of silently dropping signups.
 */

import { legal } from "../content/legal";
import { debugToken, firebaseConfigured, useLocalStub } from "./firebaseConfig";

export type WaitlistPayload = {
  name: string;
  email: string;
  /** The privacy/terms consent box. Must be true. */
  consent: boolean;
  /** Honeypot value; always empty for real people. */
  website: string;
  /** When the person first interacted with the form (ms since epoch). */
  startedAt: number;
};

export type WaitlistResult = { status: "success" } | { status: "duplicate" };

export type WaitlistErrorKind = "invalid" | "unverified" | "limited" | "unavailable";

export class WaitlistError extends Error {
  constructor(
    readonly kind: WaitlistErrorKind,
    message: string,
  ) {
    super(message);
    this.name = "WaitlistError";
  }
}

const MIN_FILL_MS = 2500;

/** Mirror the email and name checks in functions/signup.mjs. */
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NAME_FORBIDDEN = /(https?:|www\.|[<>{}@/\\])/i;

export function normaliseEmail(email: string) {
  return email.trim().toLowerCase();
}

export function normaliseName(name: string) {
  return name.trim().replace(/\s+/g, " ");
}

/** Returns an error message, or null when the name is acceptable. */
export function nameProblem(name: string): string | null {
  const clean = normaliseName(name);
  if (!clean) return "Enter your name.";
  if (clean.length < 2) return "Enter your full name.";
  if (clean.length > 80) return "Keep your name under 80 characters.";
  if (NAME_FORBIDDEN.test(clean)) return "Enter just your name, without links or symbols.";
  return null;
}

/** Returns an error message, or null when the email is acceptable. */
export function emailProblem(email: string): string | null {
  const clean = normaliseEmail(email);
  if (!clean) return "Enter your email address.";
  if (clean.length > 254 || !EMAIL_PATTERN.test(clean)) {
    return "That doesn't look like an email address.";
  }
  return null;
}

/** Load Firebase and start App Check before the first submit. */
export function warmUpWaitlist() {
  if (!firebaseConfigured) return;
  void import("./firebase").then((module) => module.warmUpFirebase()).catch(() => {});
}

const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function submitWaitlist(payload: WaitlistPayload): Promise<WaitlistResult> {
  const params = new URLSearchParams(window.location.search);

  // Deterministic dev hooks for reviewing the UI states.
  if (import.meta.env.DEV && params.get("waitlist") === "error") {
    await pause(650);
    throw new WaitlistError("unavailable", "Simulated waitlist failure.");
  }
  if (import.meta.env.DEV && params.get("waitlist") === "duplicate") {
    await pause(650);
    return { status: "duplicate" };
  }

  if (payload.website.trim()) {
    await pause(600);
    return { status: "success" };
  }
  if (Date.now() - payload.startedAt < MIN_FILL_MS) {
    throw new WaitlistError("invalid", "Please wait a few seconds and submit again.");
  }

  const problem = nameProblem(payload.name) ?? emailProblem(payload.email);
  if (problem) throw new WaitlistError("invalid", problem);
  if (!payload.consent) {
    throw new WaitlistError("invalid", "Please accept the Privacy Policy and Terms to join.");
  }

  const name = normaliseName(payload.name);
  const email = normaliseEmail(payload.email);

  if (!firebaseConfigured) {
    if (useLocalStub) return submitToLocalStub(name, email);
    if (import.meta.env.DEV) {
      throw new WaitlistError("unavailable", "Incomplete Firebase or App Check settings. Check .env and restart Vite.");
    }
    throw new WaitlistError("unavailable", "Signups are not connected yet.");
  }

  const { addToWaitlist } = await import("./firebase");

  try {
    const status = await addToWaitlist(name, email, legal.version);
    return { status };
  } catch (error) {
    throw toWaitlistError(error);
  }
}

function toWaitlistError(error: unknown): WaitlistError {
  const code = (error as { code?: string }).code ?? "";

  if (code === "functions/resource-exhausted") {
    const seconds = (error as { details?: { retryAfter?: number } }).details?.retryAfter;
    return new WaitlistError(
      "limited",
      seconds && Number.isInteger(seconds) && seconds > 0
        ? `Too many attempts. Try again in ${seconds} ${seconds === 1 ? "second" : "seconds"}.`
        : "Too many attempts. Please try again later.",
    );
  }
  if (code === "functions/invalid-argument") {
    return new WaitlistError("invalid", "Refresh the page and check your details before trying again.");
  }
  if (code === "functions/permission-denied") {
    return new WaitlistError("unverified", "This app could not be verified. Please contact the academy.");
  }
  if (code === "unverified" || code === "functions/unauthenticated") {
    if (debugToken) {
      return new WaitlistError("unverified", "App Check failed. Check the browser console and register this browser’s debug token in Firebase App Check.");
    }
    return new WaitlistError(
      "unverified",
      "We couldn't verify this browser. Refresh the page and try again.",
    );
  }
  return new WaitlistError("unavailable", "Check your connection and try again.");
}

/* ---------------------------------------------------------------------- */
/* Development-only stand-in, used when Firebase is not configured.        */
/* ---------------------------------------------------------------------- */

const STUB_KEY = "kaws-academy-waitlist";

async function submitToLocalStub(name: string, email: string): Promise<WaitlistResult> {
  await pause(900);

  const raw = window.localStorage.getItem(STUB_KEY);
  const entries: { name: string; email: string }[] = raw ? JSON.parse(raw) : [];

  if (entries.some((entry) => entry.email === email)) return { status: "duplicate" };

  entries.push({ name, email });
  window.localStorage.setItem(STUB_KEY, JSON.stringify(entries));
  return { status: "success" };
}
