import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Bebas_Neue, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://adamteja.design"),
  title: "Adam Teja (Pradea) — Product & UI/UX Designer Expert",
  description: "Senior Product & UI/UX Designer with 6+ years of expertise crafting high-conversion digital experiences, scalable design systems, and SaaS/Fintech interfaces.",
  keywords: [
    "Adam Teja",
    "Pradea",
    "Pradea DG",
    "UI/UX Designer Indonesia",
    "Product Designer",
    "Design System Specialist",
    "SaaS UI UX",
    "Fintech UI Design",
    "Figma Expert Bogor"
  ],
  authors: [{ name: "Adam Teja", url: "https://behance.net/pradea" }],
  openGraph: {
    title: "Adam Teja (Pradea) — Product & UI/UX Designer Expert",
    description: "Senior Product & UI/UX Designer with 6+ years of expertise crafting high-conversion digital experiences and scalable design systems.",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/images/predea.png",
        width: 1200,
        height: 800,
        alt: "Adam Teja (Pradea) - Product & UI/UX Designer",
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Adam Teja (Pradea) — Product & UI/UX Designer Expert",
    description: "6+ Years of Experience in SaaS, Fintech & Design Systems.",
    images: ["/images/predea.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${plusJakartaSans.variable} ${bebasNeue.variable} ${jetbrainsMono.variable} bg-surface-canvas text-text-primary antialiased selection:bg-border-subtle selection:text-text-primary min-h-screen relative overflow-x-hidden`}
      >
        <div className="noise-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
