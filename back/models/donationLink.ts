/**
 * DonationLink — a financial-contribution channel shown on the /support page.
 *
 * Multilingual: `title`, `description`, `ctaLabel` carry per-locale variants so
 * the open-source donation hub reads natively in en/fa/ar.
 *
 * Pure: key (unique), provider, url, amountOptions[], title/description/ctaLabel,
 *       visible, active, order
 * Relations: none (standalone, independent of posts).
 */
import { coreApp } from "../mod.ts";
import { array, boolean, defaulted, number, optional, string } from "lesan";
import { createUpdateAt } from "../utils/createUpdateAt.ts";
import { localizedText } from "./localized.ts";

export const donationLink_pure = {
  key: string(), // stable machine id, unique index (e.g. 'crypto-btc', 'patreon')
  provider: optional(string()), // 'crypto' | 'card' | 'patreon' | ...
  url: string(),
  amountOptions: optional(array(number())), // suggested preset amounts
  title: localizedText,
  description: localizedText, // multilingual description (required by spec)
  ctaLabel: optional(localizedText),
  visible: defaulted(boolean(), true),
  active: defaulted(boolean(), true),
  order: defaulted(number(), 0), // ascending display order
  ...createUpdateAt,
};

// Intentionally empty — DonationLink is standalone.
export const donationLink_relations = {};

export const donationLinks = () =>
  coreApp.odm.newModel(
    "donationLink",
    donationLink_pure,
    donationLink_relations,
    {
      createIndex: {
        indexSpec: { key: 1 },
        options: { unique: true },
      },
    },
  );
