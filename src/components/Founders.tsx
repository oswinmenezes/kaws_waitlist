import { motion, useReducedMotion } from "framer-motion";
import { founders } from "../content/founders";
import { Guilloche } from "./Guilloche";
import { Reveal } from "./Reveal";

export function Founders() {
  const reduce = useReducedMotion();

  return (
    <section id="founders" className="relative overflow-clip section-pad">
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      >
        <span className="outline-type absolute -right-[0.04em] top-24 hidden text-[24vw] leading-none opacity-60 lg:block">
          K
        </span>
      </div>

      <div className="shell relative">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <Reveal variant="mask">
              <h2 className="display max-w-[12ch] text-[clamp(2.6rem,5.2vw,4.7rem)]">
                {founders.heading}
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:pt-3">
            <Reveal delay={0.08} variant="fade-right">
              <p className="body-copy">{founders.intro}</p>
            </Reveal>
          </div>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3 md:gap-6 lg:gap-8">
          {founders.people.map((person, index) => (
            <Reveal key={person.id} delay={index * 0.12} variant="cascade">
              <motion.article
                className="group h-full"
                whileHover={reduce ? undefined : { y: -8 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
              >
                <figure className="plate">
                  {person.photo ? (
                    <picture>
                      <source srcSet={person.photo.webp} type="image/webp" />
                      <img
                        className="plate-photo"
                        src={person.photo.jpg}
                        alt={person.photo.alt}
                        width={371}
                        height={464}
                        loading="lazy"
                      />
                    </picture>
                  ) : (
                    <>
                      <Guilloche
                        className="plate-rosette absolute inset-0 m-auto h-[92%] w-[92%] text-gold"
                        opacity={0.5}
                        rings={22}
                        points={280}
                      />
                      <div className="absolute inset-0 z-[2] flex items-center justify-center p-6">
                        <span className="plate-monogram display text-[clamp(4.8rem,8vw,7.5rem)] leading-none text-ink">
                          {person.monogram}
                        </span>
                      </div>
                    </>
                  )}
                  <span className="plate-corner" aria-hidden="true" />
                </figure>

                <div className="mt-5 border-t border-ink pt-5">
                  <h3 className="display text-[1.45rem] leading-[1.05] tracking-[-0.03em] md:text-[1.7rem]">
                    {person.name ?? "To be announced"}
                  </h3>
                  <p className="mt-2 text-sm font-medium tracking-[-0.01em] text-gold-deep">
                    {person.role}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                    {person.bio}
                  </p>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

