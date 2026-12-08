import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Loader2, RotateCcw } from "lucide-react";
import { useId, useRef, useState, type FormEvent } from "react";
import { site, waitlist } from "../content/site";
import {
  emailProblem,
  nameProblem,
  submitWaitlist,
  warmUpWaitlist,
  WaitlistError,
} from "../lib/waitlist";

type Status = "idle" | "loading" | "success" | "duplicate" | "error";
type Field = "name" | "email" | "consent" | null;

export function WaitlistForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [invalid, setInvalid] = useState<Field>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const consentRef = useRef<HTMLInputElement>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);
  // Set synchronously on submit, so a double-click or Enter-mash cannot send a
  // second request before React has re-rendered the disabled button.
  const submittingRef = useRef(false);
  const warmedUp = useRef(false);
  // When the person first touched the form; instant submits are bots.
  const startedAt = useRef<number | null>(null);
  const focusOnMount = useRef(false);
  const reduce = useReducedMotion();
  const nameId = useId();
  const emailId = useId();
  const consentId = useId();
  const errorId = useId();
  const honeypotId = useId();

  const warmUp = () => {
    startedAt.current ??= Date.now();
    if (warmedUp.current) return;
    warmedUp.current = true;
    warmUpWaitlist();
  };

  const attachName = (node: HTMLInputElement | null) => {
    nameRef.current = node;
    if (node && focusOnMount.current) {
      focusOnMount.current = false;
      node.focus();
    }
  };

  const reset = () => {
    focusOnMount.current = true;
    setStatus("idle");
    setError(null);
    setName("");
    setEmail("");
    setConsent(false);
    setInvalid(null);
    startedAt.current = null;
  };

  const fail = (field: Field, message: string) => {
    setError(message);
    setInvalid(field);
    setStatus("error");
    if (field === "name") nameRef.current?.focus();
    if (field === "email") emailRef.current?.focus();
    if (field === "consent") consentRef.current?.focus();
  };

  const clearError = () => {
    if (status === "error") {
      setError(null);
      setInvalid(null);
      setStatus("idle");
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submittingRef.current) return;

    const nameError = nameProblem(name);
    if (nameError) return fail("name", nameError);
    const emailError = emailProblem(email);
    if (emailError) return fail("email", emailError);
    if (!consent) return fail("consent", "Please accept the Privacy Policy and Terms of Use to join.");

    submittingRef.current = true;
    setStatus("loading");
    setError(null);
    setInvalid(null);

    try {
      const result = await submitWaitlist({
        name,
        email,
        consent,
        website: honeypotRef.current?.value ?? "",
        startedAt: startedAt.current ?? Date.now(),
      });
      setStatus(result.status);
    } catch (caught) {
      setStatus("error");
      setError(caught instanceof WaitlistError ? caught.message : waitlist.error.body);
      setInvalid(null);
    } finally {
      submittingRef.current = false;
    }
  };

  const busy = status === "loading";

  const isComplete = status === "success" || status === "duplicate";
  const activeMessage =
    status === "success" ? waitlist.success : status === "duplicate" ? waitlist.duplicate : null;

  return (
    <div className="w-full">
      <AnimatePresence mode="wait" initial={false}>
        {isComplete && activeMessage ? (
          <motion.div
            key="complete"
            initial={reduce ? false : { opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            role="status"
            aria-live="polite"
            className="py-4"
          >
            <div className="flex items-start gap-4">
              <span className={`status-icon shrink-0 text-gold-deep`}>
                <Check size={18} strokeWidth={2.2} aria-hidden="true" />
              </span>
              <div>
                <p
                  className="display text-2xl leading-tight text-ink-deep"
                >
                  {activeMessage.heading}
                </p>
                <p
                  className="mt-3 max-w-sm text-sm leading-relaxed text-ink-soft"
                >
                  {activeMessage.body}
                </p>
                <button
                  type="button"
                  onClick={reset}
                  className="link-line mt-6 text-sm font-medium text-ink"
                >
                  <RotateCcw size={14} aria-hidden="true" />
                  Use different details
                </button>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            noValidate
            initial={false}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            onFocus={warmUp}
            onPointerEnter={warmUp}
            aria-busy={busy}
            className="relative space-y-5"
          >
            <span className="sr-only" role="status" aria-live="polite">
              {status === "loading" ? "Adding you to the waitlist." : ""}
            </span>

            <div>
              <label
                htmlFor={nameId}
                className="micro-sm text-ink-soft"
              >
                {waitlist.form.nameLabel}
              </label>
              <input
                ref={attachName}
                id={nameId}
                name="name"
                type="text"
                autoComplete="name"
                required
                value={name}
                onChange={(event) => {
                  setName(event.target.value);
                  clearError();
                }}
                placeholder={waitlist.form.namePlaceholder}
                readOnly={busy}
                maxLength={80}
                aria-invalid={invalid === "name"}
                aria-describedby={invalid === "name" ? errorId : undefined}
                className="field mt-2"
              />
            </div>

            <div>
              <label
                htmlFor={emailId}
                className="micro-sm text-ink-soft"
              >
                {waitlist.form.emailLabel}
              </label>
              <input
                ref={emailRef}
                id={emailId}
                name="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                required
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  clearError();
                }}
                placeholder={waitlist.form.emailPlaceholder}
                readOnly={busy}
                maxLength={254}
                aria-invalid={invalid === "email"}
                aria-describedby={invalid === "email" ? errorId : undefined}
                className="field mt-2"
              />
            </div>

            <div className="consent">
              <input
                ref={consentRef}
                id={consentId}
                name="consent"
                type="checkbox"
                required
                checked={consent}
                onChange={(event) => {
                  setConsent(event.target.checked);
                  clearError();
                }}
                disabled={busy}
                aria-invalid={invalid === "consent"}
                aria-describedby={invalid === "consent" ? errorId : undefined}
                className="consent-box"
              />
              <label htmlFor={consentId} className="text-[0.8125rem] leading-relaxed text-ink-soft">
                I am 18 or older and I agree to the{" "}
                <a href="/privacy/" target="_blank" rel="noopener" className="consent-link">
                  Privacy Policy
                </a>{" "}
                and{" "}
                <a href="/terms/" target="_blank" rel="noopener" className="consent-link">
                  Terms of Use
                </a>
                . I consent to {site.name} using my name and email to contact me about the
                waitlist. I can withdraw consent at any time.
              </label>
            </div>

            {/* Honeypot: off-screen and skipped by keyboard and screen readers,
                so only bots fill it. Nothing is stored when it is set. */}
            <div className="hp-field" aria-hidden="true">
              <label htmlFor={honeypotId}>Website</label>
              <input
                ref={honeypotRef}
                id={honeypotId}
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                defaultValue=""
              />
            </div>

            <button
              type="submit"
              className="btn btn--yellow mt-2 w-full"
              disabled={busy}
              aria-disabled={busy}
            >
              {busy ? (
                <>
                  <Loader2 size={16} className="spinner" aria-hidden="true" />
                  Adding you…
                </>
              ) : (
                <>
                  {waitlist.form.submit}
                  <ArrowUpRight size={17} className="btn-arrow" aria-hidden="true" />
                </>
              )}
            </button>

            <AnimatePresence>
              {error ? (
                <motion.p
                  id={errorId}
                  role="alert"
                  initial={reduce ? false : { opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -6 }}
                  className="border-t border-[#9b2f2f]/30 pt-3 text-sm text-[#8f2a2a]"
                >
                  {error}
                </motion.p>
              ) : null}
            </AnimatePresence>
          </motion.form>
        )}
      </AnimatePresence>
      {status === "success" ? (
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-5"
        >
          <span className="stamp">Registered</span>
        </motion.div>
      ) : null}
    </div>
  );
}
