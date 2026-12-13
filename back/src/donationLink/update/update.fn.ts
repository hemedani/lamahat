import { type ActFn, type Document, ObjectId } from "lesan";
import { donationLink } from "../../../mod.ts";
import { throwError } from "@lib";

export const updateFn: ActFn = async (body) => {
  const { set, get } = body.details;

  const update: Document = { $set: { updatedAt: new Date() } };
  for (
    const key of [
      "key",
      "url",
      "provider",
      "amountOptions",
      "title",
      "description",
      "ctaLabel",
      "visible",
      "active",
      "order",
    ] as const
  ) {
    if (set[key] !== undefined) update.$set[key] = set[key];
  }

  const res = await donationLink.findOneAndUpdate({
    filter: { _id: new ObjectId(set._id as string) },
    update,
    projection: get,
  });
  if (!res) throwError("donationLink not found");
  return res;
};
