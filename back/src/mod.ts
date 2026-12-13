import { blogPostSetup } from "./blogPost/mod.ts";
import { categorySetup } from "./category/mod.ts";
import { donationLinkSetup } from "./donationLink/mod.ts";
import { tagSetup } from "./tag/mod.ts";
import { userSetup } from "./user/mod.ts";

/** Registers every domain's acts. Called once from mod.ts after models exist. */
export const functionsSetup = () => {
  userSetup();
  categorySetup();
  tagSetup();
  blogPostSetup();
  donationLinkSetup();
};
