import { type ActFn, type Document, ObjectId } from "lesan";
import { category } from "../../../mod.ts";
import { isDuplicateKeyError, throwError } from "@lib";

export const updateFn: ActFn = async (body) => {
  const { set: { _id, name, description, slug }, get } = body.details;
  const id = new ObjectId(_id as string);

  if (slug !== undefined) {
    const dup = await category.findOne({
      filters: { slug, _id: { $ne: id } },
      projection: { _id: 1 },
    });
    if (dup) throwError("slug already exists");
  }

  const update: Document = { $set: { updatedAt: new Date() } };
  if (name !== undefined) update.$set.name = name;
  if (description !== undefined) update.$set.description = description;
  if (slug !== undefined) update.$set.slug = slug;

  let res: Document | null;
  try {
    res = await category.findOneAndUpdate({
      filter: { _id: id },
      update,
      projection: get,
    });
  } catch (error: unknown) {
    if (isDuplicateKeyError(error)) throwError("slug already exists");
    throw error;
  }
  if (!res) throwError("category not found");
  return res;
};
