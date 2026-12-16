import { object, objectIdValidation, optional } from "lesan";
import { selectStruct } from "../../../mod.ts";

export const removeValidator = () =>
  object({
    set: object({ _id: objectIdValidation }),
    get: optional(selectStruct("user", 1)),
  });
