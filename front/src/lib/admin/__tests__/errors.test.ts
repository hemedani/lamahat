import { describe, expect, it } from "vitest";
import { backendErrorCode } from "../errors";

describe("backendErrorCode", () => {
  it("maps the last-active-admin guard", () => {
    expect(backendErrorCode(new Error("cannot demote or remove the last active admin"))).toBe(
      "lastAdmin",
    );
  });

  it("falls back to generic for unknown messages", () => {
    expect(backendErrorCode(new Error("something new"))).toBe("generic");
    expect(backendErrorCode("not an error")).toBe("generic");
  });
});
