/**
 * Waitlist submission.
 *
 * The frontend is deliberately decoupled from the provider. Replace the body
 * of submitWaitlist with the Firebase callable/endpoint when it is ready; the
 * form only cares about the three outcomes below.
 */

export type WaitlistPayload = {
  name: string;
  email: string;
};

export type WaitlistResult =
  | { status: "success" }
  | { status: "duplicate" };

const STORAGE_KEY = "kaws-academy-waitlist";

function normalise(email: string) {
  return email.trim().toLowerCase();
}

export async function submitWaitlist(payload: WaitlistPayload): Promise<WaitlistResult> {
  const params =
    typeof window !== "undefined"
      ? new URLSearchParams(window.location.search)
      : new URLSearchParams();

  // Deterministic dev hooks for reviewing the UI states.
  if (import.meta.env.DEV && params.get("waitlist") === "error") {
    await new Promise((resolve) => setTimeout(resolve, 650));
    throw new Error("Simulated waitlist failure");
  }

  await new Promise((resolve) => setTimeout(resolve, 900));

  const value = normalise(payload.email);

  if (import.meta.env.DEV && params.get("waitlist") === "duplicate") {
    return { status: "duplicate" };
  }

  // TODO: replace this local stub with Firebase (callable function or REST).
  const raw = window.localStorage.getItem(STORAGE_KEY);
  const entries: { name: string; email: string }[] = raw ? (JSON.parse(raw) as { name: string; email: string }[]) : [];

  if (entries.some((entry) => normalise(entry.email) === value)) {
    return { status: "duplicate" };
  }

  entries.push({ name: payload.name.trim(), email: value });
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));

  return { status: "success" };
}

export { normalise as normaliseEmail };
