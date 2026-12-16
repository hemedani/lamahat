import { type Document, ObjectId } from "lesan";
import { user } from "../mod.ts";
import { throwError } from "./throwError.ts";

const SENSITIVE_FIELDS = [
  "passwordHash",
  "passwordSalt",
  "passwordIterations",
] as const;

/** Never return password material, whatever projection the client asked for. */
export const stripUserSecrets = (doc: Document | null): Document | null => {
  if (!doc) return null;
  const out = { ...doc };
  for (const field of SENSITIVE_FIELDS) delete out[field];
  return out;
};

export const stripUserSecretsList = (docs: Document[]): Document[] =>
  docs.map((doc) => stripUserSecrets(doc)!);

/**
 * Refuse a role/status change that leaves the system without any active admin.
 * Targets that are not an active admin, or that stay one, are unaffected.
 */
export const assertNotLastActiveAdmin = async (
  target: { _id?: unknown; role?: string; status?: string },
  next: { role?: string; status?: string },
): Promise<void> => {
  const wasActiveAdmin = target.role === "admin" && target.status === "active";
  const staysActiveAdmin = (next.role ?? target.role) === "admin" &&
    (next.status ?? target.status) === "active";
  if (!wasActiveAdmin || staysActiveAdmin) return;

  const others = await user.countDocument({
    filter: {
      role: "admin",
      status: "active",
      _id: { $ne: new ObjectId(String(target._id)) },
    },
  });
  if (others === 0) {
    throwError("cannot demote or remove the last active admin");
  }
};
