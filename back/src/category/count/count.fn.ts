import type { ActFn, Document } from "lesan";
import { category } from "../../../mod.ts";

export const countFn: ActFn = async (body) => {
  const { set: { search } } = body.details;
  const filter: Document = search ? { $text: { $search: search } } : {};
  const qty = await category.countDocument({ filter });
  return { count: qty };
};
