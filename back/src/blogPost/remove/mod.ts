import { coreApp } from "../../../mod.ts";
import { removeFn } from "./remove.fn.ts";
import { removeValidator } from "./remove.val.ts";
import { grantAccess, setTokens, setUser } from "@lib";

export const removeSetup = () =>
  coreApp.acts.setAct({
    schema: "blogPost",
    actName: "remove",
    validationRunType: "create",
    validator: removeValidator(),
    preAct: [setTokens, setUser, grantAccess([{ roles: ["author", "admin"] }])],
    fn: removeFn,
  });
