import { type ActFn, ObjectId } from "lesan";
import { blogPost } from "../../../mod.ts";
import { throwError } from "@lib";

/** Publish: status → published, stamp publishedAt if unset. */
export const publishFn: ActFn = async (body) => {
  const { set: { _id }, get } = body.details;

  const existing = await blogPost.findOne({
    filters: { _id: new ObjectId(_id as string) },
    projection: { _id: 1, publishedAt: 1 },
  });
  if (!existing) throwError("blogPost not found");

  const set: Record<string, unknown> = {
    status: "published",
    updatedAt: new Date(),
  };
  if (!existing.publishedAt) set.publishedAt = new Date().toISOString();

  return await blogPost.findOneAndUpdate({
    filter: { _id: new ObjectId(_id as string) },
    update: { $set: set },
    projection: get,
  });
};
