import { coreApp } from "../../../mod.ts";
import { getsFn } from "./gets.fn.ts";
import { getsValidator } from "./gets.val.ts";
import { optionalAuth } from "@lib";

export const getsSetup = () =>
  coreApp.acts.setAct({
    schema: "donationLink",
    actName: "gets",
    validationRunType: "create",
    validator: getsValidator(),
    preAct: [optionalAuth],
    fn: getsFn,
  });
