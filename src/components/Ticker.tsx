import { hero } from "../content/site";

export function Ticker() {
  const items = [...hero.ticker, ...hero.ticker];

  return (
    <div className="ticker" aria-label="Subjects taught">
      <div className="ticker-track">
        <ul className="ticker-list ticker-marquee">
          {items.map((item, index) => (
            <li className="ticker-item" key={`${item}-${index}`}>
              <span className="ticker-mark" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
        <ul className="ticker-list ticker-marquee" aria-hidden="true">
          {items.map((item, index) => (
            <li className="ticker-item" key={`${item}-dup-${index}`}>
              <span className="ticker-mark" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
