import { type ActFn, type Document, ObjectId } from "lesan";
import { blogPost } from "../../../mod.ts";
import { throwError } from "@lib";

export const updateFn: ActFn = async (body) => {
  const { set, get } = body.details;

  const update: Document = { $set: { updatedAt: new Date() } };
  for (
    const key of [
      "slug",
      "selected_language",
      "status",
      "title",
      "summary",
      "body",
      "coverImage",
      "publishedAt",
    ] as const
  ) {
    if (set[key] !== undefined) update.$set[key] = set[key];
  }

  const res = await blogPost.findOneAndUpdate({
    filter: { _id: new ObjectId(set._id as string) },
    update,
    projection: get,
  });
  if (!res) throwError("blogPost not found");
  return res;
};
