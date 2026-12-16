import { type ActFn, ObjectId } from "lesan";
import { user } from "../../../mod.ts";
import { assertNotLastActiveAdmin, throwError } from "@lib";

export const removeFn: ActFn = async (body) => {
  const { set: { _id } } = body.details;
  const id = new ObjectId(_id as string);

  const target = await user.findOne({
    filters: { _id: id },
    projection: { _id: 1, role: 1, status: 1 },
  });
  if (!target) throwError("user not found");

  await assertNotLastActiveAdmin(target, { status: "deleted" });

  await user.findOneAndUpdate({
    filter: { _id: id },
    update: { $set: { status: "deleted", updatedAt: new Date() } },
    projection: { _id: 1 },
  });

  return { _id: target._id, status: "deleted" };
};
