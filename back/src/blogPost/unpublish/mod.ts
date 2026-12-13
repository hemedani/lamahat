import { coreApp } from "../../../mod.ts";
import { unpublishFn } from "./unpublish.fn.ts";
import { unpublishValidator } from "./unpublish.val.ts";
import { grantAccess, setTokens, setUser } from "@lib";

export const unpublishSetup = () =>
  coreApp.acts.setAct({
    schema: "blogPost",
    actName: "unpublish",
    validationRunType: "create",
    validator: unpublishValidator(),
    preAct: [setTokens, setUser, grantAccess([{ roles: ["author", "admin"] }])],
    fn: unpublishFn,
  });
