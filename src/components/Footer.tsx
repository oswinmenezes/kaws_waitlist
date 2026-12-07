import { ArrowUp, ArrowUpRight } from "lucide-react";
import { footer, nav, site } from "../content/site";
import { Guilloche } from "./Guilloche";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="site-footer on-ink relative overflow-clip">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Guilloche
          className="absolute -right-[14%] top-[38%] w-[min(60vw,36rem)] -translate-y-1/2 text-gold"
          opacity={0.12}
          rings={22}
          points={300}
        />
        <div className="absolute inset-x-0 top-0 h-[3px] bg-gold" />
      </div>

      <div className="shell relative">
        <div className="grid gap-12 pb-14 pt-16 md:grid-cols-2 md:pt-20 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-5">
            <a href="#top" className="footer-brand" aria-label={`${site.name}, back to top`}>
              <Logo light markClassName="h-14 w-14" className="text-paper" />
            </a>
            <p className="mt-6 max-w-sm text-[0.9375rem] leading-relaxed text-paper/75">
              {site.tagline}
            </p>
            <a href={nav.cta.href} className="btn btn--yellow mt-8">
              {nav.cta.label}
              <ArrowUpRight size={16} className="btn-arrow" aria-hidden="true" />
            </a>
          </div>

          {/* Link columns */}
          {footer.columns.map((column) => (
            <div key={column.title} className="lg:col-span-2">
              <h2 className="footer-heading">{column.title}</h2>
              <ul className="mt-5 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="footer-link">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Social */}
          <div className="lg:col-span-3">
            <h2 className="footer-heading">Follow</h2>
            <ul className="mt-5 space-y-3">
              {footer.socials.map((social) =>
                social.url ? (
                  <li key={social.label}>
                    <a
                      href={social.url}
                      className="footer-link"
                      target="_blank"
                      rel="noreferrer"
                    >
                      {social.label}
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  </li>
                ) : (
                  <li key={social.label} className="flex items-center gap-2 text-sm text-paper/55">
                    {social.label}
                    <span className="footer-soon">Soon</span>
                  </li>
                ),
              )}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-paper/15 py-6 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-paper/60">{footer.legal}</p>
          <a href="#top" className="footer-top">
            Back to top
            <span className="footer-top-icon">
              <ArrowUp size={14} aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
