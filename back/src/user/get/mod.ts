import { coreApp } from "../../../mod.ts";
import { getFn } from "./get.fn.ts";
import { getValidator } from "./get.val.ts";
import { grantAccess, setTokens, setUser } from "@lib";

export const getSetup = () =>
  coreApp.acts.setAct({
    schema: "user",
    actName: "get",
    validationRunType: "create",
    validator: getValidator(),
    preAct: [setTokens, setUser, grantAccess([{ roles: ["admin"] }])],
    fn: getFn,
  });
