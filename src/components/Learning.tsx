import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { learning } from "../content/site";
import { Guilloche } from "./Guilloche";
import { Parallax, SectionRule, WordsReveal } from "./Motion";
import { Reveal } from "./Reveal";

export function Learning() {
  const [openId, setOpenId] = useState<string | null>(
    learning.modules[0]?.id ?? null,
  );
  const reduce = useReducedMotion();

  return (
    <section id="learning" className="relative overflow-clip section-pad">
      <SectionRule />
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      >
        <Parallax
          className="outline-type outline-type--gold absolute -right-[0.05em] top-24 hidden text-[22vw] leading-none opacity-60 lg:block"
          distance={110}
        >
          P
        </Parallax>
      </div>

      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <h2 className="display max-w-[11ch] text-[clamp(2.6rem,5.2vw,4.7rem)]">
              <WordsReveal text={learning.heading} />
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:pt-3">
            <Reveal delay={0.08} variant="fade-right">
              <p className="body-copy">{learning.intro}</p>
            </Reveal>
          </div>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <div className="border-b border-ink">
              {learning.modules.map((module, index) => {
                const open = openId === module.id;
                const panelId = `module-panel-${module.id}`;

                return (
                  <Reveal
                    key={module.id}
                    delay={index * 0.08}
                    variant="cascade"
                  >
                    <article className="ledger-row" data-open={open}>
                      <button
                        type="button"
                        className="ledger-toggle grid grid-cols-[auto_1fr_auto] items-start gap-4 py-6 md:gap-6 md:py-7"
                        aria-expanded={open}
                        aria-controls={panelId}
                        onClick={() => setOpenId(open ? null : module.id)}
                      >
                        <span className="display mt-1 text-sm font-medium text-gold-deep">
                          {module.number}
                        </span>
                        <span>
                          <span className="display block text-[clamp(1.55rem,2.7vw,2.35rem)] leading-[1.02]">
                            {module.title}
                          </span>
                          <span className="mt-2 block max-w-[54ch] text-sm leading-relaxed text-ink-soft md:text-[0.95rem]">
                            {module.description}
                          </span>
                        </span>
                        <span className="ledger-plus mt-1" aria-hidden="true" />
                      </button>

                      <AnimatePresence initial={false}>
                        {open ? (
                          <motion.div
                            id={panelId}
                            initial={reduce ? false : { height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={
                              reduce ? undefined : { height: 0, opacity: 0 }
                            }
                            transition={{
                              duration: 0.45,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            className="overflow-hidden"
                          >
                            <div className="grid gap-x-8 gap-y-3 border-t border-line pb-7 pt-5 md:grid-cols-2 md:pl-12">
                              {module.topics.map((topic, topicIndex) => (
                                <motion.p
                                  key={topic}
                                  className="flex items-baseline gap-3 text-sm text-ink-deep"
                                  initial={
                                    reduce ? false : { opacity: 0, x: -8 }
                                  }
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{
                                    duration: 0.35,
                                    delay: topicIndex * 0.04,
                                  }}
                                >
                                  <span
                                    className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-gold"
                                    aria-hidden="true"
                                  />
                                  {topic}
                                </motion.p>
                              ))}
                            </div>
                          </motion.div>
                        ) : null}
                      </AnimatePresence>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>

          <aside className="lg:col-span-4">
            <Reveal delay={0.12} className="h-full" variant="scale">
              <motion.div
                className="relative overflow-hidden bg-ink p-7 text-paper md:p-8 lg:sticky lg:top-36"
                whileHover={reduce ? undefined : { y: -4 }}
                transition={{ type: "spring", stiffness: 220, damping: 24 }}
              >
                <Guilloche
                  className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 text-gold"
                  opacity={0.4}
                  rings={18}
                />
                <p className="display relative text-2xl leading-tight text-paper">
                  {learning.careers.heading}
                </p>
                <ul className="relative mt-8 space-y-0 border-t border-paper/20">
                  {learning.careers.roles.map((role, i) => (
                    <motion.li
                      key={role}
                      className="border-b border-paper/15 py-5 font-display text-[1.35rem] font-medium leading-[1.1] tracking-[-0.02em] md:text-[1.5rem]"
                      initial={reduce ? false : { opacity: 0, x: 16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.45, delay: 0.1 + i * 0.08 }}
                    >
                      {role}
                    </motion.li>
                  ))}
                </ul>
                <div className="relative mt-8 flex items-center gap-3">
                  <span className="h-2 w-2 bg-yellow" aria-hidden="true" />
                  <span
                    className="h-px flex-1 bg-paper/20"
                    aria-hidden="true"
                  />
                </div>
              </motion.div>
            </Reveal>
          </aside>
        </div>
      </div>
    </section>
  );
}
