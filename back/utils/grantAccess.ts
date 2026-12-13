import { coreApp } from "../mod.ts";
import type { MyContext, Role } from "./context.ts";
import { throwError } from "./throwError.ts";

export interface RoleCheck {
  roles: Role[];
}

/**
 * preAct role gate. `grantAccess([{ roles: ["author","admin"] }])` returns an
 * async guard that throws (501) unless the caller's role is allowed.
 */
export const grantAccess = (checks: RoleCheck[]) => {
  const allowed = checks.flatMap((c) => c.roles);
  // deno-lint-ignore require-await
  return async () => {
    const ctx = coreApp.contextFns.getContextModel() as MyContext;
    const role = ctx.user?.role;
    if (!role) throwError("Unauthorized: no active user");
    if (!allowed.includes(role)) throwError("You can't do this");
  };
};
