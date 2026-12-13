/**
 * Category — blog post categorisation.
 *
 * ── One-directional relation rule ──────────────────────────────────────────
 * `blogPost` OWNS the `category` relation. Category declares NO reverse `posts`
 * relation — Lesan embeds it automatically. This model is a relation TARGET only.
 */
import { coreApp } from "../mod.ts";
import { optional, string } from "lesan";
import { createUpdateAt } from "../utils/createUpdateAt.ts";
import { localizedText } from "./localized.ts";

export const category_pure = {
  slug: string(), // unique index
  name: localizedText,
  description: optional(localizedText),
  ...createUpdateAt,
};

// Intentionally empty — Category is a relation target, never an owner.
export const category_relations = {};

export const categories = () =>
  coreApp.odm.newModel("category", category_pure, category_relations, {
    createIndex: {
      indexSpec: { slug: 1 },
      options: { unique: true },
    },
  });
