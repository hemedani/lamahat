/**
 * App wordmarks/logos for `/support`.
 *
 * Hawraa's launcher is a Rub el Hizb (۞) — two overlapping squares with a centre
 * dot — declared as a vector in the Android app. We inline the exact same paths
 * here so the mark scales crisply and inherits the card accent via `currentColor`.
 * Pejvak's launcher is a raster artwork, so the card uses `next/image` on the
 * copied PNG instead (see `public/apps/pejvak.png`).
 */

export interface HawraMarkProps {
  size?: number;
  className?: string;
}

export function HawraMark({ size = 40, className }: HawraMarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 108 108"
      fill="none"
      className={className}
      role="img"
      aria-label="حوراء"
    >
      <path d="M32,32 L76,32 L76,76 L32,76 Z" stroke="currentColor" strokeWidth={4.5} />
      <path d="M54,23 L85,54 L54,85 L23,54 Z" stroke="currentColor" strokeWidth={4.5} />
      <path d="M54,47 a7,7 0 1,0 0.001,0 Z" fill="currentColor" />
    </svg>
  );
}
