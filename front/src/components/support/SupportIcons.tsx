import type { SVGProps } from "react";
import type { IconProps } from "@/components/ui/icons";

/**
 * Support-page icon family — "Lamps of the Observatory".
 *
 * A redesigned, self-contained set for `/support` and its app cards. It keeps
 * the project icon contract (24×24 viewBox, single 1.5 stroke, currentColor,
 * round caps/joins, optically centred) while trading the generic line glyphs
 * for a calmer, more ornamental language: a fanous lantern, a starred heart,
 * four-point sparks and calligraphic arrows.
 */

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

/** Mini fanous — the lamp of the page. */
export function LampIcon({ size, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <circle cx="12" cy="2.6" r="0.9" />
      <path d="M12 3.5v2.1" />
      <path d="M8.9 8.4c0-1.6 1.4-2.8 3.1-2.8s3.1 1.2 3.1 2.8" />
      <path d="M7.4 8.4h9.2l-.7 1.7H8.1Z" />
      <path d="M8.9 10.1c-1.6 1.3-2.6 3-2.6 4.9 0 2.3 1.3 4.2 3.2 5.2h5c1.9-1 3.2-2.9 3.2-5.2 0-1.9-1-3.6-2.6-4.9" />
      <path d="M12 12.4c.9 1.1 1.4 2.1 1.4 2.9a1.4 1.4 0 0 1-2.8 0c0-.8.5-1.8 1.4-2.9Z" />
      <path d="M12 20.2v1.5" />
    </svg>
  );
}

/** Shield carrying a four-point spark — the Ziwound archive. */
export function ShieldIcon({ size, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M12 3.2c2.3 1.4 4.6 2.2 7 2.5v5.5c0 4.4-2.7 7.4-7 9.6-4.3-2.2-7-5.2-7-9.6V5.7c2.4-.3 4.7-1.1 7-2.5Z" />
      <path
        d="M12 8.1l.95 2.15 2.15.95-2.15.95-.95 2.15-.95-2.15-2.15-.95 2.15-.95Z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

/** Heart carrying a four-point spark — giving, and free-as-in-freedom. */
export function HeartStarIcon({ size, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M12 20.4c-.35 0-.69-.12-.98-.36C6.3 16 3.1 13.2 3.1 8.9 3.1 6.2 5.2 4.1 7.8 4.1c1.6 0 3.1.8 4.2 2.1 1.1-1.3 2.6-2.1 4.2-2.1 2.6 0 4.7 2.1 4.7 4.8 0 4.3-3.2 7.1-7.92 11.14-.29.24-.63.36-.98.36Z" />
      <path
        d="M12 8.2l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9Z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

/** Two-star sparkle — section accent. */
export function SparkStarIcon({ size, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M11 3c.6 4.4 2.9 6.7 7.3 7.3-4.4.6-6.7 2.9-7.3 7.3-.6-4.4-2.9-6.7-7.3-7.3C8.1 9.7 10.4 7.4 11 3Z" />
      <path d="M18.8 14.6c.28 2 1.3 3 3.3 3.3-2 .28-3 1.3-3.3 3.3-.28-2-1.3-3-3.3-3.3 2-.28 3-1.3 3.3-3.3Z" />
    </svg>
  );
}

/** Calligraphic check with a spark at the tip — app feature check. */
export function CheckStarIcon({ size, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M4.4 12.7c1.6 1.2 2.9 2.7 3.9 4.4 2.6-4.7 6.1-8.2 10.6-10.4" />
      <path
        d="M19.2 2.2l.5 1.2 1.2.5-1.2.5-.5 1.2-.5-1.2-1.2-.5 1.2-.5Z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

/** Bank card with a star chip — direct payment. */
export function CardStarIcon({ size, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <rect x="2.8" y="5.2" width="18.4" height="13.6" rx="2.4" />
      <path d="M2.8 9.4h18.4" />
      <path d="M5.6 13.4h2.2" />
      <path
        d="M12 11.5l.75 1.65 1.65.75-1.65.75-.75 1.65-.75-1.65-1.65-.75 1.65-.75Z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

/** Bank façade — Sheba / account-to-account transfer. */
export function BankIcon({ size, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M3.4 10 12 4.4 20.6 10" />
      <path d="M5 10.4h14" />
      <path d="M7 13.2v5.2M10.3 13.2v5.2M13.7 13.2v5.2M17 13.2v5.2" />
      <path d="M4.8 20.4h14.4" />
    </svg>
  );
}

/** Bust with a star bead — card holder. */
export function UserIcon({ size, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <circle cx="12" cy="8.2" r="3.5" />
      <path d="M5.2 19.6c.8-3.5 3.4-5.6 6.8-5.6s6 2.1 6.8 5.6" />
    </svg>
  );
}

/** Two overlapping cards — copy to clipboard. */
export function CopyIcon({ size, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <rect x="8.6" y="8.6" width="11.4" height="11.4" rx="2.6" />
      <path d="M15.4 8.6V6.4A2.4 2.4 0 0 0 13 4H6.4A2.4 2.4 0 0 0 4 6.4V13a2.4 2.4 0 0 0 2.4 2.4h2.2" />
    </svg>
  );
}

/** Calligraphic check — copied confirmation. */
export function CheckIcon({ size, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M4.8 12.6c1.7 1.3 3.1 2.9 4.2 4.8 2.5-4.6 5.8-8 10-10.2" />
    </svg>
  );
}

/** Long bead-tailed arrow — buttons and in-page anchors (mirror with `.dir-flip`). */
export function ArrowLongIcon({ size, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M4.4 12h15.4" />
      <path d="m14.6 6.8 5.2 5.2-5.2 5.2" />
      <circle cx="4.4" cy="12" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Diagonal arrow with a star bead at its tail — external links. */
export function ArrowUpRightOrnamentIcon({ size, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M6.4 17.6 17.6 6.4" />
      <path d="M9 6.4h8.6V15" />
      <circle cx="5.4" cy="18.6" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Downward arrow with a bead — scroll / anchor cue. */
export function ArrowDownOrnamentIcon({ size, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M12 4.4v15.4" />
      <path d="m6.8 14.6 5.2 5.2 5.2-5.2" />
      <circle cx="12" cy="4.4" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Store bag stamped with a star — app marketplaces. */
export function StoreBagIcon({ size, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M5.4 8.2h13.2l-1 11.4H6.4Z" />
      <path d="M8.7 8.2V6.8a3.3 3.3 0 0 1 6.6 0v1.4" />
      <path
        d="M12 11.2l.7 1.55 1.55.7-1.55.7-.7 1.55-.7-1.55-1.55-.7 1.55-.7Z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

/** Code brackets around a star — source / GitHub link. */
export function CodeStarIcon({ size, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M8.4 7.4 3.8 12l4.6 4.6" />
      <path d="M15.6 7.4 20.2 12l-4.6 4.6" />
      <path
        d="M12 8.4l.8 1.8 1.8.8-1.8.8-.8 1.8-.8-1.8-1.8-.8 1.8-.8Z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

/** Ornamental quotation mark — filled, for the pull quote. */
export function QuoteMarkIcon({ size = 32, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M10.2 5.6C6.6 7.2 4.4 9.8 4.4 13.4c0 2.6 1.5 4.4 3.7 4.4 2 0 3.4-1.4 3.4-3.4 0-1.9-1.3-3.2-3.1-3.2-.3 0-.6 0-.9.1.3-1.6 1.6-3 3.5-4.1Z" />
      <path d="M19.7 5.6c-3.6 1.6-5.8 4.2-5.8 7.8 0 2.6 1.5 4.4 3.7 4.4 2 0 3.4-1.4 3.4-3.4 0-1.9-1.3-3.2-3.1-3.2-.3 0-.6 0-.9.1.3-1.6 1.6-3 3.5-4.1Z" />
    </svg>
  );
}
