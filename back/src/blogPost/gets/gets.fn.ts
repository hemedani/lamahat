import { type ActFn, type Document, ObjectId } from "lesan";
import { blogPost } from "../../../mod.ts";
import { projectionOrPure } from "@lib";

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
      sortBy,
      sortOrder,
    },
    get,
  } = body.details;

  const match: Document = {};
  match.status = status ?? "published"; // public list shows published only unless filtered
  if (categoryId) match["category._id"] = new ObjectId(categoryId as string);
  if (tagIds?.length) {
    match["tags._id"] = {
      $in: tagIds.map((t: string) => new ObjectId(t as string)),
    };
  }
  if (selected_language) match.selected_language = selected_language;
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
