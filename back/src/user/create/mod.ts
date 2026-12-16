import { coreApp } from "../../../mod.ts";
import { createFn } from "./create.fn.ts";
import { createValidator } from "./create.val.ts";
import { grantAccess, setTokens, setUser } from "@lib";

export const createSetup = () =>
  coreApp.acts.setAct({
    schema: "user",
    actName: "create",
    validationRunType: "create",
    validator: createValidator(),
    preAct: [setTokens, setUser, grantAccess([{ roles: ["admin"] }])],
    fn: createFn,
  });
