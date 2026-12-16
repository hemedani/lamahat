import { type ActFn, type Document, ObjectId } from "lesan";
import { donationLink } from "../../../mod.ts";
import { isDuplicateKeyError, throwError } from "@lib";

export const updateFn: ActFn = async (body) => {
  const { set, get } = body.details;
  const id = new ObjectId(set._id as string);

  if (set.key !== undefined) {
    const dup = await donationLink.findOne({
      filters: { key: set.key, _id: { $ne: id } },
      projection: { _id: 1 },
    });
    if (dup) throwError("key already exists");
  }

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

  let res: Document | null;
  try {
    res = await donationLink.findOneAndUpdate({
      filter: { _id: id },
      update,
      projection: get,
    });
  } catch (error: unknown) {
    if (isDuplicateKeyError(error)) throwError("key already exists");
    throw error;
  }
  if (!res) throwError("donationLink not found");
  return res;
};
