/**
 * deps.ts — Centralised, pinned dependency surface for the Lamahat backend.
 *
 * The framework itself is imported by specifier ("lesan", "djwt", "@da/bcrypt")
 * throughout the codebase (see deno.json `imports`); this module documents and
 * re-exports the core entry points so the pinned versions live in one place.
 */

// ── Lesan framework (MongoDB ODM/ORM + act pipeline) ────────────────────
export { lesan, MongoClient, ObjectId } from "lesan";
export type {
  ActFn,
  Document,
  LesanContenxt,
  RelationDataType,
  RelationSortOrderType,
} from "lesan";

// ── JWT / sessions ──────────────────────────────────────────────────────
export * as jwt from "djwt";
