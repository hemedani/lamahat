/**
 * DonationLink — A financial-contribution channel shown on the /support page.
 *
 * Multilingual: `title`, `description`, `ctaLabel` carry per-locale variants so the
 * open-source donation hub reads natively in en/fa/ar.
 *
 * Pure fields: key (unique), provider, url, amountOptions, title*, description*,
 *              ctaLabel*, visible, order, active
 * Relations: NONE (independent of posts).
 */
import type { Lesan } from "../deps.ts";
import { array, boolean, number, object, optional, string, type RelationDataType } from "../deps.ts";
import { createUpdateAt } from "../utils/mod.ts";
import { coreApp } from "../mod.ts";

const localizedText = () =>
  object({
    en: optional(string()),
    fa: optional(string()),
    ar: optional(string()),
  });

export const donationLink_pure = {
  key: string(), // stable machine id, unique index (e.g. 'crypto-btc', 'patreon')
  provider: optional(string()), // 'crypto' | 'card' | 'patreon' | 'bitcoin' | …
  url: string(),
  amountOptions: optional(array(number())), // suggested preset amounts
  title: localizedText(),
  description: localizedText(), // multilingual description field (required by spec)
  ctaLabel: localizedText(),
  visible: optional(boolean()),
  order: optional(number()),
  active: optional(boolean()),
  ...createUpdateAt,
};

// Intentionally empty — DonationLink is standalone.
export const donationLink_relations = {} as Record<
  string,
  { schemaName: string; type: RelationDataType; optional?: boolean }
>;

export const newDonationLink = () =>
  (coreApp as Lesan).odm.newModel(
    "donationLink",
    donationLink_pure,
    donationLink_relations,
    {
      createIndex: {
        indexSpec: { key: 1 },
        unique: true,
      },
    },
  );
