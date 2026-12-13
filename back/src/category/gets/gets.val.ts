import { enums, object, optional, string } from "lesan";
import { selectStruct } from "../../../mod.ts";
import { pagination } from "@lib";

export const getsValidator = () =>
  object({
    set: object({
      ...pagination,
      search: optional(string()),
      sortBy: optional(enums(["createdAt", "updatedAt", "name", "_id"])),
      sortOrder: optional(enums(["asc", "desc"])),
    }),
    get: selectStruct("category", 2),
  });
