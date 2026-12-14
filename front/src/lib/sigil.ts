/**
 * Deterministic constellation sigils.
 *
 * Each slug maps to the same sky forever: a stable hash seeds a PRNG that places
 * stars on three rings and connects near neighbours. Pure + isomorphic, so the
 * server and client always agree.
 */

export interface SigilPoint {
  x: number;
  y: number;
  r: number;
  /** True for the brighter "named" stars. */
  bright: boolean;
}

export interface SigilEdge {
  from: number;
  to: number;
  opacity: number;
}

export interface Sigil {
  points: SigilPoint[];
  edges: SigilEdge[];
  /** A small secondary accent cluster near the outer ring. */
  accent: SigilPoint;
}

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function round(value: number): number {
  return Math.round(value * 100) / 100;
}

/**
 * Generate a constellation inside a 100×100 viewBox.
 * @param seed  usually the post slug
 * @param count number of stars (7–14 looks best)
 */
export function buildSigil(seed: string, count = 11): Sigil {
  const safeCount = Math.max(6, Math.min(16, Math.floor(count)));
  const rand = mulberry32(hashString(seed));
  const points: SigilPoint[] = [];

  // A bright anchor star, slightly off-centre.
  points.push({
    x: round(50 + (rand() - 0.5) * 14),
    y: round(48 + (rand() - 0.5) * 14),
    r: 1.7,
    bright: true,
  });

  const rings = [
    { radius: 17, count: 3 },
    { radius: 29, count: 4 },
    { radius: 39, count: safeCount - 8 > 0 ? safeCount - 8 : 3 },
  ];
  const ringPhase = rand() * Math.PI * 2;

  for (let ringIndex = 0; ringIndex < rings.length; ringIndex += 1) {
    const ring = rings[ringIndex];
    for (let j = 0; j < ring.count && points.length < safeCount; j += 1) {
      const angle =
        ringPhase +
        (j / ring.count) * Math.PI * 2 +
        (rand() - 0.5) * (ringIndex === 0 ? 0.75 : 0.5);
      const radius = ring.radius + (rand() - 0.5) * 6;
      points.push({
        x: round(50 + Math.cos(angle) * radius),
        y: round(50 + Math.sin(angle) * radius * 0.92),
        r: round(0.65 + rand() * 0.85),
        bright: rand() > 0.72,
      });
    }
  }

  // Connect each star to its nearest neighbour and the anchor, avoiding
  // duplicate edges and over-dense hairballs.
  const edgeKeys = new Set<string>();
  const edges: SigilEdge[] = [];

  const addEdge = (from: number, to: number) => {
    if (from === to) return;
    const key = from < to ? `${from}-${to}` : `${to}-${from}`;
    if (edgeKeys.has(key)) return;
    const a = points[from];
    const b = points[to];
    const distance = Math.hypot(a.x - b.x, a.y - b.y);
    if (distance > 46) return;
    edgeKeys.add(key);
    edges.push({
      from,
      to,
      opacity: round(Math.max(0.18, 0.62 - distance / 90)),
    });
  };

  for (let i = 1; i < points.length; i += 1) {
    let nearest = 0;
    let nearestDistance = Number.POSITIVE_INFINITY;
    for (let j = 0; j < points.length; j += 1) {
      if (i === j) continue;
      const distance = Math.hypot(points[i].x - points[j].x, points[i].y - points[j].y);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearest = j;
      }
    }
    addEdge(i, nearest);
    if (i % 3 === 0) addEdge(i, 0);
  }

  const accentAngle = rand() * Math.PI * 2;
  const accentRadius = 42 + rand() * 3;
  const accent: SigilPoint = {
    x: round(50 + Math.cos(accentAngle) * accentRadius),
    y: round(50 + Math.sin(accentAngle) * accentRadius),
    r: 1.15,
    bright: true,
  };

  return { points, edges, accent };
}
