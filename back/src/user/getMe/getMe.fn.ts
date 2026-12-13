import { type ActFn, ObjectId } from "lesan";
import { coreApp, user } from "../../../mod.ts";
import { type MyContext, throwError } from "@lib";

export const getMeFn: ActFn = async (body) => {
  const ctx = coreApp.contextFns.getContextModel() as MyContext;
  if (!ctx.user?._id) throwError("no active user");
  const { get } = body.details;

  return await user.findOne({
    filters: { _id: new ObjectId(String(ctx.user!._id)) },
    projection: get,
  });
};
