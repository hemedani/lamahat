import type { ActFn, Document } from "lesan";
import { donationLink } from "../../../mod.ts";

export const countFn: ActFn = async (body) => {
  const { set: { visible, active } } = body.details;
  const filter: Document = {};
  if (visible !== undefined) filter.visible = visible;
  if (active !== undefined) filter.active = active;
  const qty = await donationLink.countDocument({ filter });
  return { count: qty };
};
