import Nav from "@/components/nav/Nav";
import Hero from "@/components/sections/Hero";
import Marquee from "@/components/ui/Marquee";
import Work from "@/components/sections/Work";
import Experience from "@/components/sections/Experience";
import Philosophy from "@/components/sections/Philosophy";
import ContactInvitation from "@/components/sections/ContactInvitation";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <div className="scroll-layer">
        <main id="main-content">
          <Hero />
          <Marquee />
          <Work />
          <Experience />
          <Philosophy />
          <ContactInvitation />
        </main>
        <Footer />
      </div>
    </>
  );
}
