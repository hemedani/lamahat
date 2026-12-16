import { coreApp } from "../../../mod.ts";
import { countFn } from "./count.fn.ts";
import { countValidator } from "./count.val.ts";
import { optionalAuth } from "@lib";

export const countSetup = () =>
  coreApp.acts.setAct({
    schema: "donationLink",
    actName: "count",
    validationRunType: "create",
    validator: countValidator(),
    preAct: [optionalAuth],
    fn: countFn,
  });
