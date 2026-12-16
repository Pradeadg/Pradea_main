import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Nav from "@/components/nav/Nav";
import Services from "@/components/sections/Services";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import { FEATURES, LINKS } from "@/data/site";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: `Services | ${profile.name}`,
  description: "Product & UI/UX Design and Brand & Graphic Design.",
  alternates: { canonical: LINKS.services },
  openGraph: { url: LINKS.services },
  robots: FEATURES.services ? undefined : { index: false, follow: false },
};

export default function ServicesPage() {
  if (!FEATURES.services) redirect(LINKS.contact);

  return (
    <>
      <Nav />
      <div className="scroll-layer">
        <main id="main-content">
          <Services />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
