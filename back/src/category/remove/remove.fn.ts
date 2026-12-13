import { type ActFn, ObjectId } from "lesan";
import { category } from "../../../mod.ts";

export const removeFn: ActFn = async (body) => {
  const { set: { _id, hardCascade } } = body.details;
  // Deleting a parent is blocked while posts still reference it (safe default).
  return await category.deleteOne({
    filter: { _id: new ObjectId(_id as string) },
    hardCascade: hardCascade || false,
  });
};
