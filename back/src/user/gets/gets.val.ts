import { enums, object, optional, string } from "lesan";
import { selectStruct } from "../../../mod.ts";
import { pagination } from "@lib";

export const getsValidator = () =>
  object({
    set: object({
      ...pagination,
      search: optional(string()),
      role: optional(enums(["user", "author", "admin"])),
      status: optional(enums(["active", "suspended", "deleted"])),
    }),
    get: selectStruct("user", 1),
  });
