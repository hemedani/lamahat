import { ObjectId } from "lesan";
import { coreApp, user } from "../mod.ts";
import type { MyContext } from "./context.ts";
import { throwError } from "./throwError.ts";

/**
 * preAct: load the real user row from the token subject into `context.user`.
 * Rejects deleted accounts and normalises `role`/`status` on read.
 */
export const setUser = async () => {
  const ctx = coreApp.contextFns.getContextModel() as MyContext;
  const tokenUser = ctx.user;

  if (!tokenUser || !tokenUser._id) {
    throwError("Invalid or missing token data");
  }

  const founded = await user.findOne({
    filters: { _id: new ObjectId(tokenUser!._id) },
    projection: { _id: 1, email: 1, displayName: 1, role: 1, status: 1 },
  });

  if (!founded) throwError("user not exist");
  if (founded.status === "deleted") throwError("This account has been deleted");

  coreApp.contextFns.setContext({
    user: {
      ...founded,
      role: founded.role ?? "user",
      status: founded.status ?? "active",
    },
  });
};
