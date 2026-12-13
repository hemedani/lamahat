import * as jwt from "djwt";
import { coreApp } from "../mod.ts";
import { throwError } from "./throwError.ts";
import { jwtTokenKey } from "./token.ts";

/** preAct: verify the `token` header into `context.user`. */
export const setTokens = async () => {
  const ctx = coreApp.contextFns.getContextModel();
  const headers = ctx.Headers;
  const token = headers.get("token");

  if (!token) {
    throwError("you should send your token in the `token` header");
  }

  try {
    const verified = await jwt.verify(token!, jwtTokenKey);
    coreApp.contextFns.setContext({ user: verified });
  } catch (_e) {
    throwError("Invalid or expired token");
  }
};
