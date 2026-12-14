import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { GLIMPSE_SOURCES } from "@/content/glimpses";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of routing.locales) {
    entries.push({
      url: absoluteUrl(locale, "/"),
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    });
    entries.push({
      url: absoluteUrl(locale, "/blog"),
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    });
    entries.push({
      url: absoluteUrl(locale, "/support"),
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    });
    for (const source of GLIMPSE_SOURCES) {
      entries.push({
        url: absoluteUrl(locale, `/blog/${source.slug}`),
        lastModified: new Date(source.publishedAt),
        changeFrequency: "monthly",
        priority: 0.7,
      });
    }
  }

  return entries;
}
