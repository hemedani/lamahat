import { type ActFn, type Document } from "lesan";
import { blogPost, coreApp } from "../../../mod.ts";
import { isActiveStaff, type MyContext } from "@lib";

export const getBySlugFn: ActFn = async (body) => {
  const { set: { slug }, get } = body.details;
  const ctx = coreApp.contextFns.getContextModel() as MyContext;

  // Anonymous callers never learn whether an unpublished slug exists.
  const filter: Document = { slug };
  if (!isActiveStaff(ctx.user)) filter.status = "published";

  return await blogPost.findOne({
    filters: filter,
    projection: get,
  });
};
