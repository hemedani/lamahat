import { coreApp } from "../../../mod.ts";
import { getsFn } from "./gets.fn.ts";
import { getsValidator } from "./gets.val.ts";
import { grantAccess, setTokens, setUser } from "@lib";

export const getsSetup = () =>
  coreApp.acts.setAct({
    schema: "user",
    actName: "gets",
    validationRunType: "create",
    validator: getsValidator(),
    preAct: [setTokens, setUser, grantAccess([{ roles: ["admin"] }])],
    fn: getsFn,
  });
