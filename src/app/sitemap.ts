import type { MetadataRoute } from "next";
import { getVisibleWork } from "@/data/work";
import { FEATURES, LINKS } from "@/data/site";

export const dynamic = "force-static";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/+$/, "");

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
    ...[LINKS.about, ...(FEATURES.services ? [LINKS.services] : [])].map((path) => ({
      url: `${SITE_URL}${path}`,
    })),
    ...workEntries,
  ];
}
