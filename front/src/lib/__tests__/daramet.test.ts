import { describe, expect, it } from "vitest";
import {
  DARAMET_DEFAULT_AMOUNTS,
  DARAMET_PAGE_URL,
  DARAMET_WEBINTENT_PREFIX,
  darametDonateHref,
  parseDarametStats,
} from "../daramet";

describe("darametDonateHref", () => {
  it("returns the public page URL without an amount", () => {
    expect(darametDonateHref()).toBe("https://daramet.com/lamahat");
    expect(DARAMET_PAGE_URL).toBe("https://daramet.com/lamahat");
  });

  it("builds a WebIntent link with the amount in Toman", () => {
    expect(darametDonateHref(100_000)).toBe("https://daramet.com/lamahat?webintent&donate=100000");
    expect(`${DARAMET_WEBINTENT_PREFIX}50000`).toBe("https://daramet.com/lamahat?webintent&donate=50000");
  });

  it("truncates fractional amounts and appends an optional message", () => {
    expect(darametDonateHref(50_000.9, " thanks ")).toBe(
      "https://daramet.com/lamahat?webintent&donate=50000&message=thanks",
    );
    expect(darametDonateHref(50_000, "   ")).toBe(
      "https://daramet.com/lamahat?webintent&donate=50000",
    );
  });

  it("keeps preset amounts positive and ascending", () => {
    expect(DARAMET_DEFAULT_AMOUNTS.length).toBeGreaterThanOrEqual(3);
    DARAMET_DEFAULT_AMOUNTS.forEach((amount, index) => {
      expect(amount).toBeGreaterThan(0);
      if (index > 0) expect(amount).toBeGreaterThan(DARAMET_DEFAULT_AMOUNTS[index - 1]);
    });
  });
});

describe("parseDarametStats", () => {
  it("reads numeric totals", () => {
    expect(parseDarametStats({ total_donates: 12, total_amount_tomans: 450_000 })).toEqual({
      count: 12,
      totalTomans: 450_000,
    });
  });

  it("treats an empty total_donates array as zero", () => {
    expect(parseDarametStats({ total_donates: [], total_amount_tomans: 0 })).toEqual({
      count: 0,
      totalTomans: 0,
    });
  });

  it("accepts numeric strings and rejects malformed payloads", () => {
    expect(parseDarametStats({ total_donates: "3", total_amount_tomans: "150000" })).toEqual({
      count: 3,
      totalTomans: 150_000,
    });
    expect(parseDarametStats(null)).toBeNull();
    expect(parseDarametStats({ total_amount_tomans: "nope" })).toBeNull();
    expect(parseDarametStats({ total_amount_tomans: -1 })).toBeNull();
  });
});
