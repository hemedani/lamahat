import { array, boolean, object, objectIdValidation, optional } from "lesan";
import { selectStruct } from "../../../mod.ts";

/** Relation-only update: category (single) and tags (multiple). */
export const updateRelationsValidator = () =>
  object({
    set: object({
      _id: objectIdValidation,
      categoryId: optional(objectIdValidation),
      removeCategory: optional(boolean()),
      tagIds: optional(array(objectIdValidation)),
    }),
    get: selectStruct("blogPost", 2),
  });
