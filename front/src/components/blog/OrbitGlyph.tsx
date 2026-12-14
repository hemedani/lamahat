import type { OrbitGlyph as OrbitGlyphName } from "@/types/content";

interface OrbitGlyphProps {
  glyph: OrbitGlyphName;
  size?: number;
  className?: string;
}

/** Orbit glyphs — 24×24, stroke 1.5, currentColor (project icon contract). */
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
    case "star8":
      return (
        <svg {...common}>
          <path d="M12 2.8 14.4 9.6 21.2 12l-6.8 2.4L12 21.2l-2.4-6.8L2.8 12l6.8-2.4Z" />
          <path d="M5.6 5.6 9.6 9.6M18.4 5.6l-4 4M18.4 18.4l-4-4M5.6 18.4l4-4" />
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
          <path d="M12 3.2c1.8 2.1 2.7 3.8 2.7 5.2a2.7 2.7 0 0 1-5.4 0c0-1.4.9-3.1 2.7-5.2Z" />
          <path d="M6.5 12.5h11l1.5 4.2H5Z" />
          <path d="M9 16.7V20h6v-3.3" />
          <path d="M10 20h4" />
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
  }
}

/** Brand mark — an eight-point star with a central glimpse. */
export function BrandMark({ size = 34, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="20" cy="20" r="18.2" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1" />
      <path
        d="M20 4.5 23.6 14.2 33.5 16.4 25.8 23.3 28.2 33.2 20 27.6 11.8 33.2 14.2 23.3 6.5 16.4 16.4 14.2Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M20 11.5 22 18 28.5 20 22 22 20 28.5 18 22 11.5 20 18 18Z"
        fill="currentColor"
        fillOpacity="0.9"
      />
    </svg>
  );
}
