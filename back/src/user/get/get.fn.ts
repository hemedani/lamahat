import { type ActFn, ObjectId } from "lesan";
import { user } from "../../../mod.ts";
import { projectionOrPure, stripUserSecrets } from "@lib";

export const getFn: ActFn = async (body) => {
  const { set: { _id }, get } = body.details;
  const doc = await user.findOne({
    filters: { _id: new ObjectId(_id as string) },
    projection: projectionOrPure(get, "user"),
  });
  return stripUserSecrets(doc);
};
