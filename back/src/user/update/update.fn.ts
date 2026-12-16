import { type ActFn, type Document, ObjectId } from "lesan";
import { user } from "../../../mod.ts";
import {
  assertNotLastActiveAdmin,
  projectionOrPure,
  stripUserSecrets,
  throwError,
} from "@lib";

export const updateFn: ActFn = async (body) => {
  const { set: { _id, displayName, role, status }, get } = body.details;
  const id = new ObjectId(_id as string);

  const target = await user.findOne({
    filters: { _id: id },
    projection: { _id: 1, role: 1, status: 1 },
  });
  if (!target) throwError("user not found");

  await assertNotLastActiveAdmin(target, { role, status });

  const update: Document = { $set: { updatedAt: new Date() } };
  if (displayName !== undefined) update.$set.displayName = displayName;
  if (role !== undefined) update.$set.role = role;
  if (status !== undefined) update.$set.status = status;

  const res = await user.findOneAndUpdate({
    filter: { _id: id },
    update,
    projection: projectionOrPure(get, "user"),
  });
  return stripUserSecrets(res);
};
