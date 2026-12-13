/**
 * Tag — lightweight metadata label for posts.
 *
 * ── One-directional relation rule ──────────────────────────────────────────
 * `blogPost` OWNS the `tags` (multiple) relation. Tag declares NO reverse
 * `posts` relation — ownership direction is blogPost → tag only. TARGET only.
 */
import { coreApp } from "../mod.ts";
import { optional, string } from "lesan";
import { createUpdateAt } from "../utils/createUpdateAt.ts";

export const tag_pure = {
  slug: string(), // unique index
  name: string(),
  color: optional(string()),
  icon: optional(string()),
  ...createUpdateAt,
};

// Intentionally empty — Tag is a relation target, never an owner.
export const tag_relations = {};

export const tags = () =>
  coreApp.odm.newModel("tag", tag_pure, tag_relations, {
    createIndex: {
      indexSpec: { slug: 1 },
      options: { unique: true },
    },
  });
