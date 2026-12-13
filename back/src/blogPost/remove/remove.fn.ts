import { type ActFn, ObjectId } from "lesan";
import { blogPost } from "../../../mod.ts";

export const removeFn: ActFn = async (body) => {
  const { set: { _id, hardCascade } } = body.details;
  // blogPost owns category/tags relations; deleting it auto-cleans those reverse arrays.
  return await blogPost.deleteOne({
    filter: { _id: new ObjectId(_id as string) },
    hardCascade: hardCascade || false,
  });
};
