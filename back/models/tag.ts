/**
 * Tag — Lightweight metadata label for posts.
 *
 * Pure fields: slug (unique), name, color, icon
 * Relations: NONE.
 *
 * ── One-directional relation rule ──────────────────────────────────────────
 * `BlogPost` owns the `tags` (multiple) relation. Tag declares NO reverse
 * `posts` relation — the ownership direction is BlogPost → Tag only.
 */
import type { Lesan } from "../deps.ts";
import { optional, string, type RelationDataType } from "../deps.ts";
import { createUpdateAt } from "../utils/mod.ts";
import { coreApp } from "../mod.ts";

export const tag_pure = {
  slug: string(), // unique index
  name: string(),
  color: optional(string()),
  icon: optional(string()),
  ...createUpdateAt,
};

// Intentionally empty — Tag is a relation TARGET, never an owner.
export const tag_relations = {} as Record<
  string,
  { schemaName: string; type: RelationDataType; optional?: boolean }
>;

export const newTag = () =>
  (coreApp as Lesan).odm.newModel("tag", tag_pure, tag_relations, {
    createIndex: {
      indexSpec: { slug: 1 },
      unique: true,
    },
  });
