import { coreApp } from "../../../mod.ts";
import { setPasswordFn } from "./setPassword.fn.ts";
import { setPasswordValidator } from "./setPassword.val.ts";
import { grantAccess, setTokens, setUser } from "@lib";

export const setPasswordSetup = () =>
  coreApp.acts.setAct({
    schema: "user",
    actName: "setPassword",
    validationRunType: "create",
    validator: setPasswordValidator(),
    preAct: [setTokens, setUser, grantAccess([{ roles: ["admin"] }])],
    fn: setPasswordFn,
  });
