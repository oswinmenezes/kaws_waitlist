import { site } from "../content/site";

type BrandMarkProps = {
  className?: string;
  /** White-K variant for dark (navy) backgrounds. */
  light?: boolean;
};

/** The KAWS shield mark, cropped from public/logo/logo.png. Decorative. */
export function BrandMark({ className = "", light = false }: BrandMarkProps) {
  return (
    <img
      src={light ? site.logo.markLight : site.logo.mark}
      alt=""
      aria-hidden="true"
      width={512}
      height={512}
      decoding="async"
      className={`object-contain ${className}`}
    />
  );
}

type LogoProps = {
  className?: string;
  labelClassName?: string;
  markClassName?: string;
  href?: string;
  light?: boolean;
};

export function Logo({
  className = "",
  labelClassName = "",
  markClassName = "h-9 w-9",
  href,
  light = false,
}: LogoProps) {
  const content = (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <BrandMark className={markClassName} light={light} />
      <span className={`wordmark ${labelClassName}`}>
        <strong>KAWS<sup className="wordmark-reg">®</sup></strong> <span>Academy</span>
      </span>
    </span>
  );

  if (!href) return content;

  return (
    <a
      href={href}
      aria-label={href === "/" ? `${site.name} home` : site.name}
      title={href === "#top" ? "Back to top" : undefined}
      className="inline-flex"
    >
      {content}
    </a>
  );
}
