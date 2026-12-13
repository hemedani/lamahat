/**
 * User — a blog author / admin account (email + password).
 *
 * Roles: `user` (reader, no write), `author` (writes posts/categories/tags),
 * `admin` (everything incl. donation links). Ownership of content is per user;
 * there is no org/unit scoping.
 *
 * Pure: email (unique sparse), displayName, passwordHash/Salt/Iterations,
 *       lastLoginAt, role, status
 * Relations: none (child models own the relation to user).
 */
import { coreApp } from "../mod.ts";
import { date, defaulted, enums, number, optional, string } from "lesan";
import { createUpdateAt } from "../utils/createUpdateAt.ts";

export const user_pure = {
  /** Normalised (trim + lowercase). Unique when present — the login handle. */
  email: optional(string()),
  displayName: optional(string()),
  /** PBKDF2 output + params. Absent for rows that never set a password. */
  passwordHash: optional(string()),
  passwordSalt: optional(string()),
  passwordIterations: optional(number()),
  lastLoginAt: optional(date()),
  role: defaulted(enums(["user", "author", "admin"]), "user"),
  status: defaulted(enums(["active", "suspended", "deleted"]), "active"),
  ...createUpdateAt,
};

export const user_relations = {};

export const users = () =>
  coreApp.odm.newModel("user", user_pure, user_relations, {
    createIndex: {
      indexSpec: { email: 1 },
      options: { unique: true, sparse: true },
    },
  });
