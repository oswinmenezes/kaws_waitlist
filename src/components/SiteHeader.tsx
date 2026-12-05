import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { nav, site } from "../content/site";
import { Logo } from "./Logo";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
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
          image={site.logoImage}
          href="#top"
          markClassName="h-8 w-8"
          className="relative z-[70]"
        />

        <a href={nav.cta.href} className="btn !min-h-0 !px-4 !py-2.5 !text-sm sm:!px-5">
          <span>{nav.cta.label}</span>
          <ArrowUpRight size={15} className="btn-arrow" aria-hidden="true" />
        </a>
      </div>
    </motion.header>
  );
}
