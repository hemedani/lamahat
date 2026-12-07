/**
 * utils/mod.ts — Shared backend helpers for Lamahat.
 *
 * Scaffold surface used by models and act stubs: timestamp mixin, role mixin,
 * request context type, and the standard preAct chain used by every act.
 */
import { optional, string, type ActFn } from "../deps.ts";

/** createdAt / updatedAt mixin spread into every model's pure fields. */
export const createUpdateAt = {
  createdAt: optional(string()),
  updatedAt: optional(string()),
};

/** activeRoleId mixin spread into act validators (multi-role sessions). */
export const activeRoleMixin = {
  activeRoleId: optional(string()),
};

/** Per-request context shape (populated by the preAct chain). */
export interface MyContext {
  user?: { _id: string; username?: string; roles?: string[] };
  tokens?: Record<string, string>;
}

// ── preAct chain ──────────────────────────────────────────────────────────
// Scaffold stubs. Replace bodies with real JWT verification / RBAC lookups.
// Contract stays stable so act setups below need no change.

export const setTokens: ActFn = async () => {
  // TODO: read Authorization header → verify JWT → coreApp.context.tokens
};

export const setUser: ActFn = async () => {
  // TODO: resolve context.user from verified token subject
};

/**
 * grantAccess — role gate factory.
 * @param rules list of role requirements; scaffold accepts the shape used by acts.
 */
export function grantAccess(
  _rules: Array<{ roles: string[] }>,
): ActFn {
  return async () => {
    // TODO: compare context.user.activeRole against allowed roles; throw 501 on deny
  };
}
