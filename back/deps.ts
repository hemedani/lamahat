/**
 * deps.ts — Centralised dependency surface for the Lamahat backend.
 *
 * Pin every third-party import here so the rest of the codebase imports from a
 * single module. Placeholder versions — bump deliberately, not implicitly.
 */

// ── Lesan framework (MongoDB-based ODM/ORM + act pipeline) ──────────────
export {
  // schema primitives
  object,
  string,
  number,
  boolean,
  array,
  optional,
  objectIdValidation,
  // relation typing
  type RelationDataType,
  type RelationSortOrderType,
  // act pipeline
  type ActFn,
  // core
  Lesan,
  ObjectId,
} from "jsr:@hemedani/lesan@^0.2.3";

// ── JWT / sessions ──────────────────────────────────────────────────────
// Placeholder — swap for the exact djwt surface used by @lib session helpers.
export { generate, validate } from "https://deno.land/x/djwt@v2.8/mod.ts";

// ── Password hashing ────────────────────────────────────────────────────
export * as bcrypt from "jsr:@da/bcrypt@^1.0.1";

// ── Std ─────────────────────────────────────────────────────────────────
export { ensureDir } from "jsr:@std/fs@0.223/ensure-dir";
