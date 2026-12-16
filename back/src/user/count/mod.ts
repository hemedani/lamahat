import { coreApp } from "../../../mod.ts";
import { countFn } from "./count.fn.ts";
import { countValidator } from "./count.val.ts";
import { grantAccess, setTokens, setUser } from "@lib";

export const countSetup = () =>
  coreApp.acts.setAct({
    schema: "user",
    actName: "count",
    validationRunType: "create",
    validator: countValidator(),
    preAct: [setTokens, setUser, grantAccess([{ roles: ["admin"] }])],
    fn: countFn,
  });
