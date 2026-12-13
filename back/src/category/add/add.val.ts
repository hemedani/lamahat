import { object, optional, string } from "lesan";
import { localizedText } from "@model";
import { selectStruct } from "../../../mod.ts";

export const addValidator = () =>
  object({
    set: object({
      name: localizedText,
      description: optional(localizedText),
      slug: optional(string()),
    }),
    get: selectStruct("category", 1),
  });
