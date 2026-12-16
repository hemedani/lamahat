import { object, objectIdValidation, optional, string } from "lesan";
import { selectStruct } from "../../../mod.ts";

export const setPasswordValidator = () =>
  object({
    set: object({
      _id: objectIdValidation,
      password: string(),
    }),
    get: optional(selectStruct("user", 1)),
  });
