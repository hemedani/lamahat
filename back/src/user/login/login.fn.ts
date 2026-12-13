import type { ActFn } from "lesan";
import { user } from "../../../mod.ts";
import { createToken, normalizeEmail, throwError, verifyPassword } from "@lib";

export const loginFn: ActFn = async (body) => {
  const { set: { email, password } } = body.details;
  const normalized = normalizeEmail(email);

  const found = await user.findOne({
    filters: { email: normalized },
    projection: {
      _id: 1,
      passwordHash: 1,
      passwordSalt: 1,
      passwordIterations: 1,
      role: 1,
      status: 1,
    },
  });

  // Same sentence for unknown address and wrong password — never an oracle.
  if (
    !found || !found.passwordHash || !found.passwordSalt ||
    !found.passwordIterations
  ) {
    throwError("email or password is incorrect");
  }

  const ok = await verifyPassword(password, {
    hash: found.passwordHash!,
    salt: found.passwordSalt!,
    iterations: found.passwordIterations!,
  });
  if (!ok) throwError("email or password is incorrect");

  if (found.status === "suspended") throwError("account is suspended");
  if (found.status === "deleted") throwError("account is deleted");

  await user.findOneAndUpdate({
    filter: { _id: found._id },
    update: { $set: { lastLoginAt: new Date(), updatedAt: new Date() } },
    projection: { _id: 1 },
  });

  const token = await createToken({
    _id: String(found._id),
    role: found.role ?? "user",
  });

  const profile = await user.findOne({
    filters: { _id: found._id },
    projection: { _id: 1, email: 1, displayName: 1, role: 1, status: 1 },
  });

  return { token, user: profile };
};
