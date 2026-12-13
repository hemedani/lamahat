import { enums, object, optional, string } from "lesan";
import { selectStruct } from "../../../mod.ts";

/** Public registration. Creates a `user`-role account and signs it in. */
export const registerValidator = () =>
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
