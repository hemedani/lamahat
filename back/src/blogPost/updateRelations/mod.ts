import { coreApp } from "../../../mod.ts";
import { updateRelationsFn } from "./updateRelations.fn.ts";
import { updateRelationsValidator } from "./updateRelations.val.ts";
import { grantAccess, setTokens, setUser } from "@lib";

export const updateRelationsSetup = () =>
  coreApp.acts.setAct({
    schema: "blogPost",
    actName: "updateRelations",
    validationRunType: "create",
    validator: updateRelationsValidator(),
    preAct: [setTokens, setUser, grantAccess([{ roles: ["author", "admin"] }])],
    fn: updateRelationsFn,
  });
