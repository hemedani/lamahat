import { type ActFn, type Document, ObjectId } from "lesan";
import { blogPost, coreApp } from "../../../mod.ts";
import { isActiveStaff, type MyContext } from "@lib";

export const getFn: ActFn = async (body) => {
  const { set: { _id }, get } = body.details;
  const ctx = coreApp.contextFns.getContextModel() as MyContext;

  const filter: Document = { _id: new ObjectId(_id as string) };
  if (!isActiveStaff(ctx.user)) filter.status = "published";

  return await blogPost.findOne({
    filters: filter,
    projection: get,
  });
};
