import { pageMetadata } from "@/config/siteUrl";
import type { Metadata } from "next";
import Nav from "@/components/nav/Nav";
import Services from "@/components/sections/Services";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import { FEATURES } from "@/data/site";
import { profile } from "@/data/profile";

export const metadata: Metadata = pageMetadata(
  "/services",
  `Services | ${profile.name}`,
  FEATURES.services
    ? "Product & UI/UX Design and Brand & Graphic Design."
    : profile.availabilityText,
);

export default function ServicesPage() {
  return (
    <>
      <Nav />
      <div className="scroll-layer">
        <main id="main-content">
          <Contact />
          {FEATURES.services && <Services />}
        </main>
        <Footer />
      </div>
    </>
  );
}
