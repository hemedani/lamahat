import { coreApp } from "../../../mod.ts";
import { getFn } from "./get.fn.ts";
import { getValidator } from "./get.val.ts";

export const getSetup = () =>
  coreApp.acts.setAct({
    schema: "donationLink",
    actName: "get",
    validationRunType: "create",
    validator: getValidator(),
    fn: getFn,
  });
