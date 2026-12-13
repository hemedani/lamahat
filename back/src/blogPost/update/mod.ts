import { coreApp } from "../../../mod.ts";
import { updateFn } from "./update.fn.ts";
import { updateValidator } from "./update.val.ts";
import { grantAccess, setTokens, setUser } from "@lib";

export const updateSetup = () =>
  coreApp.acts.setAct({
    schema: "blogPost",
    actName: "update",
    validationRunType: "create",
    validator: updateValidator(),
    preAct: [setTokens, setUser, grantAccess([{ roles: ["author", "admin"] }])],
    fn: updateFn,
  });
