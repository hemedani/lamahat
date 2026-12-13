import {
  array,
  boolean,
  number,
  object,
  objectIdValidation,
  optional,
  string,
} from "lesan";
import { localizedText } from "@model";
import { selectStruct } from "../../../mod.ts";

export const updateValidator = () =>
  object({
    set: object({
      _id: objectIdValidation,
      key: optional(string()),
      url: optional(string()),
      provider: optional(string()),
      amountOptions: optional(array(number())),
      title: optional(localizedText),
      description: optional(localizedText),
      ctaLabel: optional(localizedText),
      visible: optional(boolean()),
      active: optional(boolean()),
      order: optional(number()),
    }),
    get: selectStruct("donationLink", 1),
  });
