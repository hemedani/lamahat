import type { ActFn } from "lesan";
import { tag } from "../../../mod.ts";
import { slugify, throwError } from "@lib";

export const addFn: ActFn = async (body) => {
  const { set, get } = body.details;
  const slug = set.slug ?? slugify(set.name);
  if (!slug) throwError("slug could not be generated from name");

  return await tag.insertOne({
    doc: { name: set.name, color: set.color, icon: set.icon, slug },
    projection: get,
  });
};
