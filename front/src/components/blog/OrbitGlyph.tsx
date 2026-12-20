import type { OrbitGlyph as OrbitGlyphName } from "@/types/content";

/**
 * Orbit glyphs — 24×24, stroke 1.5, currentColor (project icon contract).
 *
 * `shamse` is a six-petal rosette — the same Iranian-Islamic motif as
 * `BrandMark`, reduced to its silhouette so it stays legible at 13–20 px.
 */
interface OrbitGlyphProps {
  glyph: OrbitGlyphName;
  size?: number;
  className?: string;
}

export function OrbitGlyph({ glyph, size = 20, className = "" }: OrbitGlyphProps) {
  const common = {
    xmlns: "http://www.w3.org/2000/svg",
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    className,
  };

  switch (glyph) {
    case "shamse":
      return (
        <svg {...common}>
          {SHAMSE_PETAL_ANGLES.map((angle) => (
            <path
              key={angle}
              transform={`rotate(${angle} 12 12)`}
              d="M12 9.2 8.55 6.02 12 1.9l3.45 4.12Z"
            />
          ))}
          <circle cx="12" cy="12" r="1.15" fill="currentColor" stroke="none" />
        </svg>
      );
    case "reed":
      return (
        <svg {...common}>
          <path d="M5 20c4.5-2.5 8.5-7 11.5-15" />
          <path d="M11.5 13.5c-2.2-.4-3.9-1.7-4.6-3.8 2.2.2 3.8 1.4 4.6 3.8Z" />
          <path d="M14.2 9.4c2.1-.5 3.7-1.8 4.4-3.9-2.2.3-3.7 1.5-4.4 3.9Z" />
          <path d="M8 20h8" />
        </svg>
      );
    case "compass":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8.5" />
          <path d="m15.2 8.8-1.8 4.6-4.6 1.8 1.8-4.6Z" />
          <circle cx="12" cy="12" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      );
    case "lamp":
      return (
        <svg {...common}>
          <circle cx="12" cy="2.4" r="0.85" />
          <path d="M12 3.25v2" />
          <path d="M9 8.2c0-1.5 1.3-2.7 3-2.7s3 1.2 3 2.7" />
          <path d="M7.5 8.2h9l-.7 1.7H8.2Z" />
          <path d="M9 9.9c-1.6 1.3-2.6 3-2.6 4.9 0 2.3 1.3 4.2 3.2 5.2h4.8c1.9-1 3.2-2.9 3.2-5.2 0-1.9-1-3.6-2.6-4.9" />
          <path d="M12 12.2c.9 1.1 1.4 2.1 1.4 2.9a1.4 1.4 0 0 1-2.8 0c0-.8.5-1.8 1.4-2.9Z" />
          <path d="M12 20v1.5" />
        </svg>
      );
    case "braces":
      return (
        <svg {...common}>
          <path d="M9 4.5c-2 0-2.8 1-2.8 2.8v2.4c0 1.2-.7 2-2.2 2.3 1.5.3 2.2 1.1 2.2 2.3v2.4c0 1.8.8 2.8 2.8 2.8" />
          <path d="M15 4.5c2 0 2.8 1 2.8 2.8v2.4c0 1.2.7 2 2.2 2.3-1.5.3-2.2 1.1-2.2 2.3v2.4c0 1.8-.8 2.8-2.8 2.8" />
          <path d="M10.2 12h3.6" />
        </svg>
      );
    case "scale":
      return (
        <svg {...common}>
          <path d="M12 3.5v16" />
          <path d="M8 20.5h8" />
          <path d="M4.5 7.5h15" />
          <path d="M4.5 7.5 2.5 12.5h4Z" />
          <path d="M19.5 7.5 17.5 12.5h4Z" />
          <circle cx="12" cy="7.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
  }
}

const SHAMSE_PETAL_ANGLES = [0, 60, 120, 180, 240, 300];

export { BrandMark } from "./BrandMark";
