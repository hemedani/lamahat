import { changePasswordSetup } from "./changePassword/mod.ts";
import { countSetup } from "./count/mod.ts";
import { createFirstAdminSetup } from "./createFirstAdmin/mod.ts";
import { createSetup } from "./create/mod.ts";
import { getMeSetup } from "./getMe/mod.ts";
import { getSetup } from "./get/mod.ts";
import { getsSetup } from "./gets/mod.ts";
import { loginSetup } from "./login/mod.ts";
import { registerSetup } from "./register/mod.ts";
import { removeSetup } from "./remove/mod.ts";
import { setPasswordSetup } from "./setPassword/mod.ts";
import { updateSetup } from "./update/mod.ts";

export const userSetup = () => {
  createFirstAdminSetup();
  registerSetup();
  loginSetup();
  getMeSetup();
  getSetup();
  getsSetup();
  countSetup();
  createSetup();
  updateSetup();
  setPasswordSetup();
  changePasswordSetup();
  removeSetup();
};
