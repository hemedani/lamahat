import { boolean, enums, object, optional } from "lesan";
import { selectStruct } from "../../../mod.ts";

/** Public home hero read for one locale. */
export const getHeroValidator = () =>
  object({
    set: object({
      locale: enums(["en", "fa", "ar"]),
      fallback: optional(boolean()),
    }),
    get: selectStruct("blogPost", 2),
  });
