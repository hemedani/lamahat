import { object, string } from "lesan";
import { selectStruct } from "../../../mod.ts";

/** SEO-friendly public read by unique slug. */
export const getBySlugValidator = () =>
  object({
    set: object({ slug: string() }),
    get: selectStruct("blogPost", 2),
  });
