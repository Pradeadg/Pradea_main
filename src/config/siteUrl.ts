import type { Metadata } from "next";

const production = "https://pradeaiklan.vercel.app";

export function resolveSiteUrl(value: string | undefined, development: boolean) {
  const fallback = development ? "http://localhost:3000" : production;
  if (!value) return fallback;
  try {
    const url = new URL(value);
    if (url.username || url.password || url.search || url.hash || !/^\/*$/.test(url.pathname))
      return fallback;
    const local = development && ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname)
      && ["http:", "https:"].includes(url.protocol);
    return local || url.origin === production ? url.origin : fallback;
  } catch {
    return fallback;
  }
}

export const SITE_URL = resolveSiteUrl(
  process.env.NEXT_PUBLIC_SITE_URL,
  process.env.NODE_ENV === "development",
);

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = SITE_URL + path;
  const image = {
    url: SITE_URL + "/social-preview.png",
    width: 1200,
    height: 630,
    alt: "Adam Teja Diwangsa, Product & UI/UX Designer",
  };
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title, description, url,
      siteName: "Adam Teja Diwangsa",
      type: "website",
      locale: "en_US",
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
