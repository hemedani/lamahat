import { object, optional, string } from "lesan";
import { selectStruct } from "../../../mod.ts";

export const changePasswordValidator = () =>
  object({
    set: object({
      currentPassword: string(),
      newPassword: string(),
    }),
    get: optional(selectStruct("user", 1)),
  });
