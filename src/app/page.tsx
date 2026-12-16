import Nav from "@/components/nav/Nav";
import Hero from "@/components/sections/Hero";
import Work from "@/components/sections/Work";
import { ExperienceSummary } from "@/components/sections/Experience";
import { RecruiterContact } from "@/components/sections/ContactDetails";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <div className="scroll-layer">
        <main id="main-content">
          <Hero />
          <Work />
          <ExperienceSummary />
          <RecruiterContact />
        </main>
        <Footer />
      </div>
    </>
  );
}
