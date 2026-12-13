import type { ActFn, Document } from "lesan";
import { category } from "../../../mod.ts";
import { projectionOrPure } from "@lib";

export const getsFn: ActFn = async (body) => {
  const { set: { page, limit, skip, search, sortBy, sortOrder }, get } =
    body.details;

  const pipeline: Document[] = [];
  if (search) pipeline.push({ $match: { $text: { $search: search } } });

  const sortField = sortBy && sortBy !== "relevance" ? sortBy : "_id";
  const dir = sortOrder === "asc" ? 1 : -1;
  pipeline.push({ $sort: { [sortField]: dir } });

  const calculatedSkip = skip ?? (limit || 50) * ((page || 1) - 1);
  pipeline.push({ $skip: calculatedSkip }, { $limit: limit || 50 });

  return await category
    .aggregation({
      pipeline,
      projection: projectionOrPure(get, "category"),
    })
    .toArray();
};
