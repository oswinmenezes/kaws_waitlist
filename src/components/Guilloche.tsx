import { useMemo } from "react";

type RosetteOptions = {
  rings?: number;
  points?: number;
  radius?: number;
  amplitude?: number;
  frequency?: number;
  wobble?: number;
  phaseStep?: number;
};

/**
 * A deterministic guilloche rosette. Security printing uses these overlapping
 * curves to make documents hard to copy; here they are generated as geometry,
 * never as a bitmap texture.
 */
export function rosettePaths({
  rings = 24,
  points = 300,
  radius = 148,
  amplitude = 16,
  frequency = 9,
  wobble = 7,
  phaseStep = 0.13,
}: RosetteOptions = {}): string[] {
  const paths: string[] = [];
  for (let ring = 0; ring < rings; ring += 1) {
    const phase = ring * phaseStep;
    const rBase = radius + (ring % 4) * 1.6;
    let d = "";
    for (let point = 0; point <= points; point += 1) {
      const t = (point / points) * Math.PI * 2;
      const wave =
        Math.sin(frequency * t + phase) * amplitude +
        Math.sin((frequency * 0.5 + 1) * t - phase * 0.8) * wobble;
      const r = rBase + wave;
      const x = 200 + r * Math.cos(t + phase * 0.06);
      const y = 200 + r * Math.sin(t + phase * 0.09);
      d += `${point === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)}`;
    }
    paths.push(d);
  }
  return paths;
}

type GuillocheProps = {
  className?: string;
  rings?: number;
  opacity?: number;
  strokeWidth?: number;
  points?: number;
  radius?: number;
  amplitude?: number;
  frequency?: number;
};

export function Guilloche({
  className,
  rings = 24,
  opacity = 0.32,
  strokeWidth = 0.55,
  points = 300,
  radius = 148,
  amplitude = 16,
  frequency = 9,
}: GuillocheProps) {
  const paths = useMemo(
    () => rosettePaths({ rings, points, radius, amplitude, frequency }),
    [rings, points, radius, amplitude, frequency],
  );

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 400"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g stroke="currentColor" strokeWidth={strokeWidth} opacity={opacity}>
        {paths.map((d, index) => (
          <path key={index} d={d} />
        ))}
      </g>
    </svg>
  );
}
