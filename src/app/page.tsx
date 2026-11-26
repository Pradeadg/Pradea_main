import Nav from "@/components/nav/Nav";
import Hero from "@/components/sections/Hero";
import Marquee from "@/components/ui/Marquee";
import About from "@/components/sections/About";
import Work from "@/components/sections/Work";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Education from "@/components/sections/Education";
import Philosophy from "@/components/sections/Philosophy";
import Services from "@/components/sections/Services";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import RetroAIBot from "@/components/RetroAIBot";
import { FEATURES } from "@/data/site";

export default function Home() {
  return (
    <>
      <Nav />
      <div className="scroll-layer">
        <main id="main-content">
          <Hero />
          <Marquee />
          <About />
          <Work />
          <Skills />
          <Experience />
          <Education />
          <Philosophy />
          {FEATURES.services && <Services />}
          <Contact />
        </main>
        <Footer />
      </div>
      <RetroAIBot />
    </>
  );
}
