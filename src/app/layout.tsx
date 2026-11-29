import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { profile } from "@/data/profile";
import LenisProvider from "@/components/motion/LenisProvider";
import { TransitionProvider } from "@/components/motion/PageTransition";
import LoadingScreen from "@/components/ui/LoadingScreen";
import RetroAIBot from "@/components/RetroAIBot";
import "lenis/dist/lenis.css";
import "../styles/tokens.css";
import "../styles/base.css";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  // next/font/google exposes "cyrillic-ext" (U+0460-052F) for Plus Jakarta Sans rather than "cyrillic"
  subsets: ["latin", "latin-ext", "vietnamese", "cyrillic-ext"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
  fallback: ["Plus Jakarta Sans Fallback", "Arial"],
  adjustFontFallback: false,
});

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/+$/, "");

const TITLE = "Adam Teja Diwangsa | Product & UI/UX Designer, Bogor";
const DESCRIPTION =
  "Product & UI/UX Designer from Bogor, Indonesia. Designs in Figma, builds with Next.js and Supabase. Co-founder of Anvieo. Open to remote roles.";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Adam Teja Diwangsa",
  alternateName: ["Adam Teja", "Pradea"],
  jobTitle: "Product & UI/UX Designer",
  url: SITE_URL,
  address: "Bogor, West Java, ID",
  sameAs: [
    "https://www.linkedin.com/in/adamtejadiwangsa",
    "https://www.behance.net/adamtejadiwangsa",
  ],
  worksFor: {
    "@type": "Organization",
    name: "Anvieo",
  },
  knowsAbout: [
    "Product Design",
    "UI/UX Design",
    "Figma",
    "Design Systems",
    "Prototyping",
    "User Research",
    "Next.js",
    "Supabase",
    "Spec-Driven Development",
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: SITE_URL,
  },
  keywords: [
    "Adam Teja Diwangsa",
    "Adam Teja",
    "Pradea",
    "Product Designer",
    "UI/UX Designer Indonesia",
    "Figma",
    "Design Systems",
    "Next.js",
    "Supabase",
    "Anvieo",
    "Bogor",
  ],
  authors: [
    {
      name: "Adam Teja Diwangsa",
      url: "https://www.linkedin.com/in/adamtejadiwangsa",
    },
  ],
  icons: { icon: "/icon.svg" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: "Adam Teja Diwangsa",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: `${SITE_URL}/about.png`,
        width: 1200,
        height: 1200,
        alt: "Adam Teja Diwangsa, Product & UI/UX Designer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [`${SITE_URL}/about.png`],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#141414",
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} dark`}>
      <body className={plusJakartaSans.variable}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <LoadingScreen name={profile.shortName} />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <div className="noise-overlay" aria-hidden="true" />
        <TransitionProvider>
          <LenisProvider>
            {children}
            <RetroAIBot />
          </LenisProvider>
        </TransitionProvider>
      </body>
    </html>
  );
}
