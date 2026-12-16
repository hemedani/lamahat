import { describe, expect, it } from "vitest";
import { mergeDonationLinks, mergePosts, paginate } from "../merge";
import type { BlogPostDTO, DonationLinkDTO } from "@/lib/api";

const post = (id: string, updatedAt?: string): BlogPostDTO => ({ _id: id, updatedAt });
const link = (id: string, order?: number): DonationLinkDTO => ({
  _id: id,
  key: id,
  url: "https://example.com",
  title: { en: id },
  description: { en: id },
  order,
});

describe("mergePosts", () => {
  it("dedupes by _id and keeps the newest first", () => {
    const rows = mergePosts([
      [post("a", "2024-01-01T00:00:00Z"), post("b", "2024-03-01T00:00:00Z")],
      [post("b", "2024-03-01T00:00:00Z"), post("c", "2024-02-01T00:00:00Z")],
    ]);
    expect(rows.map((row) => row._id)).toEqual(["b", "c", "a"]);
  });

  it("falls back to publishedAt/createdAt and tolerates bad dates", () => {
    const rows = mergePosts([
      [{ _id: "old", createdAt: "2023-01-01T00:00:00Z" }, { _id: "bad", updatedAt: "nope" }],
      [{ _id: "new", publishedAt: "2025-01-01T00:00:00Z" }],
    ]);
    expect(rows.map((row) => row._id)).toEqual(["new", "old", "bad"]);
  });
});

describe("mergeDonationLinks", () => {
  it("orders by order then key and dedupes", () => {
    const rows = mergeDonationLinks([
      [link("z", 2), link("a", 1)],
      [link("a", 1), link("b", undefined)],
    ]);
    expect(rows.map((row) => row._id)).toEqual(["b", "a", "z"]);
  });
});

describe("paginate", () => {
  const rows = [1, 2, 3, 4, 5];
  it("slices a 1-based page", () => {
    expect(paginate(rows, 2, 2)).toEqual([3, 4]);
  });
  it("clamps bad input", () => {
    expect(paginate(rows, 0, 0)).toEqual([1]);
    expect(paginate(rows, 9, 2)).toEqual([]);
  });
});
