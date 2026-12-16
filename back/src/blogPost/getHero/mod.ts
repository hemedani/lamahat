import { coreApp } from "../../../mod.ts";
import { getHeroFn } from "./getHero.fn.ts";
import { getHeroValidator } from "./getHero.val.ts";

export const getHeroSetup = () =>
  coreApp.acts.setAct({
    schema: "blogPost",
    actName: "getHero",
    validationRunType: "create",
    validator: getHeroValidator(),
    fn: getHeroFn,
  });
