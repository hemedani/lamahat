import { createFirstAdminSetup } from "./createFirstAdmin/mod.ts";
import { getMeSetup } from "./getMe/mod.ts";
import { loginSetup } from "./login/mod.ts";
import { registerSetup } from "./register/mod.ts";

export const userSetup = () => {
  createFirstAdminSetup();
  registerSetup();
  loginSetup();
  getMeSetup();
};
