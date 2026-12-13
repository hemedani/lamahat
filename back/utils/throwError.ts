/**
 * Throws a developer-facing error. Declared as a function with an explicit
 * `never` return so TypeScript narrows control flow at call sites
 * (`if (!row) throwError(...)` leaves `row` non-null afterwards).
 */
export function throwError(msg: string): never {
  throw new Error(msg);
}
