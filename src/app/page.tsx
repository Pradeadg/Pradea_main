import Nav from "@/components/nav/Nav";
import Hero from "@/components/sections/Hero";
import Work from "@/components/sections/Work";
import Experience from "@/components/sections/Experience";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <div className="scroll-layer">
        <main id="main-content">
          <Hero />
          <Work />
          <Experience summary />
          <Contact recruiter />
        </main>
        <Footer />
      </div>
    </>
  );
}
