import { describe, expect, it } from "vitest";
import { isActiveUser, isAdmin, isStaff } from "../roles";

describe("role helpers", () => {
  it("treats author and admin as staff", () => {
    expect(isStaff("author")).toBe(true);
    expect(isStaff("admin")).toBe(true);
    expect(isStaff("user")).toBe(false);
    expect(isStaff(undefined)).toBe(false);
    expect(isStaff(null)).toBe(false);
  });

  it("reserves admin checks for admins", () => {
    expect(isAdmin("admin")).toBe(true);
    expect(isAdmin("author")).toBe(false);
    expect(isAdmin("user")).toBe(false);
    expect(isAdmin(undefined)).toBe(false);
  });

  it("only accepts active accounts", () => {
    expect(isActiveUser({ status: "active" })).toBe(true);
    expect(isActiveUser({ status: "suspended" })).toBe(false);
    expect(isActiveUser({ status: "deleted" })).toBe(false);
    expect(isActiveUser(null)).toBe(false);
    expect(isActiveUser(undefined)).toBe(false);
  });
});
