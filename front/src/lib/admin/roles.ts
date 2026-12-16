/**
 * Pure role/status helpers — safe to import from tests and any runtime.
 * No server-only imports live here.
 */

export const ADMIN_ROLES = ["user", "author", "admin"] as const;
export type AdminRole = (typeof ADMIN_ROLES)[number];

export const ADMIN_STATUSES = ["active", "suspended", "deleted"] as const;
export type AdminStatus = (typeof ADMIN_STATUSES)[number];

export interface SessionUser {
  _id?: string;
  email?: string;
  displayName?: string;
  role?: AdminRole;
  status?: AdminStatus;
}

export function isStaff(role: string | undefined | null): boolean {
  return role === "author" || role === "admin";
}

export function isAdmin(role: string | undefined | null): boolean {
  return role === "admin";
}

/** Session is usable only when the account is explicitly active. */
export function isActiveUser(user: Pick<SessionUser, "status"> | null | undefined): boolean {
  return user?.status === "active";
}
