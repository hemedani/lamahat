import { type ActFn, ObjectId } from "lesan";
import { blogPost, category } from "../../../mod.ts";
import { throwError } from "@lib";

export const removeFn: ActFn = async (body) => {
  const { set: { _id, hardCascade } } = body.details;
  const id = new ObjectId(_id as string);

  const used = await blogPost.countDocument({
    filter: { "category._id": id },
  });
  if (used > 0) throwError("category is in use");

  // Deleting a parent is blocked while posts still reference it (safe default).
  return await category.deleteOne({
    filter: { _id: id },
    hardCascade: hardCascade || false,
  });
};
