import { motion, useReducedMotion } from "framer-motion";
import { waitlist } from "../content/site";
import { Guilloche } from "./Guilloche";
import { Parallax, SectionRule, WordsReveal } from "./Motion";
import { Reveal } from "./Reveal";
import { WaitlistForm } from "./WaitlistForm";

export function Waitlist() {
  const reduce = useReducedMotion();

  return (
    <section
      id="waitlist"
      aria-labelledby="waitlist-heading"
      className="waitlist-panel on-ink"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Parallax
          className="absolute -left-[18%] top-1/2 w-[min(70vw,42rem)] -translate-y-1/2 text-gold"
          distance={60}
          turn={-14}
        >
          <Guilloche
            className="w-full"
            opacity={0.32}
            rings={24}
            points={320}
          />
        </Parallax>
        <SectionRule className="border-paper/20" />
      </div>

      <div className="shell relative section-pad">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-start lg:gap-8">
          <div className="lg:col-span-6">
            <h2
              id="waitlist-heading"
              className="display max-w-[12ch] text-[clamp(2.7rem,5.4vw,4.9rem)]"
            >
              <WordsReveal text={waitlist.heading} />
            </h2>

            <Reveal delay={0.08} variant="blur">
              <p className="body-lg mt-7 max-w-[34rem] text-paper/75">
                {waitlist.body}
              </p>
            </Reveal>

            <div className="mt-12 max-w-[30rem] space-y-5">
              {waitlist.steps.map((step, index) => (
                <Reveal
                  key={step.number}
                  delay={0.12 + index * 0.1}
                  variant="cascade"
                >
                  <div className="flex items-start gap-5 border-b border-paper/15 pb-5">
                    <span className="display pt-0.5 text-lg text-gold-soft">
                      {step.number}
                    </span>
                    <p className="text-base leading-relaxed text-paper/85">
                      {step.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <Reveal delay={0.14} variant="fade-right">
              <motion.div
                className="form-sheet !p-7 md:!p-9"
                whileHover={reduce ? undefined : { y: -4 }}
                transition={{ type: "spring", stiffness: 220, damping: 24 }}
              >
                <div className="mb-8">
                  <p className="display text-[2rem] leading-[0.95] text-ink-deep md:text-[2.4rem]">
                    Get early access.
                  </p>
                  <p className="mt-3 max-w-[28ch] text-sm leading-relaxed text-ink-soft">
                    Save your spot for the first cohort.
                  </p>
                </div>
                <WaitlistForm />
              </motion.div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
