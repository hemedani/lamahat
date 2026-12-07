"use server";

import { AppApi, type DonationLinkDTO, type LocalizedText } from "./api";
import type { Locale } from "@/i18n/routing";

/**
 * Server Action: fetch visible donation links for the given locale.
 * Used by the /support page. Client components never call the backend directly.
 */
export async function getDonationLinks(locale: Locale): Promise<
  Array<{
    key: string;
    url: string;
    title: LocalizedText;
    description: LocalizedText;
    ctaLabel: LocalizedText;
  }>
> {
  try {
    const { items } = await AppApi.donationLinks.gets({
      get: { key: true, url: true, provider: true, title: true, description: true, ctaLabel: true },
      // filter: { visible: "true", active: "true" }, // enable in Phase B
    });
    return items.map((l: DonationLinkDTO) => ({
      key: l.key,
      url: l.url,
      title: l.title,
      description: l.description,
      ctaLabel: l.ctaLabel,
    }));
  } catch {
    // Scaffold fallback so /support renders before the backend domain is live.
    return [
      {
        key: "placeholder",
        url: "https://lamahat.ir",
        title: { [locale]: "Contribution" } as LocalizedText,
        description: { [locale]: "Support link placeholder — wired in Phase 2." } as LocalizedText,
        ctaLabel: {},
      },
    ];
  }
}
