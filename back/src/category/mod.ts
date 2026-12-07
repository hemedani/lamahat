import { registerCrudStub } from "../_crudStub.ts";

/** Category acts. No owning relations → no updateRelations. */
export const categorySetup = () =>
  registerCrudStub("category", { writeRoles: ["Admin"] });
