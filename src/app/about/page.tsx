import type { Metadata } from "next";
import Nav from "@/components/nav/Nav";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Education from "@/components/sections/Education";
import ContactInvitation from "@/components/sections/ContactInvitation";
import Footer from "@/components/sections/Footer";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: `About | ${profile.name}`,
  description: profile.intro,
  alternates: { canonical: "/about" },
  openGraph: { url: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <Nav />
      <div className="scroll-layer">
        <main id="main-content">
          <About />
          <Skills />
          <Education />
          <ContactInvitation recruiting />
        </main>
        <Footer />
      </div>
    </>
  );
}
