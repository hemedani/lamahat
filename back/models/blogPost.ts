/**
 * BlogPost — Core content unit of the Lamahat blog.
 *
 * Multilingual article. `slug` is globally unique; `selected_language` records the
 * author's primary writing language. Title/summary/body carry per-locale variants.
 *
 * Pure fields: slug, selected_language, status, title*, summary*, body*, publishedAt
 * Relations (OWNING side — one-directional): category (single), tags (multiple)
 *
 * ── One-directional relation rule ──────────────────────────────────────────
 * Relations are declared ONLY here, on the owning model, via `relatedRelations`.
 * `category` and `tag` must NOT declare a reverse `posts` relation.
 */
import type { Lesan } from "../deps.ts";
import { array, object, optional, string, type RelationDataType } from "../deps.ts";
import { createUpdateAt } from "../utils/mod.ts";
import { coreApp } from "../mod.ts";

/** Per-locale text variant container. */
const localizedText = () =>
  object({
    en: optional(string()),
    fa: optional(string()),
    ar: optional(string()),
  });

export const blogPost_pure = {
  slug: string(), // unique index — see newBlogPost()
  selected_language: string(), // 'en' | 'fa' | 'ar' — primary language of the post
  status: optional(string()), // 'draft' | 'published'
  title: localizedText(),
  summary: localizedText(),
  body: localizedText(),
  coverImage: optional(string()),
  publishedAt: optional(string()),
  ...createUpdateAt,
};

export const blogPost_relations = {
  // Single owning relation → Category. No reverse on Category.
  category: {
    schemaName: "category",
    type: "single" as RelationDataType,
    optional: true,
  },
  // Multiple owning relation → Tag. No reverse on Tag.
  tags: {
    schemaName: "tag",
    type: "multiple" as RelationDataType,
    optional: true,
  },
};

export const newBlogPost = () =>
  (coreApp as Lesan).odm.newModel("blogPost", blogPost_pure, blogPost_relations, {
    createIndex: {
      indexSpec: {
        slug: 1,
      },
      unique: true,
    },
  });
