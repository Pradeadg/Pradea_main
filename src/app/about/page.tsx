import type { Metadata } from "next";
import Nav from "@/components/nav/Nav";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Education from "@/components/sections/Education";
import Footer from "@/components/sections/Footer";
import Philosophy from "@/components/sections/Philosophy";
import ScrollReveal from "@/components/motion/ScrollReveal";
import { getAdditionalWork } from "@/data/work";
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
          <Experience />
          <Education />
          <Philosophy />
          <section id="additional-work" className="section" aria-labelledby="additional-work-heading">
            <div className="container">
              <ScrollReveal>
                <div className="sectionHeading">
                  <h2 id="additional-work-heading">Additional work</h2>
                  <ul>
                    {getAdditionalWork().map((item) => (
                      <li key={item.slug}><a href={item.caseStudyHref}>{item.title}</a></li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
