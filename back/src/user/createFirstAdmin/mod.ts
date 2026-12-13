import { coreApp } from "../../../mod.ts";
import { createFirstAdminFn } from "./createFirstAdmin.fn.ts";
import { createFirstAdminValidator } from "./createFirstAdmin.val.ts";

export const createFirstAdminSetup = () =>
  coreApp.acts.setAct({
    schema: "user",
    actName: "createFirstAdmin",
    validationRunType: "create",
    validator: createFirstAdminValidator(),
    fn: createFirstAdminFn,
  });
