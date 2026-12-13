import {
  array,
  enums,
  object,
  objectIdValidation,
  optional,
  string,
} from "lesan";
import { localizedText } from "@model";
import { selectStruct } from "../../../mod.ts";

export const addValidator = () =>
  object({
    set: object({
      slug: optional(string()),
      selected_language: optional(enums(["en", "fa", "ar"])),
      status: optional(enums(["draft", "published"])),
      title: localizedText,
      summary: optional(localizedText),
      body: localizedText,
      coverImage: optional(string()),
      publishedAt: optional(string()),
      categoryId: optional(objectIdValidation),
      tagIds: optional(array(objectIdValidation)),
    }),
    get: selectStruct("blogPost", 2),
  });
