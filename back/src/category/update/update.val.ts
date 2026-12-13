import { object, objectIdValidation, optional, string } from "lesan";
import { localizedText } from "@model";
import { selectStruct } from "../../../mod.ts";

/** Pure-field update only (relations are handled by `blogPost.updateRelations`). */
export const updateValidator = () =>
  object({
    set: object({
      _id: objectIdValidation,
      name: optional(localizedText),
      description: optional(localizedText),
      slug: optional(string()),
    }),
    get: selectStruct("category", 1),
  });
