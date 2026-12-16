import { type ActFn, ObjectId } from "lesan";
import { user } from "../../../mod.ts";
import { hashPassword, throwError } from "@lib";

export const setPasswordFn: ActFn = async (body) => {
  const { set: { _id, password } } = body.details;

  if (password.length < 8) throwError("password must be at least 8 characters");

  const id = new ObjectId(_id as string);
  const target = await user.findOne({
    filters: { _id: id },
    projection: { _id: 1 },
  });
  if (!target) throwError("user not found");

  const record = await hashPassword(password);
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

  return { _id: target._id };
};
