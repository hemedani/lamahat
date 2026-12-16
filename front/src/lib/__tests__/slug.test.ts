import { describe, expect, it } from "vitest";
import { slugify } from "../slug";

describe("slugify", () => {
  it("lowercases and hyphenates latin words", () => {
    expect(slugify("Hello, World!")).toBe("hello-world");
  });

  it("keeps Persian letters (Unicode slugs are valid)", () => {
    expect(slugify("سلام دنیا")).toBe("سلام-دنیا");
  });

  it("turns the Persian half-space into a hyphen", () => {
    expect(slugify("می‌خواهم")).toBe("می-خواهم");
  });

  it("strips Arabic diacritics", () => {
    expect(slugify("مُحَمَّد")).toBe("محمد");
  });

  it("collapses repeated separators and trims edges", () => {
    expect(slugify("  a -- b  ")).toBe("a-b");
    expect(slugify("---x---")).toBe("x");
  });

  it("drops punctuation and emoji", () => {
    expect(slugify("post: “سلام” ✨ #1")).toBe("post-سلام-1");
  });

  it("returns an empty string when nothing usable remains", () => {
    expect(slugify("!!! ✨ ---")).toBe("");
  });
});
