import type { LamahatUser, Role } from "./context.ts";

export const ROLES: readonly Role[] = ["user", "author", "admin"];

/** Admin-only capabilities (managing donation links, users, deletion). */
export const isAdmin = (role?: Role): boolean => role === "admin";

/** Content authoring (creating/editing posts, categories, tags). */
export const isAuthor = (role?: Role): boolean =>
  role === "author" || role === "admin";

/** The caller row loaded from the database, with a usable status. */
export const isActiveUser = (user?: LamahatUser): boolean =>
  user?.status === "active";

/** An active author or admin — may preview drafts and read `"all"` lists. */
export const isActiveStaff = (user?: LamahatUser): boolean =>
  isActiveUser(user) && isAuthor(user?.role);

/** An active admin — may read hidden donation links. */
export const isActiveAdmin = (user?: LamahatUser): boolean =>
  isActiveUser(user) && isAdmin(user?.role);
