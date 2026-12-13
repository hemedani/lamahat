import { enums, object, optional, string } from "lesan";
import { selectStruct } from "../../../mod.ts";

/** One-time admin bootstrap. Computed `{ token, user }` response. */
export const createFirstAdminValidator = () =>
  object({
    set: object({
      email: string(),
      password: string(),
      displayName: optional(string()),
    }),
    get: optional(
      object({
        token: optional(enums([0, 1])),
        user: optional(selectStruct("user", 1)),
      }),
    ),
  });
