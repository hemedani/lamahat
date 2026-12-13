import { object, objectIdValidation } from "lesan";
import { selectStruct } from "../../../mod.ts";

export const publishValidator = () =>
  object({
    set: object({ _id: objectIdValidation }),
    get: selectStruct("blogPost", 1),
  });
