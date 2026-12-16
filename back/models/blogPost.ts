/**
 * BlogPost — the core content unit of the Lamahat blog.
 *
 * Multilingual article stored as localized sub-objects (`title`/`summary`/`body`
 * each `{ fa, en, ar }`). `slug` is globally unique; `selected_language` records
 * the author's primary language (the fallback when a locale is empty).
 *
 * ── One-directional relation rule ──────────────────────────────────────────
 * This model OWNS both relations. `category` and `tag` are relation TARGETS and
 * declare NO reverse — Lesan auto-creates `category.posts` / `tag.posts` from the
 * `relatedRelations` below.
 */
import { coreApp } from "../mod.ts";
import {
  array,
  defaulted,
  enums,
  optional,
  type RelationDataType,
  type RelationSortOrderType,
  string,
} from "lesan";
import { createUpdateAt } from "../utils/createUpdateAt.ts";
import { localizedText } from "./localized.ts";
import { category_excludes, tag_excludes } from "./excludes.ts";

export const blogPost_pure = {
  slug: string(), // unique index — see blogPosts()
  selected_language: defaulted(enums(["en", "fa", "ar"]), "fa"),
  status: defaulted(enums(["draft", "published"]), "draft"),
  title: localizedText,
  summary: optional(localizedText),
  body: localizedText,
  coverImage: optional(string()), // remote URL / upload path
  publishedAt: optional(string()), // ISO string
  /** Locales where this post is the featured hero; absent/[] = not featured. */
  heroLocales: optional(array(enums(["en", "fa", "ar"]))),
  ...createUpdateAt,
};

export const blogPost_relations = {
  // Single owning relation → Category (embedded in the post document).
  category: {
    schemaName: "category",
    type: "single" as RelationDataType,
    optional: true,
    excludes: category_excludes,
    relatedRelations: {
      posts: {
        type: "multiple" as RelationDataType,
        limit: 50,
        sort: { field: "_id", order: "desc" as RelationSortOrderType },
      },
    },
  },
  // Multiple owning relation → Tag.
  tags: {
    schemaName: "tag",
    type: "multiple" as RelationDataType,
    optional: true,
    excludes: tag_excludes,
    relatedRelations: {
      posts: {
        type: "multiple" as RelationDataType,
        limit: 50,
        sort: { field: "_id", order: "desc" as RelationSortOrderType },
      },
    },
  },
};

export const blogPosts = () =>
  coreApp.odm.newModel("blogPost", blogPost_pure, blogPost_relations, {
    createIndex: {
      indexSpec: { slug: 1 },
      options: { unique: true },
    },
  });
