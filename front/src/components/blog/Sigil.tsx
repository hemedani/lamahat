import type { CSSProperties } from "react";
import { buildSigil } from "@/lib/sigil";
import type { Orbit } from "@/types/content";

interface SigilProps {
  /** Usually the post slug. */
  seed: string;
  orbit?: Orbit;
  /** Number of stars; defaults to 11. */
  count?: number;
  className?: string;
  /** Adds faint orbit rings and an outer dashed circle. */
  framed?: boolean;
  title?: string;
}

/**
 * Deterministic constellation sigil rendered as SVG.
 * Same seed → same sky, on server and client.
 */
export function Sigil({
  seed,
  orbit,
  count = 11,
  className = "",
  framed = true,
  title,
}: SigilProps) {
  const sigil = buildSigil(seed, count);
  const style = orbit
    ? ({ "--orbit": `var(${orbit.accentVar})`, color: `var(${orbit.accentVar})` } as CSSProperties)
    : undefined;

  return (
    <svg
      viewBox="0 0 100 100"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={`sigil-svg h-full w-full ${className}`}
      style={style}
      xmlns="http://www.w3.org/2000/svg"
    >
      {framed ? (
        <g stroke="currentColor" fill="none">
          <circle cx="50" cy="50" r="47" strokeOpacity="0.16" strokeWidth="0.35" strokeDasharray="0.5 3.2" />
          <circle cx="50" cy="50" r="33" strokeOpacity="0.1" strokeWidth="0.3" />
          <circle cx="50" cy="50" r="19" strokeOpacity="0.08" strokeWidth="0.3" />
        </g>
      ) : null}

      <g stroke="currentColor" strokeLinecap="round">
        {sigil.edges.map((edge, index) => {
          const a = sigil.points[edge.from];
          const b = sigil.points[edge.to];
          return (
            <line
              key={index}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              strokeWidth="0.42"
              strokeOpacity={edge.opacity}
            />
          );
        })}
        {/* connect the accent star to its nearest bright point */}
        <line
          x1={sigil.accent.x}
          y1={sigil.accent.y}
          x2={sigil.points[0].x}
          y2={sigil.points[0].y}
          strokeWidth="0.32"
          strokeOpacity="0.35"
          strokeDasharray="1.2 2.4"
        />
      </g>

      <g fill="currentColor">
        {sigil.points.map((point, index) =>
          point.bright ? (
            <g key={index}>
              <circle cx={point.x} cy={point.y} r={point.r * 3.4} opacity="0.12" />
              <circle cx={point.x} cy={point.y} r={point.r} />
            </g>
          ) : (
            <circle key={index} cx={point.x} cy={point.y} r={point.r} opacity="0.78" />
          ),
        )}
        <circle cx={sigil.accent.x} cy={sigil.accent.y} r={sigil.accent.r * 3} opacity="0.14" />
        <circle cx={sigil.accent.x} cy={sigil.accent.y} r={sigil.accent.r} />
      </g>
    </svg>
  );
}
