import type { Document } from "lesan";

/** Thrown by Mongo's unique indexes — mapped to the exact client messages. */
export const isDuplicateKeyError = (error: unknown): boolean => {
  const e = error as { code?: number; message?: string } | null;
  return e?.code === 11000 ||
    (typeof e?.message === "string" && e.message.includes("E11000"));
};

const escapeRegex = (value: string): string =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Shared filter builder for `user.gets` / `user.count`. */
export const buildUserFilter = (
  { search, role, status }: { search?: string; role?: string; status?: string },
): Document => {
  const filter: Document = {};
  if (role) filter.role = role;
  if (status) filter.status = status;
  if (search) {
    const pattern = escapeRegex(search.trim());
    if (pattern) {
      filter.$or = [
        { email: { $regex: pattern, $options: "i" } },
        { displayName: { $regex: pattern, $options: "i" } },
      ];
    }
  }
  return filter;
};
