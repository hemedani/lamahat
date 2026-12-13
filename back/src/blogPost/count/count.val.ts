import {
  array,
  enums,
  object,
  objectIdValidation,
  optional,
  string,
} from "lesan";

export const countValidator = () =>
  object({
    set: object({
      search: optional(string()),
      status: optional(enums(["draft", "published"])),
      categoryId: optional(objectIdValidation),
      tagIds: optional(array(objectIdValidation)),
      selected_language: optional(enums(["en", "fa", "ar"])),
    }),
  });
