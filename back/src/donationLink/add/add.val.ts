import { array, boolean, number, object, optional, string } from "lesan";
import { localizedText } from "@model";
import { selectStruct } from "../../../mod.ts";

export const addValidator = () =>
  object({
    set: object({
      key: string(),
      url: string(),
      provider: optional(string()),
      amountOptions: optional(array(number())),
      title: localizedText,
      description: localizedText,
      ctaLabel: optional(localizedText),
      visible: optional(boolean()),
      active: optional(boolean()),
      order: optional(number()),
    }),
    get: selectStruct("donationLink", 1),
  });
