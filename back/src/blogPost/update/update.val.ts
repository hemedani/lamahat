import { enums, object, objectIdValidation, optional, string } from "lesan";
import { localizedText } from "@model";
import { selectStruct } from "../../../mod.ts";

/** Pure-field update only. Relations go through `updateRelations`. */
export const updateValidator = () =>
  object({
    set: object({
      _id: objectIdValidation,
      slug: optional(string()),
      selected_language: optional(enums(["en", "fa", "ar"])),
      status: optional(enums(["draft", "published"])),
      title: optional(localizedText),
      summary: optional(localizedText),
      body: optional(localizedText),
      coverImage: optional(string()),
      publishedAt: optional(string()),
    }),
    get: selectStruct("blogPost", 2),
  });
