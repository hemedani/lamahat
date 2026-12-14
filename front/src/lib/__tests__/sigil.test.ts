import { describe, expect, it } from "vitest";
import { buildSigil } from "../sigil";

describe("buildSigil", () => {
  it("is deterministic for the same seed", () => {
    const a = buildSigil("the-lamp-and-the-map");
    const b = buildSigil("the-lamp-and-the-map");
    expect(a).toEqual(b);
  });

  it("differs for different seeds", () => {
    const a = buildSigil("the-lamp-and-the-map");
    const b = buildSigil("a-reed-between-two-silences");
    expect(a.points).not.toEqual(b.points);
  });

  it("keeps points inside the 100x100 viewBox and clamps count", () => {
    const sigil = buildSigil("edge-case", 99);
    expect(sigil.points.length).toBeLessThanOrEqual(16);
    for (const point of sigil.points) {
      expect(point.x).toBeGreaterThanOrEqual(0);
      expect(point.x).toBeLessThanOrEqual(100);
      expect(point.y).toBeGreaterThanOrEqual(0);
      expect(point.y).toBeLessThanOrEqual(100);
    }
  });

  it("produces edges with valid indices", () => {
    const sigil = buildSigil("schema");
    expect(sigil.edges.length).toBeGreaterThan(0);
    for (const edge of sigil.edges) {
      expect(edge.from).toBeGreaterThanOrEqual(0);
      expect(edge.to).toBeLessThan(sigil.points.length);
      expect(edge.from).not.toBe(edge.to);
    }
  });
});
