import type { SVGProps } from "react";

/**
 * Custom icon system for Lamahat — strict scaling rules:
 *   • viewBox is always "0 0 24 24"
 *   • stroke uses `currentColor` (never a hardcoded fill)
 *   • stroke-width is a single project constant (1.5)
 *   • shapes are optically centred within the 24×24 grid
 *   • paths are optimised (minimal nodes, no stray transforms)
 *
 * Every icon spreads SVGProps so size/color/className stay overridable.
 */
export type IconProps = SVGProps<SVGSVGElement> & { size?: number };

const STROKE_WIDTH = 1.5;

function base(size = 24): SVGProps<SVGSVGElement> {
  return {
    xmlns: "http://www.w3.org/2000/svg",
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: STROKE_WIDTH,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };
}

export function HeartIcon({ size, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M12 20s-7-4.35-9.5-8.5C1 8.5 2.5 5 6 5c2 0 3.2 1.2 4 2.3C10.8 6.2 12 5 14 5c3.5 0 5 3.5 3.5 6.5C19 15.65 12 20 12 20Z" />
    </svg>
  );
}

export function BookIcon({ size, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5Z" />
      <path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5Z" />
    </svg>
  );
}

export function ExternalLinkIcon({ size, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M14 4h6v6" />
      <path d="M20 4 12 12" />
      <path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
    </svg>
  );
}

export function ArrowUpRightIcon({ size, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

export function SparkIcon({ size, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M12 2.75 14.1 9.9 21.25 12l-7.15 2.1L12 21.25l-2.1-7.15L2.75 12 9.9 9.9 12 2.75Z" />
      <path d="m19 2 .55 1.85L21.4 4.4l-1.85.55L19 6.8l-.55-1.85L16.6 4.4l1.85-.55L19 2Z" />
    </svg>
  );
}
