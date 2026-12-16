import type { ActFn } from "lesan";
import { category } from "../../../mod.ts";
import { isDuplicateKeyError, slugify, throwError } from "@lib";

export const addFn: ActFn = async (body) => {
  const { set, get } = body.details;
  const name = set.name ?? {};
  const slug = set.slug ?? slugify(name.en || name.fa || name.ar || "");
  if (!slug) throwError("slug could not be generated from name");

  const dup = await category.findOne({
    filters: { slug },
    projection: { _id: 1 },
  });
  if (dup) throwError("slug already exists");

  try {
    return await category.insertOne({
      doc: { name: set.name, description: set.description, slug },
      projection: get,
    });
  } catch (error: unknown) {
    if (isDuplicateKeyError(error)) throwError("slug already exists");
    throw error;
  }
};
