import type { ActFn } from "lesan";
import { blogPost } from "../../../mod.ts";

export const getBySlugFn: ActFn = async (body) => {
  const { set: { slug }, get } = body.details;
  // Public read: never expose drafts through the by-slug endpoint.
  return await blogPost.findOne({
    filters: { slug, status: "published" },
    projection: get,
  });
};
