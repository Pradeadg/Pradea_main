import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { profile, PROFILE_EXPERIENCE } from "@/data/profile";
import LenisProvider from "@/components/motion/LenisProvider";
import LoadingScreen from "@/components/ui/LoadingScreen";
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

export const metadata: Metadata = {
  metadataBase: new URL("https://adamteja.design"),
  title: "Adam Teja (Pradea) — Product & UI/UX Designer",
  description: `Senior Product & UI/UX Designer with ${PROFILE_EXPERIENCE.yearsText} of expertise crafting high-conversion digital experiences, scalable design systems, and Agentic AI workflows.`,
  keywords: [
    "Adam Teja",
    "Pradea",
    "Pradea DG",
    "UI/UX Designer Indonesia",
    "Product Designer",
    "Design System Specialist",
    "SaaS UI UX",
    "Fintech UI Design",
    "Figma Expert Bogor",
  ],
  authors: [{ name: "Adam Teja", url: "https://behance.net/pradea" }],
  icons: { icon: "/icon.svg" },
  openGraph: {
    title: "Adam Teja (Pradea) — Product & UI/UX Designer",
    description: `Senior Product & UI/UX Designer with ${PROFILE_EXPERIENCE.yearsText} of expertise crafting high-conversion digital experiences and scalable design systems.`,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/images/predea.png",
        width: 1200,
        height: 800,
        alt: "Adam Teja (Pradea) - Product & UI/UX Designer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Adam Teja (Pradea) — Product & UI/UX Designer",
    description: `${PROFILE_EXPERIENCE.yearsLabel} of Experience in SaaS, Fintech & Design Systems.`,
    images: ["/images/predea.png"],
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
        <LoadingScreen name={profile.shortName} />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <div className="noise-overlay" aria-hidden="true" />
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
