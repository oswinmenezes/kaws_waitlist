import { ArrowUp, ArrowUpRight, Mail, Phone } from "lucide-react";
import { footer, nav, site } from "../content/site";
import { Guilloche } from "./Guilloche";
import { Logo } from "./Logo";

type FooterProps = {
  /** Prefix for in-page links when the footer is used on another page ("/"). */
  linkBase?: string;
};

export function Footer({ linkBase = "" }: FooterProps) {
  const to = (href: string) => (href.startsWith("#") ? `${linkBase}${href}` : href);

  return (
    <footer className="site-footer relative overflow-clip">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Guilloche
          className="absolute -right-[14%] top-[38%] w-[min(60vw,36rem)] -translate-y-1/2 text-gold"
          opacity={0.12}
          rings={22}
          points={300}
        />
        <div className="absolute inset-x-0 top-0 h-[3px] bg-gold" />
      </div>

      <div className="relative w-full px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 pb-14 pt-16 md:grid-cols-2 md:pt-20 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-5">
            <a href={linkBase || "#top"} className="footer-brand" aria-label={linkBase ? `${site.name} home` : `${site.name}, back to top`}>
              <Logo markClassName="h-14 w-14" className="text-ink-deep" />
            </a>
            <p className="mt-6 max-w-sm text-[0.9375rem] leading-relaxed text-ink-soft">
              {site.tagline}
            </p>
            <ul className="mt-6 space-y-3">
              <li>
                <a href={`mailto:${site.contact.email}`} className="footer-link footer-contact">
                  <Mail size={15} aria-hidden="true" />
                  {site.contact.email}
                </a>
              </li>
              <li>
                <a href={site.contact.phoneHref} className="footer-link footer-contact">
                  <Phone size={15} aria-hidden="true" />
                  {site.contact.phone}
                </a>
              </li>
            </ul>
            <a href={to(nav.cta.href)} className="btn btn--yellow mt-8">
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
                    <a href={to(link.href)} className="footer-link">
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
                  <li key={social.label} className="flex items-center gap-2 text-sm text-ink-soft">
                    {social.label}
                    <span className="footer-soon">Soon</span>
                  </li>
                ),
              )}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-line py-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
            <p className="text-sm text-ink-soft">{footer.legal}</p>
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {footer.policies.map((policy) =>
                policy.href ? (
                  <li key={policy.label}>
                    <a href={policy.href} className="footer-link !text-sm">
                      {policy.label}
                    </a>
                  </li>
                ) : (
                  <li key={policy.label} className="text-sm text-ink-soft">
                    {policy.label}
                  </li>
                ),
              )}
            </ul>
          </div>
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
