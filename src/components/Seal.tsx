import { useId } from "react";
import { rosettePaths } from "./Guilloche";

type SealProps = {
  className?: string;
  tone?: "ink" | "paper";
  animated?: boolean;
  label?: string;
};

const INK = "#3338A0";
const GOLD = "#C59560";
const YELLOW = "#FCC61D";
const PAPER = "#F7F7F7";

export function Seal({
  className,
  tone = "ink",
  animated = false,
  label = "KAWS Academy founding register seal",
}: SealProps) {
  const id = useId().replace(/:/g, "");
  const line = tone === "ink" ? INK : PAPER;
  const accent = tone === "ink" ? GOLD : GOLD;
  const highlight = YELLOW;
  const ground = tone === "ink" ? "transparent" : "transparent";
  const innerPaths = rosettePaths({
    rings: 14,
    points: 220,
    radius: 84,
    amplitude: 8,
    frequency: 7,
    wobble: 4,
  });

  const ticks = [];
  for (let i = 0; i < 120; i += 1) {
    const angle = (i / 120) * Math.PI * 2;
    const long = i % 10 === 0;
    const r1 = long ? 148 : 154;
    const r2 = 164;
    ticks.push(
      <line
        key={i}
        x1={220 + Math.cos(angle) * r1}
        y1={220 + Math.sin(angle) * r1}
        x2={220 + Math.cos(angle) * r2}
        y2={220 + Math.sin(angle) * r2}
        stroke={long ? accent : line}
        strokeWidth={long ? 1.4 : 0.6}
        opacity={long ? 0.9 : 0.55}
      />,
    );
  }

  return (
    <svg
      viewBox="0 0 440 440"
      className={className}
      role="img"
      aria-label={label}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <path
          id={`${id}-top`}
          d="M 40 220 A 180 180 0 0 1 400 220"
          fill="none"
        />
        <path
          id={`${id}-bottom`}
          d="M 24 220 A 196 196 0 0 0 416 220"
          fill="none"
        />
        <clipPath id={`${id}-clip`}>
          <circle cx="220" cy="220" r="190" />
        </clipPath>
      </defs>

      <g fill={ground}>
        <circle cx="220" cy="220" r="214" fill="none" stroke={line} strokeWidth="1.2" />
        <circle cx="220" cy="220" r="207" fill="none" stroke={accent} strokeWidth="0.7" />
        <circle cx="220" cy="220" r="168" fill="none" stroke={line} strokeWidth="0.8" />
        <circle cx="220" cy="220" r="140" fill="none" stroke={accent} strokeWidth="0.6" />

        <g className={animated ? "seal-spin" : undefined} style={{ transformOrigin: "220px 220px" }}>
          {ticks}
        </g>

        <g stroke={line} strokeWidth="0.5" opacity="0.22" clipPath={`url(#${id}-clip)`}>
          {innerPaths.map((d, index) => (
            <path key={index} d={d} transform="translate(-16 -16) scale(1.18)" />
          ))}
        </g>

        <text
          fill={line}
          fontFamily="Azeret Mono, monospace"
          fontSize="20"
          letterSpacing="1.6"
        >
          <textPath href={`#${id}-top`} startOffset="50%" textAnchor="middle">
            KAWS ACADEMY · FOUNDING REGISTER
          </textPath>
        </text>
        <text
          fill={line}
          fontFamily="Azeret Mono, monospace"
          fontSize="20"
          letterSpacing="0.8"
          opacity="0.72"
        >
          <textPath href={`#${id}-bottom`} startOffset="50%" textAnchor="middle">
            FINANCIAL CRIME COMPLIANCE · EST. 2026
          </textPath>
        </text>

        <line x1="164" y1="208" x2="276" y2="208" stroke={accent} strokeWidth="0.9" opacity="0.85" />

        <text
          x="220"
          y="196"
          textAnchor="middle"
          fill={accent}
          fontFamily="Azeret Mono, monospace"
          fontSize="8.5"
          letterSpacing="3.2"
        >
          FOUNDING COHORT
        </text>
        <text
          x="220"
          y="252"
          textAnchor="middle"
          fill={line}
          fontFamily="Bricolage Grotesque, sans-serif"
          fontWeight="700"
          fontSize="52"
          letterSpacing="-1.5"
        >
          KAWS
        </text>
        <text
          x="220"
          y="274"
          textAnchor="middle"
          fill={accent}
          fontFamily="Azeret Mono, monospace"
          fontSize="8"
          letterSpacing="3"
        >
          EST. 2026
        </text>
        <path d="M220 292l5 5-5 5-5-5z" fill={accent} opacity="0.9" />
        <circle cx="220" cy="312" r="2.2" fill={highlight} />
      </g>
    </svg>
  );
}
