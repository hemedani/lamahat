import { object, objectIdValidation } from "lesan";
import { selectStruct } from "../../../mod.ts";

export const getValidator = () =>
  object({
    set: object({ _id: objectIdValidation }),
    get: selectStruct("donationLink", 1),
  });
