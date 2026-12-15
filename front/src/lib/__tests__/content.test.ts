import { describe, expect, it } from "vitest";
import { GLIMPSE_SOURCES } from "@/content/glimpses";
import { orbitFor, pickLocalized, resolveLocalized } from "@/content/orbits";
import { parseArticle } from "@/lib/markdown";

describe("curated glimpses", () => {
  it("has unique slugs and complete trilingual metadata", () => {
    const slugs = new Set<string>();
    for (const source of GLIMPSE_SOURCES) {
      expect(slugs.has(source.slug)).toBe(false);
      slugs.add(source.slug);
      for (const field of [source.title, source.summary, source.body]) {
        expect(field.fa?.trim().length).toBeGreaterThanOrEqual(8);
        expect(field.en?.trim().length).toBeGreaterThanOrEqual(8);
        expect(field.ar?.trim().length).toBeGreaterThanOrEqual(8);
      }
    }
  });

  it("parses every curated body into blocks", () => {
    for (const source of GLIMPSE_SOURCES) {
      for (const locale of ["fa", "en", "ar"] as const) {
        const blocks = parseArticle(source.body[locale] ?? "");
        expect(blocks.length).toBeGreaterThan(3);
      }
    }
  });
});

describe("localized helpers", () => {
  it("falls back along the documented chain", () => {
    expect(resolveLocalized({ en: "Hello" }, "fa", "en")).toEqual({
      value: "Hello",
      translated: true,
    });
    expect(resolveLocalized({ fa: "سلام", en: "Hello" }, "fa", "fa")).toEqual({
      value: "سلام",
      translated: false,
    });
    expect(pickLocalized(undefined, "fa")).toBe("");
  });

  it("resolves orbit aliases", () => {
    expect(orbitFor("philosophy-of-ai").slug).toBe("ai");
    expect(orbitFor("philosophy").slug).toBe("philosophy");
    expect(orbitFor("math").slug).toBe("mathematics");
    expect(orbitFor("unknown-category").slug).toBe("ai");
  });
});
