import type { ActFn, Document } from "lesan";
import { coreApp, donationLink } from "../../../mod.ts";
import {
  isActiveAdmin,
  type MyContext,
  projectionOrPure,
  throwError,
} from "@lib";

export const donationLinkFilter = (
  set: { visible?: boolean; active?: boolean; all?: boolean },
  admin: boolean,
): Document => {
  const match: Document = {};
  if (set.all === true) {
    if (!admin) throwError("You can't do this");
    if (set.visible !== undefined) match.visible = set.visible;
    if (set.active !== undefined) match.active = set.active;
    return match;
  }
  if (admin) {
    match.visible = set.visible ?? true;
    match.active = set.active ?? true;
  } else {
    // Anonymous/staff authors only ever see publicly listed links.
    match.visible = true;
    match.active = true;
  }
  return match;
};

export const getsFn: ActFn = async (body) => {
  const { set: { page, limit, skip, visible, active, all }, get } =
    body.details;
  const ctx = coreApp.contextFns.getContextModel() as MyContext;
  const match = donationLinkFilter(
    { visible, active, all },
    isActiveAdmin(ctx.user),
  );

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
