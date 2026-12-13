import type { ActFn, Document } from "lesan";
import { tag } from "../../../mod.ts";

export const countFn: ActFn = async (body) => {
  const { set: { search } } = body.details;
  const filter: Document = search ? { $text: { $search: search } } : {};
  const qty = await tag.countDocument({ filter });
  return { count: qty };
};
