import type { LesanContenxt } from "lesan";

export type Role = "user" | "author" | "admin";
export type Status = "active" | "suspended" | "deleted";

/** The shape stored on `context.user` after `setUser`. */
export interface LamahatUser {
  _id: string;
  email?: string;
  displayName?: string;
  role?: Role;
  status?: Status;
}

export interface MyContext extends LesanContenxt {
  user?: LamahatUser;
}
