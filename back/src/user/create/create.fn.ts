import type { ActFn } from "lesan";
import { user } from "../../../mod.ts";
import {
  hashPassword,
  isDuplicateKeyError,
  looksLikeEmail,
  normalizeEmail,
  projectionOrPure,
  stripUserSecrets,
  throwError,
} from "@lib";

export const createFn: ActFn = async (body) => {
  const { set: { email, password, displayName, role }, get } = body.details;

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
        displayName: displayName ?? normalized.split("@")[0],
        passwordHash: record.hash,
        passwordSalt: record.salt,
        passwordIterations: record.iterations,
        role: role ?? "author",
        status: "active",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      projection: projectionOrPure(get, "user"),
    });
  } catch (error: unknown) {
    if (isDuplicateKeyError(error)) throwError("email already exists");
    throw error;
  }
  if (!inserted) throwError("user was not created");
  return stripUserSecrets(inserted);
};
