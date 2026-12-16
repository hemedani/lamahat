import { boolean, object, optional } from "lesan";

export const countValidator = () =>
  object({
    set: object({
      visible: optional(boolean()),
      active: optional(boolean()),
      all: optional(boolean()),
    }),
  });
