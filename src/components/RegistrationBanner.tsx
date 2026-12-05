import { ArrowUpRight } from "lucide-react";

const items = [
  "Courses coming out soon",
  "271+ people already on the waitlist",
  "Add your name to the waitlist",
];

export function RegistrationBanner() {
  const loop = [...items, ...items, ...items, ...items];

  return (
    <div className="register-banner" aria-label="Waitlist notice">
      <div className="register-banner-marquee">
        <div className="register-banner-track-inner">
          {loop.map((item, index) => (
            <span className="register-banner-item" key={`${item}-${index}`}>
              <span className="register-banner-dot" aria-hidden="true" />
              {item === "Add your name to the waitlist" ? (
                <a href="#waitlist" className="register-banner-link">
                  {item}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              ) : (
                <span>{item}</span>
              )}
            </span>
          ))}
        </div>
        <div className="register-banner-track-inner" aria-hidden="true">
          {loop.map((item, index) => (
            <span className="register-banner-item" key={`dup-${item}-${index}`}>
              <span className="register-banner-dot" aria-hidden="true" />
              {item === "Add your name to the waitlist" ? (
                <a href="#waitlist" className="register-banner-link" tabIndex={-1}>
                  {item}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              ) : (
                <span>{item}</span>
              )}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
