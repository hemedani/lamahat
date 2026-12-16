import { type ActFn, type Document, ObjectId } from "lesan";
import { blogPost } from "../../../mod.ts";
import { isDuplicateKeyError, throwError } from "@lib";

export const updateFn: ActFn = async (body) => {
  const { set, get } = body.details;
  const id = new ObjectId(set._id as string);

  const existing = await blogPost.findOne({
    filters: { _id: id },
    projection: { _id: 1, selected_language: 1, title: 1, body: 1 },
  });
  if (!existing) throwError("post not found");

  if (set.slug !== undefined) {
    const dup = await blogPost.findOne({
      filters: { slug: set.slug, _id: { $ne: id } },
      projection: { _id: 1 },
    });
    if (dup) throwError("slug already exists");
  }

  if (
    set.selected_language !== undefined ||
    set.title !== undefined ||
    set.body !== undefined
  ) {
    const lang = (set.selected_language ?? existing.selected_language ??
      "fa") as "en" | "fa" | "ar";
    const title = (set.title ?? existing.title ?? {}) as Record<
      string,
      string | undefined
    >;
    const bodyText = (set.body ?? existing.body ?? {}) as Record<
      string,
      string | undefined
    >;
    if (!(title[lang] ?? "").trim()) {
      throwError("selected language title is required");
    }
    if (!(bodyText[lang] ?? "").trim()) {
      throwError("selected language body is required");
    }
  }

  const update: Document = { $set: { updatedAt: new Date() } };
  for (
    const key of [
      "slug",
      "selected_language",
      "status",
      "title",
      "summary",
      "body",
      "coverImage",
      "publishedAt",
    ] as const
  ) {
    if (set[key] !== undefined) update.$set[key] = set[key];
  }

  let res: Document | null;
  try {
    res = await blogPost.findOneAndUpdate({
      filter: { _id: id },
      update,
      projection: get,
    });
  } catch (error: unknown) {
    if (isDuplicateKeyError(error)) throwError("slug already exists");
    throw error;
  }
  if (!res) throwError("post not found");
  return res;
};
