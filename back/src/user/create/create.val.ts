import { enums, object, optional, string } from "lesan";
import { selectStruct } from "../../../mod.ts";

export const createValidator = () =>
  object({
    set: object({
      email: string(),
      password: string(),
      displayName: optional(string()),
      role: optional(enums(["user", "author", "admin"])),
    }),
    get: optional(selectStruct("user", 1)),
  });
