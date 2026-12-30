import { SITE_URL } from "@/config/siteUrl";
import type { MetadataRoute } from "next";
import { getVisibleWork } from "@/data/work";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const workEntries = getVisibleWork().map((item) => ({
    url: `${SITE_URL}/work/${item.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    ...["/about", "/services"].map((path) => ({
      url: `${SITE_URL}${path}`,
    })),
    ...workEntries,
  ];
}
