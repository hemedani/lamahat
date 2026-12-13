import { object, optional, string } from "lesan";

export const countValidator = () =>
  object({
    set: object({ search: optional(string()) }),
  });
