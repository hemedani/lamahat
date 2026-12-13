import { type ActFn, ObjectId } from "lesan";
import { donationLink } from "../../../mod.ts";

export const getFn: ActFn = async (body) => {
  const { set: { _id }, get } = body.details;
  return await donationLink.findOne({
    filters: { _id: new ObjectId(_id as string) },
    projection: get,
  });
};
