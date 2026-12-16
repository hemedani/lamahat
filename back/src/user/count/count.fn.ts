import type { ActFn } from "lesan";
import { user } from "../../../mod.ts";
import { buildUserFilter } from "@lib";

export const countFn: ActFn = async (body) => {
  const { set: { search, role, status } } = body.details;
  const filter = buildUserFilter({ search, role, status });
  return await user.countDocument({ filter });
};
