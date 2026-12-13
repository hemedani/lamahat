import { type ActFn, type Document, ObjectId } from "lesan";
import { category } from "../../../mod.ts";
import { throwError } from "@lib";

export const updateFn: ActFn = async (body) => {
  const { set: { _id, name, description, slug }, get } = body.details;

  const update: Document = { $set: { updatedAt: new Date() } };
  if (name !== undefined) update.$set.name = name;
  if (description !== undefined) update.$set.description = description;
  if (slug !== undefined) update.$set.slug = slug;

  const res = await category.findOneAndUpdate({
    filter: { _id: new ObjectId(_id as string) },
    update,
    projection: get,
  });
  if (!res) throwError("category not found");
  return res;
};
