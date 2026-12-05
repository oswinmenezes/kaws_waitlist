type BrandMarkProps = {
  className?: string;
};

export function BrandMark({ className }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      aria-hidden="true"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="24" cy="24" r="21.25" stroke="currentColor" strokeWidth="1.1" />
      <circle cx="24" cy="24" r="17.25" stroke="#C59560" strokeWidth="0.6" />
      <path
        d="M16 13.5v21M16 24l11-10.5M16 24l12 10.5"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="square"
      />
      <circle cx="34" cy="24" r="2.4" fill="#FCC61D" stroke="currentColor" strokeWidth="0.9" />
    </svg>
  );
}

type LogoProps = {
  image?: string | null;
  className?: string;
  labelClassName?: string;
  markClassName?: string;
  href?: string;
};

export function Logo({
  image = null,
  className = "",
  labelClassName = "",
  markClassName = "h-9 w-9",
  href,
}: LogoProps) {
  const content = (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      {image ? (
        <img src={image} alt="KAWS Academy" className="h-9 w-auto" />
      ) : (
        <>
          <BrandMark className={markClassName} />
          <span className={`wordmark ${labelClassName}`}>
            <strong>KAWS</strong> <span>Academy</span>
          </span>
        </>
      )}
    </span>
  );

  if (!href) return content;

  return (
    <a href={href} aria-label="KAWS ACADEMY" title="Back to top" className="inline-flex">
      {content}
    </a>
  );
}
