import { type ActFn, ObjectId } from "lesan";
import { blogPost } from "../../../mod.ts";
import { slugify, throwError } from "@lib";

export const addFn: ActFn = async (body) => {
  const { set, get } = body.details;

  const lang = set.selected_language ?? "fa";
  const title = set.title as Record<string, string | undefined>;
  const primary = title[lang] || title.en || title.fa || title.ar || "";
  const slug = set.slug ?? slugify(primary);
  if (!slug) throwError("slug could not be generated from title");

  const relations: Record<string, unknown> = {};
  if (set.categoryId) {
    relations.category = {
      _ids: new ObjectId(set.categoryId as string),
      relatedRelations: { posts: true },
    };
  }
  if (set.tagIds?.length) {
    relations.tags = {
      _ids: set.tagIds.map((t: string) => new ObjectId(t as string)),
      relatedRelations: { posts: true },
    };
  }

  return await blogPost.insertOne({
    doc: {
      slug,
      selected_language: lang,
      status: set.status ?? "draft",
      title: set.title,
      summary: set.summary,
      body: set.body,
      coverImage: set.coverImage,
      publishedAt: set.publishedAt,
    },
    relations: relations as never,
    projection: get,
  });
};
