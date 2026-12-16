import type { Metadata } from "next";
import Nav from "@/components/nav/Nav";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Education from "@/components/sections/Education";
import Footer from "@/components/sections/Footer";
import { approachClosingNote, lifecycle, principles, workflowMeta } from "@/data/principles";
import { getAdditionalWork } from "@/data/work";
import { profile } from "@/data/profile";
import styles from "@/components/sections/Sections.module.css";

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
          <section id="how-i-work" className="section" aria-labelledby="how-i-work-heading">
            <div className="container">
              <h2 id="how-i-work-heading" className={styles.aboutTitle}>How I work</h2>
              <ul className={styles.compactList}>
                {principles.map(({ id, title, body }) => (
                  <li key={id}><strong>{title}</strong> <span>{body}</span></li>
                ))}
              </ul>
              <p>{approachClosingNote}</p>
              <h3 className={styles.workflowHeading}>{workflowMeta.eyebrow}</h3>
              <ol className={styles.compactList}>
                {lifecycle.map(({ title }) => <li key={title}>{title}</li>)}
              </ol>
            </div>
          </section>
          <section id="additional-work" className="section" aria-labelledby="additional-work-heading">
            <div className="container">
              <h2 id="additional-work-heading" className={styles.aboutTitle}>Additional work</h2>
              <ul className={styles.compactList}>
                {getAdditionalWork().map((item) => (
                  <li key={item.slug}><a href={item.caseStudyHref}>{item.title}</a></li>
                ))}
              </ul>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
