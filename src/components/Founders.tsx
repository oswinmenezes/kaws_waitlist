import { UserRound } from "lucide-react";
import { founders } from "../content/founders";
import { Parallax, WordsReveal } from "./Motion";
import { Reveal } from "./Reveal";

export function Founders() {
  return (
    <section id="founders" className="relative overflow-clip section-pad">
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      >
        <Parallax
          className="outline-type absolute -right-[0.04em] top-24 hidden text-[24vw] leading-none opacity-60 lg:block"
          distance={110}
        >
          K
        </Parallax>
      </div>

      <div className="shell relative">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <h2 className="display max-w-[12ch] text-[clamp(2.6rem,5.2vw,4.7rem)]">
              <WordsReveal text={founders.heading} />
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:pt-3">
            <Reveal delay={0.08} variant="fade-right">
              <p className="body-copy">{founders.intro}</p>
            </Reveal>
          </div>
        </div>

        <div className="mt-14 border-t border-ink lg:mt-20">
          {founders.people.map((person, index) => {
            const flip = index % 2 === 1;

            return (
              <Reveal key={person.id} delay={0.05} variant="rise">
                <article className="grid items-center gap-8 border-b border-line py-12 md:grid-cols-12 md:gap-10 lg:gap-16 lg:py-16">
                  <figure
                    className={`plate w-full max-w-[22rem] md:col-span-5 lg:col-span-4 ${
                      flip ? "md:order-2 md:col-start-8 md:justify-self-end lg:col-start-9" : ""
                    }`}
                  >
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
                      <div className="plate-blank" role="img" aria-label={`Photo of ${person.name} coming soon`}>
                        <UserRound strokeWidth={1} aria-hidden="true" />
                      </div>
                    )}
                  </figure>

                  <div
                    className={`md:col-span-7 lg:col-span-7 ${
                      flip ? "md:order-1 md:col-start-1" : "lg:col-start-6"
                    }`}
                  >
                    <span className="block h-px w-12 bg-gold" aria-hidden="true" />
                    {person.quote ? (
                      <blockquote className="founder-pull mt-7">
                        <p className="display text-[clamp(1.35rem,2.3vw,1.95rem)] leading-[1.22] tracking-[-0.02em] text-ink">
                          {person.bio}
                        </p>
                      </blockquote>
                    ) : (
                      <p className="mt-7 max-w-[46ch] text-[clamp(1.05rem,1.4vw,1.2rem)] leading-relaxed text-ink-soft">
                        {person.bio}
                      </p>
                    )}
                    <div className="mt-8 flex items-center gap-4">
                      <span className="h-2 w-2 shrink-0 bg-yellow" aria-hidden="true" />
                      <div>
                        <h3 className="display text-[1.45rem] leading-[1.05] tracking-[-0.03em] md:text-[1.7rem]">
                          {person.name}
                        </h3>
                        <p className="mt-1 text-sm font-medium tracking-[-0.01em] text-gold-deep">
                          {person.role}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
