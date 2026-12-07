/**
 * src/mod.ts — Act registration entry point.
 *
 * Aggregates every schema's act setup so mod.ts can call `registerActs()` once.
 */
import { blogPostSetup } from "./blogPost/mod.ts";
import { categorySetup } from "./category/mod.ts";
import { tagSetup } from "./tag/mod.ts";
import { donationLinkSetup } from "./donationLink/mod.ts";

export function registerActs(): void {
  blogPostSetup();
  categorySetup();
  tagSetup();
  donationLinkSetup();
}
