import { coreApp } from "../../../mod.ts";
import { getFn } from "./get.fn.ts";
import { getValidator } from "./get.val.ts";
import { optionalAuth } from "@lib";

export const getSetup = () =>
  coreApp.acts.setAct({
    schema: "blogPost",
    actName: "get",
    validationRunType: "create",
    validator: getValidator(),
    preAct: [optionalAuth],
    fn: getFn,
  });
