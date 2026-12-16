import type { ActFn } from "lesan";
import { user } from "../../../mod.ts";
import { buildUserFilter, projectionOrPure, stripUserSecretsList } from "@lib";

export const getsFn: ActFn = async (body) => {
  const { set: { page, limit, skip, search, role, status }, get } =
    body.details;
  const filter = buildUserFilter({ search, role, status });
  const calculatedSkip = skip ?? (limit || 50) * ((page || 1) - 1);

  const rows = await user.find({
    filters: filter,
    projection: projectionOrPure(get, "user"),
    options: {
      sort: { createdAt: -1, _id: -1 },
      skip: calculatedSkip,
      limit: limit || 50,
    },
  }).toArray();

  return stripUserSecretsList(rows);
};
