/**
 * Waitlist submission.
 *
 * Production: writes straight to Firestore (src/lib/firebase.ts). App Check
 * proves the request comes from this site, firestore.rules validate the data
 * and allow only one record per email. The honeypot is checked here: a filled
 * hidden field gets a fake success and nothing is written.
 *
 * Development without Firebase config: falls back to a localStorage stub so
 * the UI states can still be reviewed. A production build without config
 * fails loudly instead of silently dropping signups.
 */

export type WaitlistPayload = {
  name: string;
  email: string;
  phone: string;
  /** Honeypot value; always empty for real people. */
  website: string;
};

export type WaitlistResult = { status: "success" } | { status: "duplicate" };

export type WaitlistErrorKind = "invalid" | "unverified" | "unavailable";

export class WaitlistError extends Error {
  constructor(
    readonly kind: WaitlistErrorKind,
    message: string,
  ) {
    super(message);
    this.name = "WaitlistError";
  }
}

const env = import.meta.env;
const firebaseConfigured = Boolean(
  env.VITE_FIREBASE_API_KEY &&
    env.VITE_FIREBASE_PROJECT_ID &&
    env.VITE_FIREBASE_APP_ID &&
    env.VITE_RECAPTCHA_ENTERPRISE_SITE_KEY,
);

export function normaliseEmail(email: string) {
  return email.trim().toLowerCase();
}

/**
 * Phone to E.164 ("+" then 8–15 digits). Spaces, dashes, dots and brackets
 * are dropped; a bare 10-digit number is taken as Indian (+91). Returns null
 * when the result is not a plausible number.
 */
export function normalisePhone(phone: string): string | null {
  const trimmed = phone.trim();
  if (!/^\+?[\d\s().-]+$/.test(trimmed)) return null;
  const digits = trimmed.replace(/\D/g, "");
  let e164: string;
  if (trimmed.startsWith("+")) e164 = `+${digits}`;
  else if (digits.length === 10) e164 = `+91${digits}`;
  else if (digits.length === 12 && digits.startsWith("91")) e164 = `+${digits}`;
  else if (digits.length === 11 && digits.startsWith("0")) e164 = `+91${digits.slice(1)}`;
  else return null;
  return PHONE_E164.test(e164) ? e164 : null;
}

const PHONE_E164 = /^\+[1-9]\d{7,14}$/;

/** Load Firebase and start App Check before the first submit. */
export function warmUpWaitlist() {
  if (!firebaseConfigured) return;
  void import("./firebase").then((module) => module.warmUpFirebase()).catch(() => {});
}

export async function submitWaitlist(payload: WaitlistPayload): Promise<WaitlistResult> {
  const params = new URLSearchParams(window.location.search);

  // Deterministic dev hooks for reviewing the UI states.
  if (env.DEV && params.get("waitlist") === "error") {
    await new Promise((resolve) => setTimeout(resolve, 650));
    throw new WaitlistError("unavailable", "Simulated waitlist failure.");
  }
  if (env.DEV && params.get("waitlist") === "duplicate") {
    await new Promise((resolve) => setTimeout(resolve, 650));
    return { status: "duplicate" };
  }

  // Honeypot: only bots fill the hidden field. Pretend it worked.
  if (payload.website.trim()) {
    await new Promise((resolve) => setTimeout(resolve, 600));
    return { status: "success" };
  }

  if (!firebaseConfigured) {
    if (env.DEV) return submitToLocalStub(payload);
    throw new WaitlistError("unavailable", "Signups are not connected yet.");
  }

  const phone = normalisePhone(payload.phone);
  if (!phone) throw new WaitlistError("invalid", "That doesn't look like a phone number.");

  const { addToWaitlist } = await import("./firebase");

  try {
    const status = await addToWaitlist(
      payload.name.trim().replace(/\s+/g, " "),
      normaliseEmail(payload.email),
      phone,
    );
    return { status };
  } catch (error) {
    throw toWaitlistError(error);
  }
}

function toWaitlistError(error: unknown): WaitlistError {
  const code = (error as { code?: string }).code ?? "";

  // Firestore answers permission-denied both for a missing App Check token and
  // for data the rules reject; the form validates first, so it is almost
  // always the former.
  if (code === "permission-denied" || code === "unauthenticated") {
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

async function submitToLocalStub(payload: WaitlistPayload): Promise<WaitlistResult> {
  await new Promise((resolve) => setTimeout(resolve, 900));

  const email = normaliseEmail(payload.email);
  const phone = normalisePhone(payload.phone);
  if (!phone) throw new WaitlistError("invalid", "That doesn't look like a phone number.");
  const raw = window.localStorage.getItem(STUB_KEY);
  const entries: { name: string; email: string; phone: string }[] = raw ? JSON.parse(raw) : [];

  if (entries.some((entry) => entry.email === email)) return { status: "duplicate" };

  entries.push({ name: payload.name.trim(), email, phone });
  window.localStorage.setItem(STUB_KEY, JSON.stringify(entries));
  return { status: "success" };
}
