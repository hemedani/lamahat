import { ORBITS } from "@/content/orbits";
import type { OrbitSlug } from "@/types/content";

/**
 * Deterministic Atlas layout: six orbit clusters arranged around a ring.
 * Coordinates live in a 0–100 space, matching a 100×100 SVG viewBox.
 */

export interface AtlasCluster {
  orbit: OrbitSlug;
  x: number;
  y: number;
  /** Unit vector pointing away from the centre, used to offset labels. */
  dx: number;
  dy: number;
}

export interface AtlasNodePosition {
  slug: string;
  x: number;
  y: number;
  orbit: OrbitSlug;
}

export interface AtlasEdge {
  from: string;
  to: string;
  weight: number;
}

export interface AtlasInput {
  slug: string;
  orbitSlug: OrbitSlug;
  tags: Array<{ slug: string }>;
}

/** Cluster anchors for the six orbits (percent of the canvas). */
export const ATLAS_CLUSTERS: readonly AtlasCluster[] = [
  { orbit: "philosophy", x: 50, y: 15, dx: 0, dy: -1 },
  { orbit: "ai", x: 82, y: 33, dx: 0.87, dy: -0.5 },
  { orbit: "mathematics", x: 82, y: 70, dx: 0.87, dy: 0.5 },
  { orbit: "programming", x: 50, y: 88, dx: 0, dy: 1 },
  { orbit: "quran", x: 18, y: 70, dx: -0.87, dy: 0.5 },
  { orbit: "poetry", x: 18, y: 33, dx: -0.87, dy: -0.5 },
];

const CLUSTER_BY_ORBIT = new Map<OrbitSlug, AtlasCluster>(
  ATLAS_CLUSTERS.map((cluster) => [cluster.orbit, cluster]),
);

/** Build node positions around each orbit's anchor. */
export function buildAtlasNodes(posts: AtlasInput[]): AtlasNodePosition[] {
  const counts = new Map<OrbitSlug, number>();
  for (const post of posts) {
    counts.set(post.orbitSlug, (counts.get(post.orbitSlug) ?? 0) + 1);
  }

  const seen = new Map<OrbitSlug, number>();
  return posts.map((post) => {
    const cluster = CLUSTER_BY_ORBIT.get(post.orbitSlug) ?? ATLAS_CLUSTERS[0];
    const total = counts.get(post.orbitSlug) ?? 1;
    const index = seen.get(post.orbitSlug) ?? 0;
    seen.set(post.orbitSlug, index + 1);

    if (total === 1) {
      return { slug: post.slug, x: cluster.x, y: cluster.y, orbit: post.orbitSlug };
    }

    // Place members on a small ellipse around the anchor; deterministic by index.
    const angle = (index / total) * Math.PI * 2 + (post.orbitSlug.length % 7) * 0.4;
    const radiusX = 7.5 + Math.min(4, total) * 1.2;
    const radiusY = 6.2 + Math.min(4, total) * 1.0;
    return {
      slug: post.slug,
      x: clamp(50 + (cluster.x - 50) + Math.cos(angle) * radiusX),
      y: clamp(50 + (cluster.y - 50) + Math.sin(angle) * radiusY),
      orbit: post.orbitSlug,
    };
  });
}

function clamp(value: number): number {
  return Math.round(Math.max(7, Math.min(93, value)) * 100) / 100;
}

/**
 * Resonance edges connect posts that share at least one tag.
 * Weight is the Jaccard similarity of their tag sets.
 */
export function buildAtlasEdges(posts: AtlasInput[]): AtlasEdge[] {
  const edges: AtlasEdge[] = [];
  for (let i = 0; i < posts.length; i += 1) {
    const a = new Set(posts[i].tags.map((t) => t.slug));
    if (a.size === 0) continue;
    for (let j = i + 1; j < posts.length; j += 1) {
      const b = new Set(posts[j].tags.map((t) => t.slug));
      if (b.size === 0) continue;
      let shared = 0;
      for (const slug of a) if (b.has(slug)) shared += 1;
      if (shared === 0) continue;
      const union = new Set([...a, ...b]).size;
      edges.push({
        from: posts[i].slug,
        to: posts[j].slug,
        weight: Math.round((shared / union) * 100) / 100,
      });
    }
  }
  return edges;
}

/** Count posts per orbit, preserving the canonical orbit order. */
export function orbitCounts(posts: AtlasInput[]): Array<{ orbit: OrbitSlug; count: number }> {
  return ORBITS.map((orbit) => ({
    orbit: orbit.slug,
    count: posts.filter((post) => post.orbitSlug === orbit.slug).length,
  }));
}
