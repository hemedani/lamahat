import { type ActFn, ObjectId } from "lesan";
import { blogPost } from "../../../mod.ts";
import { throwError } from "@lib";

/** Unpublish: status → draft (keeps publishedAt for a later republish). */
export const unpublishFn: ActFn = async (body) => {
  const { set: { _id }, get } = body.details;

  const res = await blogPost.findOneAndUpdate({
    filter: { _id: new ObjectId(_id as string) },
    update: { $set: { status: "draft", updatedAt: new Date() } },
    projection: get,
  });
  if (!res) throwError("blogPost not found");
  return res;
};
