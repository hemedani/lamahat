import { registerCrudStub } from "../_crudStub.ts";

/** Tag acts. No owning relations → no updateRelations. */
export const tagSetup = () =>
  registerCrudStub("tag", { writeRoles: ["Admin"] });
