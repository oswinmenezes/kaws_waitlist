import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Fragment } from "react";
import { legal, placeholders, type LegalBlock, type LegalDocument } from "../content/legal";
import { nav, site } from "../content/site";
import { Footer } from "./Footer";
import { Logo } from "./Logo";

/** Renders text, turning `{tbc:key}` into its value or a visible placeholder. */
function Text({ value }: { value: string }) {
  const parts = value.split(/(\{tbc:[a-zA-Z]+\})/);
  return (
    <>
      {parts.map((part, index) => {
        const match = /^\{tbc:([a-zA-Z]+)\}$/.exec(part);
        if (!match) return <Fragment key={index}>{part}</Fragment>;
        const filled = placeholders[match[1]];
        return filled ? (
          <Fragment key={index}>{filled}</Fragment>
        ) : (
          <mark key={index} className="legal-tbc">
            to be confirmed
          </mark>
        );
      })}
    </>
  );
}

function Block({ block }: { block: LegalBlock }) {
  if (typeof block === "string") {
    return (
      <p>
        <Text value={block} />
      </p>
    );
  }
  return (
    <ul>
      {block.list.map((item) => (
        <li key={item}>
          <Text value={item} />
        </li>
      ))}
    </ul>
  );
}

export function LegalPage({ document: doc }: { document: LegalDocument }) {
  const other =
    doc.slug === "privacy"
      ? { label: "Terms of Use", href: "/terms/" }
      : { label: "Privacy Policy", href: "/privacy/" };

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[100] -translate-y-24 border border-ink bg-paper px-4 py-3 text-sm font-semibold text-ink transition-transform duration-200 focus:translate-y-0"
      >
        Skip to content
      </a>

      <header id="top" className="legal-header">
        <div className="shell flex h-[var(--header-h)] items-center justify-between gap-4">
          <a href="/" aria-label={`${site.name} home`} className="inline-flex">
            <Logo />
          </a>
          <a href={`/${nav.cta.href}`} className="btn btn--yellow !hidden sm:!inline-flex">
            {nav.cta.label}
            <ArrowUpRight size={16} className="btn-arrow" aria-hidden="true" />
          </a>
        </div>
      </header>

      <main id="main" tabIndex={-1} className="legal">
        <div className="shell section-pad">
          <a href="/" className="link-line text-sm font-medium text-ink">
            <ArrowLeft size={14} aria-hidden="true" />
            Back to {site.name}
          </a>

          <h1 className="display mt-8 text-[clamp(2.4rem,5vw,4rem)] text-ink-deep">{doc.title}</h1>
          <p className="micro-sm mt-4 text-ink-soft">Last updated {legal.updated}</p>
          <p className="body-lg mt-8 max-w-[44rem] text-ink-soft">{doc.intro}</p>

          <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-8">
            <nav aria-label="On this page" className="lg:col-span-3">
              <ol className="legal-toc">
                {doc.sections.map((section) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`}>{section.heading}</a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="legal-body lg:col-span-8 lg:col-start-5">
              {doc.sections.map((section) => (
                <section key={section.id} id={section.id} aria-labelledby={`${section.id}-h`}>
                  <h2 id={`${section.id}-h`}>{section.heading}</h2>
                  {section.body.map((block, index) => (
                    <Block key={index} block={block} />
                  ))}
                </section>
              ))}

              <p className="mt-14 border-t border-line pt-6 text-sm text-ink-soft">
                See also our{" "}
                <a href={other.href} className="legal-inline-link">
                  {other.label}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer linkBase="/" />
    </>
  );
}
