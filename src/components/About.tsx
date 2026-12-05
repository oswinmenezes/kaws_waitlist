import { motion, useReducedMotion } from "framer-motion";
import { about } from "../content/site";
import { BrandMark } from "./Logo";
import { Reveal } from "./Reveal";

export function About() {
  const reduce = useReducedMotion();

  return (
    <section id="academy" className="relative overflow-clip border-t border-line section-pad">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <span className="outline-type absolute -right-[0.04em] top-16 hidden text-[24vw] leading-none opacity-70 lg:block">
          K
        </span>
      </div>

      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <Reveal variant="mask">
              <h2 className="display max-w-[13ch] text-[clamp(2.6rem,5.2vw,4.7rem)]">
                {about.heading}
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-5 lg:col-start-8 lg:pt-3">
            <Reveal delay={0.08} variant="fade-right">
              <p className="body-lg text-ink-deep">{about.lead}</p>
            </Reveal>
            <div className="mt-7 space-y-6">
              {about.body.map((paragraph, index) => (
                <Reveal key={paragraph} delay={0.14 + index * 0.1} variant="cascade">
                  <p className="body-copy">{paragraph}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        <Reveal className="mt-16 lg:mt-20" variant="scale">
          <div className="relative border-y border-ink/30 bg-paper-warm px-6 py-10 md:px-10 md:py-12">
            <span
              className="absolute left-0 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 bg-yellow"
              aria-hidden="true"
            />
            <div className="grid gap-6 md:grid-cols-12 md:items-start md:gap-10">
              <div className="md:col-span-4">
                <p className="display text-3xl leading-none md:text-4xl">
                  {about.definition.term}
                </p>
                <div className="mt-5 h-px w-12 bg-gold" aria-hidden="true" />
              </div>
              <p className="body-lg max-w-[38rem] text-ink-soft md:col-span-6">
                {about.definition.meaning}
              </p>
              <div className="hidden md:col-span-2 md:flex md:justify-end">
                <BrandMark className="h-24 w-24 text-ink lg:h-28 lg:w-28" />
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-4 md:grid-cols-3 md:gap-6">
          {about.beliefs.map((belief, index) => (
            <Reveal key={belief} delay={index * 0.12} variant="cascade">
              <motion.div
                className="group relative h-full border border-line bg-paper-warm/70 p-7 transition-colors duration-300 hover:border-ink/30 hover:bg-paper-warm"
                whileHover={reduce ? undefined : { y: -6 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
              >
                <span
                  className="mb-8 block h-2.5 w-2.5 bg-gold transition-transform duration-300 group-hover:scale-125 group-hover:bg-yellow"
                  aria-hidden="true"
                />
                <p className="display max-w-[18ch] text-[1.5rem] leading-[1.08] md:text-[1.75rem]">
                  {belief}
                </p>
                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-ink transition-all duration-500 group-hover:w-full" />
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
