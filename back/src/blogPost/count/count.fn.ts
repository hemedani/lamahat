import { type ActFn, type Document, ObjectId } from "lesan";
import { blogPost } from "../../../mod.ts";

export const countFn: ActFn = async (body) => {
  const { set: { search, status, categoryId, tagIds, selected_language } } =
    body.details;

  const filter: Document = {};
  filter.status = status ?? "published";
  if (categoryId) filter["category._id"] = new ObjectId(categoryId as string);
  if (tagIds?.length) {
    filter["tags._id"] = {
      $in: tagIds.map((t: string) => new ObjectId(t as string)),
    };
  }
  if (selected_language) filter.selected_language = selected_language;
  if (search) filter.$text = { $search: search };

  const qty = await blogPost.countDocument({ filter });
  return { count: qty };
};
