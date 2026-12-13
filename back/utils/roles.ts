import type { Role } from "./context.ts";

export const ROLES: readonly Role[] = ["user", "author", "admin"];

/** Admin-only capabilities (managing donation links, users, deletion). */
export const isAdmin = (role?: Role): boolean => role === "admin";

/** Content authoring (creating/editing posts, categories, tags). */
export const isAuthor = (role?: Role): boolean =>
  role === "author" || role === "admin";
