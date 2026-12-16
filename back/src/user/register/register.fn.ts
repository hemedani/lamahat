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

export const registerFn: ActFn = async (body) => {
  const { set: { email, password, displayName }, get } = body.details;

  const normalized = normalizeEmail(email);
  if (!looksLikeEmail(normalized)) throwError("email does not look valid");
  if (password.length < 8) throwError("password must be at least 8 characters");

  const existing = await user.findOne({
    filters: { email: normalized },
    projection: { _id: 1 },
  });
  if (existing) throwError("email already exists");

  const record = await hashPassword(password);

  let inserted;
  try {
    inserted = await user.insertOne({
      doc: {
        email: normalized,
        displayName: displayName ?? normalized.split("@")[0] ?? normalized,
        passwordHash: record.hash,
        passwordSalt: record.salt,
        passwordIterations: record.iterations,
        role: "user",
        status: "active",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      projection: get?.user ??
        { _id: 1, email: 1, displayName: 1, role: 1, status: 1 },
    });
  } catch (error: unknown) {
    if (isDuplicateKeyError(error)) throwError("email already exists");
    throw error;
  }
  if (!inserted) throwError("user was not created");

  const token = await createToken({ _id: String(inserted._id), role: "user" });
  return { token, user: inserted };
};
