import { object, objectIdValidation, optional, string } from "lesan";
import { selectStruct } from "../../../mod.ts";

export const updateValidator = () =>
  object({
    set: object({
      _id: objectIdValidation,
      name: optional(string()),
      color: optional(string()),
      icon: optional(string()),
      slug: optional(string()),
    }),
    get: selectStruct("tag", 1),
  });
