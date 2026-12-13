import { object, objectIdValidation } from "lesan";
import { selectStruct } from "../../../mod.ts";

/** Public single-post read. */
export const getValidator = () =>
  object({
    set: object({ _id: objectIdValidation }),
    get: selectStruct("blogPost", 2),
  });
