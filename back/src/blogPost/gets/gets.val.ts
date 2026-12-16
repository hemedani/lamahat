import {
  array,
  enums,
  object,
  objectIdValidation,
  optional,
  string,
} from "lesan";
import { selectStruct } from "../../../mod.ts";
import { pagination } from "@lib";

export const getsValidator = () =>
  object({
    set: object({
      ...pagination,
      search: optional(string()),
      status: optional(enums(["draft", "published", "all"])),
      categoryId: optional(objectIdValidation),
      tagIds: optional(array(objectIdValidation)),
      selected_language: optional(enums(["en", "fa", "ar"])),
      heroLocale: optional(enums(["en", "fa", "ar"])),
      sortBy: optional(
        enums(["createdAt", "updatedAt", "publishedAt", "relevance"]),
      ),
      sortOrder: optional(enums(["asc", "desc"])),
    }),
    get: selectStruct("blogPost", 2),
  });
