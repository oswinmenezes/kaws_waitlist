import { ArrowUpRight } from "lucide-react";
import { footer, nav, site } from "../content/site";
import { Guilloche } from "./Guilloche";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="relative overflow-clip bg-paper pt-16 md:pt-20">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Guilloche
          className="absolute -right-[18%] top-1/2 w-[min(60vw,38rem)] -translate-y-1/2 text-gold"
          opacity={0.2}
          rings={22}
          points={300}
        />
        <div className="absolute inset-x-0 top-0 border-t border-ink" />
      </div>

      <div className="shell relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <div className="footer-wordmark mt-2">
              <span className="block">KAWS</span>
              <span className="outline block">ACADEMY</span>
            </div>
          </div>

          <div className="flex flex-col justify-end gap-8 lg:col-span-4 lg:col-start-9">
            <div>
              <ul className="space-y-3">
                {footer.columns.flatMap((column) => column.links).map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="link-line text-sm text-ink-deep">
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a href={nav.cta.href} className="link-line text-sm text-ink-deep">
                    {nav.cta.label}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <ul className="flex flex-wrap gap-x-5 gap-y-2">
                {footer.socials.map((social) =>
                  social.url ? (
                    <li key={social.label}>
                      <a
                        href={social.url}
                        className="link-line text-sm text-ink-deep"
                        target="_blank"
                        rel="noreferrer"
                      >
                        {social.label}
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    </li>
                  ) : (
                    <li key={social.label} className="text-sm text-ink-soft">
                      {social.label}
                    </li>
                  ),
                )}
              </ul>
            </div>

            <div className="pt-2">
              <Logo
                image={site.logoImage}
                markClassName="h-7 w-7"
                labelClassName="text-ink"
              />
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line py-6 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-ink-soft">{footer.legal}</p>
          <a href="#top" className="link-line text-sm text-ink-soft">
            Back to top
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
