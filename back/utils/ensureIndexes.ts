import type { Db } from "lesan";

/**
 * Compound / text indexes that Lesan's single `newModel({ createIndex })`
 * option cannot express. Collection names are the model names verbatim.
 * `createIndex` is idempotent, so this runs safely on every boot.
 */

export const ensureIndexes = async (db: Db): Promise<void> => {
  // Full-text search over localized post fields (one text index per collection).
  await db.collection("blogPost").createIndex({
    "title.fa": "text",
    "title.en": "text",
    "title.ar": "text",
    "summary.fa": "text",
    "summary.en": "text",
    "summary.ar": "text",
  });

  // The public blog list: published posts, newest first.
  await db.collection("blogPost").createIndex({
    status: 1,
    publishedAt: -1,
  });

  // Relation filters on the embedded (single) category.
  await db.collection("blogPost").createIndex({ "category._id": 1 });

  // Per-locale hero lookup: published posts featuring a locale, newest first.
  await db.collection("blogPost").createIndex({
    heroLocales: 1,
    status: 1,
    publishedAt: -1,
  });

  // Category / tag localized name search.
  await db.collection("category").createIndex({
    "name.fa": "text",
    "name.en": "text",
    "name.ar": "text",
  });
  await db.collection("tag").createIndex({ name: "text" });

  // The /support page: visible+active links ordered ascending.
  await db.collection("donationLink").createIndex({
    visible: 1,
    active: 1,
    order: 1,
  });
};
