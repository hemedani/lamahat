import { enums, object, objectIdValidation, optional, string } from "lesan";
import { selectStruct } from "../../../mod.ts";

export const updateValidator = () =>
  object({
    set: object({
      _id: objectIdValidation,
      displayName: optional(string()),
      role: optional(enums(["user", "author", "admin"])),
      status: optional(enums(["active", "suspended", "deleted"])),
    }),
    get: optional(selectStruct("user", 1)),
  });
