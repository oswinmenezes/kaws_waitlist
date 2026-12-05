import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useState } from "react";
import { hero } from "../content/site";
import { Guilloche } from "./Guilloche";
import { RegisterSheet } from "./RegisterSheet";
import { Ticker } from "./Ticker";
import { WaitlistForm } from "./WaitlistForm";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();
  const [registered, setRegistered] = useState(false);

  return (
    <section id="top" className="hero">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <motion.div
          className="absolute -right-[16%] top-[-6%] w-[min(78vw,52rem)] text-gold"
          initial={reduce ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: EASE }}
        >
          <Guilloche
            className="h-full w-full"
            opacity={0.3}
            rings={28}
            points={360}
            radius={152}
            amplitude={17}
            frequency={10}
          />
        </motion.div>
        <motion.div
          className="absolute -left-[20%] bottom-[-24%] w-[min(54vw,34rem)] text-ink"
          initial={reduce ? false : { opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.3, delay: 0.15, ease: EASE }}
        >
          <Guilloche className="h-full w-full" opacity={0.06} rings={18} points={260} />
        </motion.div>
      </div>

      <div className="relative z-10 flex w-full flex-1 items-center px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
        <div className="shell !px-0">
          <div className="grid w-full items-center gap-16 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <motion.p
                className="hero-eyebrow"
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: EASE }}
              >
                <span className="hero-eyebrow-dot" aria-hidden="true" />
                <span>{hero.eyebrow}</span>
                <span className="hero-eyebrow-sep" aria-hidden="true" />
                <span>{hero.issue}</span>
              </motion.p>

              <h1 className="hero-title mt-7">
                {hero.headline.map((line, index) => {
                  const hasStop = line.endsWith(".");
                  const text = hasStop ? line.slice(0, -1) : line;

                  return (
                    <span className="line" key={line}>
                      <motion.span
                        initial={reduce ? false : { y: "112%" }}
                        animate={{ y: 0 }}
                        transition={{
                          duration: 0.95,
                          delay: 0.08 + index * 0.09,
                          ease: EASE,
                        }}
                      >
                        {text}
                        {hasStop ? <span className="stop">.</span> : null}
                      </motion.span>
                    </span>
                  );
                })}
              </h1>

              <motion.div
                className="hero-lede"
                initial={reduce ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.42, ease: EASE }}
              >
                <span className="hero-lede-rule" aria-hidden="true" />
                <p className="hero-subhead">{hero.subhead}</p>
              </motion.div>

              <motion.div
                className="hero-register"
                initial={reduce ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.58, ease: EASE }}
              >
                <div className="hero-register-head">
                  <span>{hero.register.eyebrow}</span>
                  <span>{hero.register.serial}</span>
                </div>
                <WaitlistForm
                  variant="register"
                  onRegistered={() => setRegistered(true)}
                />
                <p className="hero-register-note">
                  <span className="hero-note-dot" aria-hidden="true" />
                  {registered
                    ? "You’re on the register — we’ll write when the founding cohort opens."
                    : hero.note}
                </p>
              </motion.div>

              <motion.p
                className="mt-7"
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.92, ease: EASE }}
              >
                <a
                  href="#academy"
                  className="group inline-flex items-center gap-3 px-1 py-2 text-sm font-medium text-ink-soft transition-colors hover:text-ink"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/20 transition-transform duration-300 group-hover:translate-y-1">
                    <ArrowDown size={15} aria-hidden="true" />
                  </span>
                  <span>Explore the academy</span>
                </a>
              </motion.p>
            </div>

            <motion.div
              className="relative flex justify-center lg:col-span-5 lg:justify-end"
              initial={reduce ? false : { opacity: 0, x: 36 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.05, delay: 0.3, ease: EASE }}
            >
              <div className="w-full max-w-[28rem]">
                <RegisterSheet />
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <Ticker />
    </section>
  );
}
