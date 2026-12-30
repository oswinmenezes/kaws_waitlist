import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { nav } from "../content/site";
import { Logo } from "./Logo";

/** Logo and name on the left, the waitlist button on the right. */
export function SiteHeader({ linkBase = "" }: { linkBase?: string }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="site-header" data-scrolled={scrolled}>
      {/* Full width: logo at the left edge, button at the right edge. Side
          padding matches the hero text. */}
      <div className="flex h-[var(--header-h)] w-full items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        <Logo href={linkBase || "#top"} />
        <a href={`${linkBase}${nav.cta.href}`} className="btn btn--yellow">
          {nav.cta.label}
          <ArrowUpRight size={16} className="btn-arrow" aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}
