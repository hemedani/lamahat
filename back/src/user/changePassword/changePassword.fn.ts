import { ObjectId } from "lesan";
import type { ActFn } from "lesan";
import { coreApp, user } from "../../../mod.ts";
import { hashPassword, type MyContext, throwError, verifyPassword } from "@lib";

export const changePasswordFn: ActFn = async (body) => {
  const { set: { currentPassword, newPassword } } = body.details;
  const ctx = coreApp.contextFns.getContextModel() as MyContext;

  if (!ctx.user?._id) throwError("no active user");
  if (newPassword.length < 8) {
    throwError("password must be at least 8 characters");
  }

  const id = new ObjectId(String(ctx.user._id));
  const found = await user.findOne({
    filters: { _id: id },
    projection: {
      _id: 1,
      passwordHash: 1,
      passwordSalt: 1,
      passwordIterations: 1,
    },
  });
  if (
    !found || !found.passwordHash || !found.passwordSalt ||
    !found.passwordIterations
  ) {
    throwError("email or password is incorrect");
  }

  const ok = await verifyPassword(currentPassword, {
    hash: found.passwordHash!,
    salt: found.passwordSalt!,
    iterations: found.passwordIterations!,
  });
  if (!ok) throwError("email or password is incorrect");

  const record = await hashPassword(newPassword);
  await user.findOneAndUpdate({
    filter: { _id: id },
    update: {
      $set: {
        passwordHash: record.hash,
        passwordSalt: record.salt,
        passwordIterations: record.iterations,
        updatedAt: new Date(),
      },
    },
    projection: { _id: 1 },
  });

  return { _id: found._id };
};
