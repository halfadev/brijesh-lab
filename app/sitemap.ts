import type { MetadataRoute } from "next";
import { getListedEntries } from "@/lib/content";
import { siteUrl } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/essays`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/lab`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/contact`, changeFrequency: "yearly", priority: 0.4 },
  ];

  const entryRoutes: MetadataRoute.Sitemap = getListedEntries().map((entry) => ({
    url: `${siteUrl}${entry.route}`,
    ...(entry.date ? { lastModified: entry.date } : {}),
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...entryRoutes];
}
