import { hero } from "../content/site";
import { Seal } from "./Seal";

/**
 * The hero's specimen: a ruled founding-register sheet. The certified seal
 * sits beside the register rows it vouches for — founder, credentials, format,
 * subjects, cohort — and a gold stamp marks the sheet as open.
 *
 * Copy lives in `hero.register`; the seal is drawn, never photographed.
 */
export function RegisterSheet() {
  const { register } = hero;

  return (
    <div className="register-sheet-wrap">
      <div className="register-sheet-back" aria-hidden="true" />
      <div className="register-sheet specimen-rules">
        <div className="register-sheet-head">
          <span>{register.eyebrow}</span>
          <span>{register.serial}</span>
        </div>

        <div className="register-sheet-body">
          <div className="register-sheet-seal">
            <Seal className="h-auto w-full" animated={false} />
          </div>

          <dl className="register-rows">
            {register.rows.map((row) => (
              <div className="register-row" key={row.label}>
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="register-sheet-foot">
          <span>{register.founderName}</span>
          <span className="register-sheet-foot-sep" aria-hidden="true">
            /
          </span>
          <span>Founder</span>
        </div>

        <span className="register-stamp" aria-hidden="true">
          {register.stamp}
        </span>
      </div>
    </div>
  );
}
