import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { hero, nav } from "../content/site";
import { Guilloche } from "./Guilloche";
import { HeroBook } from "./HeroBook";
import { Ticker } from "./Ticker";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section id="top" className="hero on-ink">
      <div className="hero-split">
        <div className="hero-main">
          <div className="hero-main-inner">
            <h1 className="hero-title">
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

            <motion.p
              className="hero-subhead"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.36, ease: EASE }}
            >
              {hero.subhead}
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.5, ease: EASE }}
            >
              <a href={nav.cta.href} className="btn btn--yellow">
                {nav.cta.label}
                <ArrowUpRight
                  size={17}
                  className="btn-arrow"
                  aria-hidden="true"
                />
              </a>
              <a href="#academy" className="hero-explore">
                <span className="hero-explore-icon">
                  <ArrowDown size={15} aria-hidden="true" />
                </span>
                <span>Explore the academy</span>
              </a>
            </motion.div>
          </div>
        </div>

        <div className="hero-side">
          <motion.div
            className="hero-amoeba hero-amoeba--main"
            aria-hidden="true"
            initial={reduce ? false : { opacity: 0, scale: 0.9, rotate: -8 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.6, ease: EASE }}
          >
            <Guilloche
              className="h-full w-full"
              opacity={0.5}
              rings={22}
              points={280}
            />
          </motion.div>
          <motion.div
            className="hero-amoeba hero-amoeba--small"
            aria-hidden="true"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.6, delay: 0.3, ease: EASE }}
          >
            <Guilloche
              className="h-full w-full"
              opacity={0.4}
              rings={16}
              points={240}
            />
          </motion.div>

          <motion.div
            className="hero-book"
            initial={reduce ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.25, ease: EASE }}
          >
            <HeroBook />
          </motion.div>
        </div>
      </div>

      <Ticker />
    </section>
  );
}
