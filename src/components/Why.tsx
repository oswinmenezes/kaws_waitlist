import { motion, useReducedMotion } from "framer-motion";
import { why } from "../content/site";
import { Guilloche } from "./Guilloche";
import { Parallax, SectionRule, TiltCard, WordsReveal } from "./Motion";
import { Reveal } from "./Reveal";

export function Why() {
  const reduce = useReducedMotion();

  return (
    <section id="why" className="on-ink relative overflow-clip bg-ink text-paper">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Parallax
          className="absolute -right-[12%] top-1/2 w-[min(70vw,46rem)] -translate-y-1/2 text-gold"
          distance={60}
          turn={14}
        >
          <Guilloche
            className="w-full"
            opacity={0.38}
            rings={26}
            points={340}
          />
        </Parallax>
        <Parallax
          className="outline-type outline-type--paper absolute -left-[0.04em] bottom-0 hidden text-[18vw] leading-none lg:block"
          distance={90}
        >
          KA
        </Parallax>
        <SectionRule className="border-paper/15" />
      </div>

      <div className="shell relative section-pad">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <h2 className="display max-w-[13ch] text-[clamp(2.6rem,5.2vw,4.7rem)]">
              <WordsReveal text={why.heading} />
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:pt-3">
            <Reveal delay={0.08} variant="fade-right">
              <p className="body-lg text-paper/75">{why.lead}</p>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-3 lg:mt-20">
          {why.pillars.map((pillar, index) => (
            <Reveal key={pillar.title} delay={index * 0.12} variant="fall">
              <TiltCard>
                <article className="group relative h-full border border-paper/15 bg-paper/[0.03] p-7 backdrop-blur-[1px] transition-colors duration-300 hover:border-gold/60 hover:bg-paper/[0.06] md:p-8">
                  <span
                    className="mb-8 block h-px w-10 bg-gold transition-all duration-300 group-hover:w-16 group-hover:bg-yellow"
                    aria-hidden="true"
                  />
                  <h3 className="display max-w-[15ch] text-[1.7rem] leading-[1.02] md:text-[1.95rem]">
                    {pillar.title}
                  </h3>
                  <p className="mt-5 max-w-[42ch] text-sm leading-relaxed text-paper/70">
                    {pillar.body}
                  </p>
                  <span className="pointer-events-none absolute right-5 top-5 font-display text-5xl leading-none text-paper/[0.05] transition-colors duration-300 group-hover:text-gold/15">
                    0{index + 1}
                  </span>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16 lg:mt-20" variant="blur">
          <div className="flex flex-col gap-8 border-t border-paper/20 pt-10 md:flex-row md:items-end md:justify-between">
            <p className="display max-w-[18ch] text-[clamp(2rem,4.4vw,3.8rem)] leading-[0.98]">
              {why.pull}
            </p>
            <motion.div
              className="flex items-center gap-4 pb-1"
              initial={reduce ? false : { opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <span className="h-2.5 w-2.5 bg-yellow" aria-hidden="true" />
              <span className="h-px w-16 bg-gold/60" aria-hidden="true" />
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
