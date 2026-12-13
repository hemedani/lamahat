import { coreApp } from "../../../mod.ts";
import { getMeFn } from "./getMe.fn.ts";
import { getMeValidator } from "./getMe.val.ts";
import { setTokens, setUser } from "@lib";

export const getMeSetup = () =>
  coreApp.acts.setAct({
    schema: "user",
    actName: "getMe",
    validationRunType: "create",
    validator: getMeValidator(),
    preAct: [setTokens, setUser],
    fn: getMeFn,
  });
