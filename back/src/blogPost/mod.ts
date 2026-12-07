import { registerCrudStub } from "../_crudStub.ts";

/** BlogPost acts. Owns relations (category, tags) → includes updateRelations. */
export const blogPostSetup = () =>
  registerCrudStub("blogPost", { writeRoles: ["Author", "Admin"], withRelations: true });
