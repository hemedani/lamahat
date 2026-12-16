import type { ActFn } from "lesan";
import { blogPost } from "../../../mod.ts";
import { projectionOrPure } from "@lib";

export const getHeroFn: ActFn = async (body) => {
  const { set: { locale, fallback }, get } = body.details;
  const projection = projectionOrPure(get, "blogPost");

  const featured = await blogPost.findOne({
    filters: { status: "published", heroLocales: locale },
    projection,
    options: { sort: { publishedAt: -1, _id: -1 } },
  });
  if (featured) return featured;

  if (fallback === false) return null;

  return await blogPost.findOne({
    filters: { status: "published" },
    projection,
    options: { sort: { publishedAt: -1, _id: -1 } },
  });
};
