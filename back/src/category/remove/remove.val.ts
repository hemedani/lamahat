import { boolean, object, objectIdValidation, optional } from "lesan";

export const removeValidator = () =>
  object({
    set: object({
      _id: objectIdValidation,
      hardCascade: optional(boolean()),
    }),
  });
