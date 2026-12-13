import { object } from "lesan";
import { selectStruct } from "../../../mod.ts";

/** The authenticated caller's own profile. */
export const getMeValidator = () =>
  object({
    set: object({}),
    get: selectStruct("user", 1),
  });
