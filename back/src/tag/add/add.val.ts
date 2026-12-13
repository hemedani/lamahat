import { object, optional, string } from "lesan";
import { selectStruct } from "../../../mod.ts";

export const addValidator = () =>
  object({
    set: object({
      name: string(),
      color: optional(string()),
      icon: optional(string()),
      slug: optional(string()),
    }),
    get: selectStruct("tag", 1),
  });
