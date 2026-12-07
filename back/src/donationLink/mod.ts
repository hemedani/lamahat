import { registerCrudStub } from "../_crudStub.ts";

/** DonationLink acts. Standalone → no updateRelations. */
export const donationLinkSetup = () =>
  registerCrudStub("donationLink", { writeRoles: ["Admin"] });
