import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { nav } from "../content/site";
import { Logo } from "./Logo";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the nav link for the section in the middle of the viewport.
  useEffect(() => {
    const sections = [...nav.links.map((link) => link.href), nav.cta.href]
      .map((href) => document.querySelector<HTMLElement>(href))
      .filter((el): el is HTMLElement => el !== null);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const id = `#${entry.target.id}`;
          setActive(nav.links.some((link) => link.href === id) ? id : null);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));

    const onTop = () => {
      if (window.scrollY < 200) setActive(null);
    };
    window.addEventListener("scroll", onTop, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onTop);
    };
  }, []);

  return (
    <motion.header
      className="site-header"
      data-scrolled={scrolled}
      initial={reduce ? false : { y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="flex h-[var(--header-h)] w-full items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        <Logo
          href="#top"
          markClassName="h-10 w-10"
          className="relative z-[70] text-ink"
        />

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {nav.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="nav-link text-ink"
                  data-active={active === link.href}
                  aria-current={active === link.href ? "location" : undefined}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a href={nav.cta.href} className="btn !min-h-0 !px-4 !py-2.5 !text-sm sm:!px-5">
          <span>{nav.cta.label}</span>
          <ArrowUpRight size={15} className="btn-arrow" aria-hidden="true" />
        </a>
      </div>

      <motion.div
        className="header-progress"
        style={{ scaleX: reduce ? scrollYProgress : progress }}
        aria-hidden="true"
      />
    </motion.header>
  );
}
