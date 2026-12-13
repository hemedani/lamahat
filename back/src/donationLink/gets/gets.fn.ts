import type { ActFn, Document } from "lesan";
import { donationLink } from "../../../mod.ts";
import { projectionOrPure } from "@lib";

export const getsFn: ActFn = async (body) => {
  const { set: { page, limit, skip, visible, active }, get } = body.details;

  const match: Document = {};
  match.visible = visible ?? true;
  match.active = active ?? true;

  const calculatedSkip = skip ?? (limit || 50) * ((page || 1) - 1);

  return await donationLink
    .aggregation({
      pipeline: [
        { $match: match },
        { $sort: { order: 1, _id: 1 } },
        { $skip: calculatedSkip },
        { $limit: limit || 50 },
      ],
      projection: projectionOrPure(get, "donationLink"),
    })
    .toArray();
};
