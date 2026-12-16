import "server-only";

/**
 * Backend capabilities now shipped (plan 02 A/D). On by default; set
 * `ADMIN_HERO=false` / `ADMIN_USERS=false` to hide the screens during an incident.
 */
export const adminFeatures = {
  hero: process.env.ADMIN_HERO !== "false",
  users: process.env.ADMIN_USERS !== "false",
} as const;
