import { type ActFn, ObjectId } from "lesan";
import { category } from "../../../mod.ts";

export const getFn: ActFn = async (body) => {
  const { set: { _id }, get } = body.details;
  return await category.findOne({
    filters: { _id: new ObjectId(_id as string) },
    projection: get,
  });
};
