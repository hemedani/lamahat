import type { ActFn } from "lesan";
import { donationLink } from "../../../mod.ts";
import { isDuplicateKeyError, throwError } from "@lib";

export const addFn: ActFn = async (body) => {
  const { set, get } = body.details;

  const dup = await donationLink.findOne({
    filters: { key: set.key },
    projection: { _id: 1 },
  });
  if (dup) throwError("key already exists");

  try {
    const inserted = await donationLink.insertOne({
      doc: {
        key: set.key,
        url: set.url,
        provider: set.provider,
        amountOptions: set.amountOptions,
        title: set.title,
        description: set.description,
        ctaLabel: set.ctaLabel,
        visible: set.visible ?? true,
        active: set.active ?? true,
        order: set.order ?? 0,
      },
      projection: get,
    });
    if (!inserted) throwError("donationLink was not created");
    return inserted;
  } catch (error: unknown) {
    if (isDuplicateKeyError(error)) throwError("key already exists");
    throw error;
  }
};
