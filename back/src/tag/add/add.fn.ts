import type { ActFn } from "lesan";
import { tag } from "../../../mod.ts";
import { isDuplicateKeyError, slugify, throwError } from "@lib";

export const addFn: ActFn = async (body) => {
  const { set, get } = body.details;
  const slug = set.slug ?? slugify(set.name);
  if (!slug) throwError("slug could not be generated from name");

  const dup = await tag.findOne({ filters: { slug }, projection: { _id: 1 } });
  if (dup) throwError("slug already exists");

  try {
    return await tag.insertOne({
      doc: { name: set.name, color: set.color, icon: set.icon, slug },
      projection: get,
    });
  } catch (error: unknown) {
    if (isDuplicateKeyError(error)) throwError("slug already exists");
    throw error;
  }
};
