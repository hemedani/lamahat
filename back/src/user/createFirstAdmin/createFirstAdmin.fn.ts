import type { ActFn } from "lesan";
import { user } from "../../../mod.ts";
import {
  createToken,
  hashPassword,
  isDuplicateKeyError,
  looksLikeEmail,
  normalizeEmail,
  throwError,
} from "@lib";

/**
 * Creates the first `admin` account, but ONLY while no admin exists.
 *
 * Self-closing: it is public because there is no admin to authenticate with yet,
 * and it refuses as soon as one exists. This is a setup tool, not a promotion
 * path — never expose it in a client. Afterwards admins manage each other.
 */
export const createFirstAdminFn: ActFn = async (body) => {
  const { set: { email, password, displayName }, get } = body.details;

  const existing = await user.findOne({
    filters: { role: "admin" },
    projection: { _id: 1 },
  });
  if (existing) throwError("an admin already exists");

  const normalized = normalizeEmail(email);
  if (!looksLikeEmail(normalized)) throwError("email does not look valid");
  if (password.length < 8) throwError("password must be at least 8 characters");

  const dup = await user.findOne({
    filters: { email: normalized },
    projection: { _id: 1 },
  });
  if (dup) throwError("email already exists");

  const record = await hashPassword(password);
  let inserted;
  try {
    inserted = await user.insertOne({
      doc: {
        email: normalized,
        displayName: displayName ?? "Lamahat Admin",
        passwordHash: record.hash,
        passwordSalt: record.salt,
        passwordIterations: record.iterations,
        role: "admin",
        status: "active",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      projection: get?.user ?? { _id: 1, email: 1, role: 1, status: 1 },
    });
  } catch (error: unknown) {
    if (isDuplicateKeyError(error)) throwError("email already exists");
    throw error;
  }
  if (!inserted) throwError("admin was not created");

  const token = await createToken({ _id: String(inserted._id), role: "admin" });
  return { token, user: inserted };
};
