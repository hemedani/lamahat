import { type ActFn, ObjectId } from "lesan";
import { blogPost, tag } from "../../../mod.ts";
import { throwError } from "@lib";

export const removeFn: ActFn = async (body) => {
  const { set: { _id, hardCascade } } = body.details;
  const id = new ObjectId(_id as string);

  const used = await blogPost.countDocument({
    filter: { "tags._id": id },
  });
  if (used > 0) throwError("tag is in use");

  return await tag.deleteOne({
    filter: { _id: id },
    hardCascade: hardCascade || false,
  });
};
