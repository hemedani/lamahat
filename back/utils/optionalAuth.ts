import * as jwt from "djwt";
import { ObjectId } from "lesan";
import { coreApp, user } from "../mod.ts";
import type { MyContext } from "./context.ts";
import { throwError } from "./throwError.ts";
import { jwtTokenKey } from "./token.ts";

/**
 * preAct for reads that stay public without a token but elevate a valid one.
 *
 * - no `token` header → explicitly anonymous (clears any stale `context.user`
 *   left by a previous request, because Lesan merges context globally).
 * - malformed/expired token → fails, never silently downgraded to anonymous.
 */
export const optionalAuth = async () => {
  const ctx = coreApp.contextFns.getContextModel() as MyContext;
  const token = ctx.Headers.get("token");

  if (!token) {
    coreApp.contextFns.setContext({ user: undefined });
    return;
  }

  let verified: { _id?: string };
  try {
    verified = await jwt.verify(token, jwtTokenKey) as { _id?: string };
  } catch (_e) {
    throwError("Invalid or expired token");
  }

  if (!verified._id) throwError("Invalid or expired token");

  const founded = await user.findOne({
    filters: { _id: new ObjectId(String(verified._id)) },
    projection: { _id: 1, email: 1, displayName: 1, role: 1, status: 1 },
  });
  if (!founded) throwError("user not exist");
  if (founded.status === "deleted") throwError("This account has been deleted");

  coreApp.contextFns.setContext({
    user: {
      _id: String(founded._id),
      email: founded.email,
      displayName: founded.displayName,
      role: founded.role ?? "user",
      status: founded.status ?? "active",
    },
  });
};
