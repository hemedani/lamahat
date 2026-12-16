import { type ActFn, type Document, ObjectId } from "lesan";
import { blogPost, coreApp } from "../../../mod.ts";
import { isActiveStaff, type MyContext } from "@lib";

export const countFn: ActFn = async (body) => {
  const {
    set: {
      search,
      status,
      categoryId,
      tagIds,
      selected_language,
      heroLocale,
    },
  } = body.details;
  const ctx = coreApp.contextFns.getContextModel() as MyContext;

  const filter: Document = {};
  if (!isActiveStaff(ctx.user)) {
    filter.status = "published";
  } else if (status !== "all") {
    filter.status = status ?? "published";
  }
  if (categoryId) filter["category._id"] = new ObjectId(categoryId as string);
  if (tagIds?.length) {
    filter["tags._id"] = {
      $in: tagIds.map((t: string) => new ObjectId(t as string)),
    };
  }
  if (selected_language) filter.selected_language = selected_language;
  if (heroLocale) filter.heroLocales = heroLocale;
  if (search) filter.$text = { $search: search };

  return await blogPost.countDocument({ filter });
};
