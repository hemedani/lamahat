import { boolean, object, optional } from "lesan";
import { selectStruct } from "../../../mod.ts";
import { pagination } from "@lib";

/** Public list for the /support page — visible + active by default. */
export const getsValidator = () =>
  object({
    set: object({
      ...pagination,
      visible: optional(boolean()),
      active: optional(boolean()),
      all: optional(boolean()),
    }),
    get: selectStruct("donationLink", 1),
  });
