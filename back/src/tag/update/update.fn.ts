import { type ActFn, type Document, ObjectId } from "lesan";
import { tag } from "../../../mod.ts";
import { throwError } from "@lib";

export const updateFn: ActFn = async (body) => {
  const { set: { _id, name, color, icon, slug }, get } = body.details;

  const update: Document = { $set: { updatedAt: new Date() } };
  if (name !== undefined) update.$set.name = name;
  if (color !== undefined) update.$set.color = color;
  if (icon !== undefined) update.$set.icon = icon;
  if (slug !== undefined) update.$set.slug = slug;

  const res = await tag.findOneAndUpdate({
    filter: { _id: new ObjectId(_id as string) },
    update,
    projection: get,
  });
  if (!res) throwError("tag not found");
  return res;
};
