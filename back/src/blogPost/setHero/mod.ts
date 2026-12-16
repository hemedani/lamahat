import { coreApp } from "../../../mod.ts";
import { setHeroFn } from "./setHero.fn.ts";
import { setHeroValidator } from "./setHero.val.ts";
import { grantAccess, setTokens, setUser } from "@lib";

export const setHeroSetup = () =>
  coreApp.acts.setAct({
    schema: "blogPost",
    actName: "setHero",
    validationRunType: "create",
    validator: setHeroValidator(),
    preAct: [setTokens, setUser, grantAccess([{ roles: ["admin"] }])],
    fn: setHeroFn,
  });
