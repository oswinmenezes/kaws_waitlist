import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Loader2, RotateCcw } from "lucide-react";
import { useId, useRef, useState, type FormEvent } from "react";
import { waitlist } from "../content/site";
import { submitWaitlist } from "../lib/waitlist";

type Status = "idle" | "loading" | "success" | "duplicate" | "error";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type WaitlistFormProps = {
  /** "register" renders the compact ruled-lines entry used in the hero. */
  variant?: "sheet" | "register";
  onRegistered?: () => void;
};

export function WaitlistForm({ variant = "sheet", onRegistered }: WaitlistFormProps = {}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const focusOnMount = useRef(false);
  const reduce = useReducedMotion();
  const nameId = useId();
  const emailId = useId();
  const errorId = useId();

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
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!name.trim()) {
      setError("Enter your name.");
      setStatus("error");
      nameRef.current?.focus();
      return;
    }

    if (!email.trim()) {
      setError("Enter your email address.");
      setStatus("error");
      emailRef.current?.focus();
      return;
    }

    if (!EMAIL_PATTERN.test(email.trim())) {
      setError("That doesn't look like an email address.");
      setStatus("error");
      emailRef.current?.focus();
      return;
    }

    setStatus("loading");
    setError(null);

    try {
      const result = await submitWaitlist({ name, email });
      setStatus(result.status);
      if (result.status === "success") onRegistered?.();
    } catch {
      setStatus("error");
      setError(waitlist.error.body);
    }
  };

  const isComplete = status === "success" || status === "duplicate";
  const activeMessage =
    status === "success" ? waitlist.success : status === "duplicate" ? waitlist.duplicate : null;

  const isRegister = variant === "register";

  return (
    <div className={`w-full${isRegister ? " hero-register-form" : ""}`}>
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
              <span className={`status-icon shrink-0 ${isRegister ? "text-gold" : "text-gold-deep"}`}>
                <Check size={18} strokeWidth={2.2} aria-hidden="true" />
              </span>
              <div>
                <p
                  className={`display leading-tight ${
                    isRegister ? "text-2xl text-paper" : "text-2xl text-ink-deep"
                  }`}
                >
                  {activeMessage.heading}
                </p>
                <p
                  className={`mt-3 max-w-sm text-sm leading-relaxed ${
                    isRegister ? "text-paper/70" : "text-ink-soft"
                  }`}
                >
                  {activeMessage.body}
                </p>
                <button
                  type="button"
                  onClick={reset}
                  className={`link-line mt-6 text-sm font-medium ${
                    isRegister ? "text-paper" : "text-ink"
                  }`}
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
            aria-busy={status === "loading"}
            className={isRegister ? "hero-register-fields space-y-5" : "space-y-5"}
          >
            <span className="sr-only" role="status" aria-live="polite">
              {status === "loading" ? "Adding you to the waitlist." : ""}
            </span>

            <div className={isRegister ? "hero-register-line" : undefined}>
              <label
                htmlFor={nameId}
                className={`micro-sm ${isRegister ? "text-gold-soft" : "text-ink-soft"}`}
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
                  if (status === "error") {
                    setError(null);
                    setStatus("idle");
                  }
                }}
                placeholder={waitlist.form.namePlaceholder}
                aria-invalid={status === "error" && !name.trim()}
                className={isRegister ? "field field-on-ink mt-2" : "field mt-2"}
              />
            </div>

            <div className={isRegister ? "hero-register-line" : undefined}>
              <label
                htmlFor={emailId}
                className={`micro-sm ${isRegister ? "text-gold-soft" : "text-ink-soft"}`}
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
                  if (status === "error") {
                    setError(null);
                    setStatus("idle");
                  }
                }}
                placeholder={waitlist.form.emailPlaceholder}
                aria-invalid={status === "error" && (!email.trim() || !EMAIL_PATTERN.test(email.trim()))}
                aria-describedby={error ? errorId : undefined}
                className={isRegister ? "field field-on-ink mt-2" : "field mt-2"}
              />
            </div>

            <button
              type="submit"
              className={isRegister ? "btn btn--yellow on-ink-btn mt-2 w-full" : "btn mt-2 w-full"}
              disabled={status === "loading"}
            >
              {status === "loading" ? (
                <>
                  <Loader2 size={16} className="spinner" aria-hidden="true" />
                  Adding you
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
                  className={
                    isRegister
                      ? "border-t border-[#f2a3a3]/40 pt-3 text-sm text-[#f6c9c9]"
                      : "border-t border-[#9b2f2f]/30 pt-3 text-sm text-[#8f2a2a]"
                  }
                >
                  {error}
                </motion.p>
              ) : null}
            </AnimatePresence>
          </motion.form>
        )}
      </AnimatePresence>
      {status === "success" && !isRegister ? (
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
