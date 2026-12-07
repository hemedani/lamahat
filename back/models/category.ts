/**
 * Category — Blog post categorisation.
 *
 * Pure fields: slug (unique), name*, description*
 * Relations: NONE.
 *
 * ── One-directional relation rule ──────────────────────────────────────────
 * `BlogPost` owns the `category` relation. Category deliberately declares NO
 * reverse `posts` relation — relations live only on the owning model.
 */
import type { Lesan } from "../deps.ts";
import { object, optional, string, type RelationDataType } from "../deps.ts";
import { createUpdateAt } from "../utils/mod.ts";
import { coreApp } from "../mod.ts";

const localizedText = () =>
  object({
    en: optional(string()),
    fa: optional(string()),
    ar: optional(string()),
  });

export const category_pure = {
  slug: string(), // unique index
  name: localizedText(),
  description: localizedText(),
  ...createUpdateAt,
};

// Intentionally empty — Category is a relation TARGET, never an owner.
export const category_relations = {} as Record<
  string,
  { schemaName: string; type: RelationDataType; optional?: boolean }
>;

export const newCategory = () =>
  (coreApp as Lesan).odm.newModel("category", category_pure, category_relations, {
    createIndex: {
      indexSpec: { slug: 1 },
      unique: true,
    },
  });
