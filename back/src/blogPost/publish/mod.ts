import { coreApp } from "../../../mod.ts";
import { publishFn } from "./publish.fn.ts";
import { publishValidator } from "./publish.val.ts";
import { grantAccess, setTokens, setUser } from "@lib";

export const publishSetup = () =>
  coreApp.acts.setAct({
    schema: "blogPost",
    actName: "publish",
    validationRunType: "create",
    validator: publishValidator(),
    preAct: [setTokens, setUser, grantAccess([{ roles: ["author", "admin"] }])],
    fn: publishFn,
  });
