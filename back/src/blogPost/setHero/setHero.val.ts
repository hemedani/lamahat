import { enums, nullable, object, objectIdValidation, optional } from "lesan";
import { selectStruct } from "../../../mod.ts";

/** Admin-only: set/clear the featured post for one locale. */
export const setHeroValidator = () =>
  object({
    set: object({
      locale: enums(["en", "fa", "ar"]),
      blogPostId: optional(nullable(objectIdValidation)),
    }),
    get: selectStruct("blogPost", 2),
  });
