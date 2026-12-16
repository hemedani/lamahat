import { describe, expect, it } from "vitest";
import { safeAdminNext } from "../next-path";

const FALLBACK = "/fa/admin";

describe("safeAdminNext", () => {
  it("keeps same-origin absolute paths", () => {
    expect(safeAdminNext("/fa/admin/posts", FALLBACK)).toBe("/fa/admin/posts");
    expect(safeAdminNext("/en/admin?tab=draft", FALLBACK)).toBe("/en/admin?tab=draft");
  });

  it("falls back for protocol-relative and schemes", () => {
    expect(safeAdminNext("//evil.example", FALLBACK)).toBe(FALLBACK);
    expect(safeAdminNext("https://evil.example", FALLBACK)).toBe(FALLBACK);
    expect(safeAdminNext("javascript:alert(1)", FALLBACK)).toBe(FALLBACK);
    expect(safeAdminNext("/\\evil", FALLBACK)).toBe(FALLBACK);
  });

  it("falls back for missing or non-string values", () => {
    expect(safeAdminNext(undefined, FALLBACK)).toBe(FALLBACK);
    expect(safeAdminNext(null, FALLBACK)).toBe(FALLBACK);
    expect(safeAdminNext("", FALLBACK)).toBe(FALLBACK);
    expect(safeAdminNext("admin", FALLBACK)).toBe(FALLBACK);
  });

  it("trims surrounding whitespace", () => {
    expect(safeAdminNext("  /fa/admin  ", FALLBACK)).toBe("/fa/admin");
  });
});
