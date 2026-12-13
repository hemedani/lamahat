import { date, defaulted, optional } from "lesan";

/** createdAt / updatedAt mixin spread into every model's pure fields. */
export const createUpdateAt = {
  createdAt: optional(defaulted(date(), () => new Date())),
  updatedAt: optional(defaulted(date(), () => new Date())),
};
