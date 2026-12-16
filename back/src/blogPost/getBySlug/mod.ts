import { coreApp } from "../../../mod.ts";
import { getBySlugFn } from "./getBySlug.fn.ts";
import { getBySlugValidator } from "./getBySlug.val.ts";
import { optionalAuth } from "@lib";

export const getBySlugSetup = () =>
  coreApp.acts.setAct({
    schema: "blogPost",
    actName: "getBySlug",
    validationRunType: "create",
    validator: getBySlugValidator(),
    preAct: [optionalAuth],
    fn: getBySlugFn,
  });
