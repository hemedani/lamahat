/**
 * Relation field-exclusion lists. These strip another model's internals from
 * the *embedded copy* of a relation so a parent document never carries fields
 * it should not expose.
 */

export const user_excludes: string[] = [
  "createdAt",
  "updatedAt",
  "passwordHash",
  "passwordSalt",
  "passwordIterations",
];

export const category_excludes: string[] = ["createdAt", "updatedAt"];

export const tag_excludes: string[] = ["createdAt", "updatedAt"];
