import { type ActFn, ObjectId } from "lesan";
import { donationLink } from "../../../mod.ts";

export const removeFn: ActFn = async (body) => {
  const { set: { _id, hardCascade } } = body.details;
  return await donationLink.deleteOne({
    filter: { _id: new ObjectId(_id as string) },
    hardCascade: hardCascade || false,
  });
};
