import { coreApp } from "../../../mod.ts";
import { changePasswordFn } from "./changePassword.fn.ts";
import { changePasswordValidator } from "./changePassword.val.ts";
import { setTokens, setUser } from "@lib";

export const changePasswordSetup = () =>
  coreApp.acts.setAct({
    schema: "user",
    actName: "changePassword",
    validationRunType: "create",
    validator: changePasswordValidator(),
    preAct: [setTokens, setUser],
    fn: changePasswordFn,
  });
