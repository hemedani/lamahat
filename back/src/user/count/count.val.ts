import { enums, object, optional, string } from "lesan";

export const countValidator = () =>
  object({
    set: object({
      search: optional(string()),
      role: optional(enums(["user", "author", "admin"])),
      status: optional(enums(["active", "suspended", "deleted"])),
    }),
  });
