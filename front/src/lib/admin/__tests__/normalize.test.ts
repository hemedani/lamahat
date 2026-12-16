import { describe, expect, it } from "vitest";
import {
  normalizeAmounts,
  normalizeIdList,
  normalizeLocalized,
  normalizeOptionalString,
} from "../normalize";

describe("normalizeLocalized", () => {
  it("trims values and drops empty locales", () => {
    expect(normalizeLocalized({ fa: "  سلام ", en: "  ", ar: "مرحبا" })).toEqual({
      fa: "سلام",
      ar: "مرحبا",
    });
  });

  it("returns undefined when every locale is empty", () => {
    expect(normalizeLocalized({ fa: " ", en: "", ar: undefined })).toBeUndefined();
  });
});

describe("normalize helpers", () => {
  it("trims optional strings and dedupes ids", () => {
    expect(normalizeOptionalString("  x ")).toBe("x");
    expect(normalizeOptionalString(" ")).toBeUndefined();
    expect(normalizeIdList([" a ", "a", "", "b"])).toEqual(["a", "b"]);
  });

  it("drops invalid amounts", () => {
    expect(normalizeAmounts([10, -1, Number.NaN, 25])).toEqual([10, 25]);
  });
});
