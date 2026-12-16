import { type ActFn, type Document, ObjectId } from "lesan";
import { tag } from "../../../mod.ts";
import { isDuplicateKeyError, throwError } from "@lib";

export const updateFn: ActFn = async (body) => {
  const { set: { _id, name, color, icon, slug }, get } = body.details;
  const id = new ObjectId(_id as string);

  if (slug !== undefined) {
    const dup = await tag.findOne({
      filters: { slug, _id: { $ne: id } },
      projection: { _id: 1 },
    });
    if (dup) throwError("slug already exists");
  }

  const update: Document = { $set: { updatedAt: new Date() } };
  if (name !== undefined) update.$set.name = name;
  if (color !== undefined) update.$set.color = color;
  if (icon !== undefined) update.$set.icon = icon;
  if (slug !== undefined) update.$set.slug = slug;

  let res: Document | null;
  try {
    res = await tag.findOneAndUpdate({
      filter: { _id: id },
      update,
      projection: get,
    });
  } catch (error: unknown) {
    if (isDuplicateKeyError(error)) throwError("slug already exists");
    throw error;
  }
  if (!res) throwError("tag not found");
  return res;
};
