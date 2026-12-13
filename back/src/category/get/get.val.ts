import { object, objectIdValidation } from "lesan";
import { selectStruct } from "../../../mod.ts";

/** Public single-category read (blog browsing). */
export const getValidator = () =>
  object({
    set: object({ _id: objectIdValidation }),
    get: selectStruct("category", 2),
  });
