import type { ActFn, Document } from "lesan";
import { category } from "../../../mod.ts";

export const countFn: ActFn = async (body) => {
  const { set: { search } } = body.details;
  const filter: Document = search ? { $text: { $search: search } } : {};
  return await category.countDocument({ filter });
};
