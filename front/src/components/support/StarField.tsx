/**
 * StarField — a quiet scatter of faint, softly twinkling stars in the five
 * observatory accents, echoing the living Glimpse Field on the home page.
 *
 * Deterministic (seeded LCG) so server and client renders agree, pure SVG so
 * it works inside Server Components, and fully themed through `currentColor`
 * + the palette classes (`text-saffron`, `text-turquoise`, …).
 */

const ACCENTS = [
  "text-saffron",
  "text-turquoise",
  "text-iris",
  "text-rose",
  "text-sky",
] as const;

interface Star {
  x: number;
  y: number;
  r: number;
  delay: string;
  color: (typeof ACCENTS)[number];
}

function buildStars(count: number, seed: number): Star[] {
  let s = seed;
  const rand = () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
  return Array.from({ length: count }, () => ({
    x: Number((rand() * 1200).toFixed(1)),
    y: Number((rand() * 640).toFixed(1)),
    r: Number((0.7 + rand() * 1.2).toFixed(2)),
    delay: `${(rand() * 5.5).toFixed(2)}s`,
    color: ACCENTS[Math.floor(rand() * ACCENTS.length)],
  }));
}

export function StarField({
  count = 48,
  seed = 20261220,
  className = "",
}: {
  count?: number;
  seed?: number;
  className?: string;
}) {
  const stars = buildStars(count, seed);
  return (
    <svg
      className={`starfield ${className}`.trim()}
      viewBox="0 0 1200 640"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      {stars.map((star, index) => (
        <g
          key={index}
          transform={`translate(${star.x} ${star.y})`}
          className={`starfield-star ${star.color}`}
          style={{ animationDelay: star.delay }}
        >
          <circle r={star.r * 3.6} className="starfield-halo" />
          <circle r={star.r} className="starfield-core" />
        </g>
      ))}
    </svg>
  );
}
