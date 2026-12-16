import { type ActFn, type Document, ObjectId } from "lesan";
import { blogPost, coreApp } from "../../../mod.ts";
import { isActiveStaff, type MyContext, projectionOrPure } from "@lib";

export const getsFn: ActFn = async (body) => {
  const {
    set: {
      page,
      limit,
      skip,
      search,
      status,
      categoryId,
      tagIds,
      selected_language,
      heroLocale,
      sortBy,
      sortOrder,
    },
    get,
  } = body.details;
  const ctx = coreApp.contextFns.getContextModel() as MyContext;

  const match: Document = {};
  if (!isActiveStaff(ctx.user)) {
    // Anonymous/reader: always published, whatever status was requested.
    match.status = "published";
  } else if (status !== "all") {
    match.status = status ?? "published";
  }
  if (categoryId) match["category._id"] = new ObjectId(categoryId as string);
  if (tagIds?.length) {
    match["tags._id"] = {
      $in: tagIds.map((t: string) => new ObjectId(t as string)),
    };
  }
  if (selected_language) match.selected_language = selected_language;
  if (heroLocale) match.heroLocales = heroLocale;
  if (search) match.$text = { $search: search };

  const pipeline: Document[] = [{ $match: match }];

  if (search && (!sortBy || sortBy === "relevance")) {
    pipeline.push({ $addFields: { textScore: { $meta: "textScore" } } });
  }

  const sortField = sortBy === "relevance"
    ? "textScore"
    : (sortBy || "publishedAt");
  const dir = sortOrder === "asc" ? 1 : -1;
  pipeline.push({ $sort: { [sortField]: dir, _id: -1 } });

  const calculatedSkip = skip ?? (limit || 50) * ((page || 1) - 1);
  pipeline.push({ $skip: calculatedSkip }, { $limit: limit || 50 });

  return await blogPost
    .aggregation({ pipeline, projection: projectionOrPure(get, "blogPost") })
    .toArray();
};
