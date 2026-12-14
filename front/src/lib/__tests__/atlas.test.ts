import { describe, expect, it } from "vitest";
import { buildAtlasEdges, buildAtlasNodes, orbitCounts } from "../atlas";
import type { AtlasInput } from "../atlas";

const POSTS: AtlasInput[] = [
  { slug: "a", orbitSlug: "ai-philosophy", tags: [{ slug: "language" }, { slug: "meaning" }] },
  { slug: "b", orbitSlug: "quran", tags: [{ slug: "language" }] },
  { slug: "c", orbitSlug: "ai-philosophy", tags: [{ slug: "meaning" }] },
  { slug: "d", orbitSlug: "poetry", tags: [{ slug: "rumi" }] },
];

describe("atlas layout", () => {
  it("places every post inside the canvas", () => {
    const nodes = buildAtlasNodes(POSTS);
    expect(nodes).toHaveLength(POSTS.length);
    for (const node of nodes) {
      expect(node.x).toBeGreaterThanOrEqual(0);
      expect(node.x).toBeLessThanOrEqual(100);
      expect(node.y).toBeGreaterThanOrEqual(0);
      expect(node.y).toBeLessThanOrEqual(100);
    }
  });

  it("is deterministic", () => {
    expect(buildAtlasNodes(POSTS)).toEqual(buildAtlasNodes(POSTS));
  });

  it("separates posts in the same orbit", () => {
    const nodes = buildAtlasNodes(POSTS);
    const a = nodes.find((n) => n.slug === "a");
    const c = nodes.find((n) => n.slug === "c");
    expect(a && c ? Math.hypot(a.x - c.x, a.y - c.y) : 0).toBeGreaterThan(5);
  });

  it("connects posts that share tags", () => {
    const edges = buildAtlasEdges(POSTS);
    expect(edges.some((e) => (e.from === "a" && e.to === "b") || (e.from === "b" && e.to === "a"))).toBe(true);
    expect(edges.some((e) => (e.from === "a" && e.to === "c") || (e.from === "c" && e.to === "a"))).toBe(true);
    expect(edges.some((e) => e.from === "d" || e.to === "d")).toBe(false);
  });

  it("counts posts per canonical orbit", () => {
    const counts = orbitCounts(POSTS);
    expect(counts).toHaveLength(5);
    expect(counts.find((c) => c.orbit === "ai-philosophy")?.count).toBe(2);
    expect(counts.find((c) => c.orbit === "mathematics")?.count).toBe(0);
  });
});
