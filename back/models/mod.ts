/**
 * models/mod.ts — Model registry for Lamahat.
 *
 * Aggregates the base Lesan models and exposes `registerModels(coreApp)` plus the
 * `selectStruct` projection helper used by act validators.
 */
import type { Lesan } from "../deps.ts";
import { blogPost_pure, blogPost_relations, newBlogPost } from "./blogPost.ts";
import { category_pure, category_relations, newCategory } from "./category.ts";
import { tag_pure, tag_relations, newTag } from "./tag.ts";
import { donationLink_pure, donationLink_relations, newDonationLink } from "./donationLink.ts";

export { blogPost_pure, blogPost_relations } from "./blogPost.ts";
export { category_pure, category_relations } from "./category.ts";
export { tag_pure, tag_relations } from "./tag.ts";
export { donationLink_pure, donationLink_relations } from "./donationLink.ts";

const registry = {
  blogPost: { pure: blogPost_pure, relations: blogPost_relations },
  category: { pure: category_pure, relations: category_relations },
  tag: { pure: tag_pure, relations: tag_relations },
  donationLink: { pure: donationLink_pure, relations: donationLink_relations },
} as const;

export type SchemaName = keyof typeof registry;

/**
 * selectStruct — build a projection "select" structure for an act validator.
 *
 * `level` controls how deep relation selection is allowed (0 = pure fields only,
 * 1 = one level of relations, …). Scaffold implementation returns a permissive
 * field map; replace with the project's real selector builder.
 */
export function selectStruct(
  schema: SchemaName,
  level = 1,
): Record<string, unknown> {
  const pure = registry[schema].pure as Record<string, unknown>;
  const fields: Record<string, boolean> = {};
  for (const key of Object.keys(pure)) fields[key] = true;
  if (level > 0) {
    const relations = registry[schema].relations as Record<string, unknown>;
    for (const key of Object.keys(relations)) fields[key] = true;
  }
  return { type: "object", properties: fields };
}

/** Instantiate and register all models on the given core app. */
export function registerModels(_coreApp: Lesan): void {
  newBlogPost();
  newCategory();
  newTag();
  newDonationLink();
}
