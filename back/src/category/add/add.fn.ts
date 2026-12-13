import type { ActFn } from "lesan";
import { category } from "../../../mod.ts";
import { slugify, throwError } from "@lib";

export const addFn: ActFn = async (body) => {
  const { set, get } = body.details;
  const name = set.name ?? {};
  const slug = set.slug ?? slugify(name.en || name.fa || name.ar || "");
  if (!slug) throwError("slug could not be generated from name");

  return await category.insertOne({
    doc: { name: set.name, description: set.description, slug },
    projection: get,
  });
};
