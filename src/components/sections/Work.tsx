"use client";

import { useState } from "react";
import { getVisibleWork, type WorkItem } from "@/data/work";
import ScrollReveal from "../motion/ScrollReveal";
import SmartBtn from "../ui/SmartBtn";
import ProjectModal from "../ProjectModal";
import WorkCard from "./WorkCard";
import WorkCursor from "./WorkCursor";
import styles from "./Work.module.css";

export default function Work() {
  const work = getVisibleWork();
  const [activeProject, setActiveProject] = useState<WorkItem | null>(null);

  return (
    <section id="work" className="section" aria-labelledby="work-heading">
      <div className="container">
        <p className="eyebrow">Selected Work</p>
        <ScrollReveal>
          <div className="sectionHeading">
            <h2 id="work-heading">
              Featured Case Studies
              <br />
              &amp; Digital Products
            </h2>
            <p>
              Selected digital products, SaaS workflows, and scalable design
              architecture.
            </p>
          </div>
        </ScrollReveal>
        {work.length ? (
          <div className={styles.list}>
            {work.map((item, index) => (
              <ScrollReveal slow key={item.slug}>
                <WorkCard
                  item={item}
                  index={index}
                  onSelect={setActiveProject}
                />
              </ScrollReveal>
            ))}
          </div>
        ) : (
          <ScrollReveal>
            <div className={styles.empty}>
              <div className={styles.emptyArt} aria-hidden="true">
                <div className={styles.arc} />
                <div className={styles.arc} />
                <div className={styles.arc} />
                <span className={styles.cross}>+</span>
              </div>
              <div className={styles.emptyCopy}>
                <span className="eyebrow">Initiate Collaboration</span>
                <h3>
                  Let’s Build Something
                  <br />
                  Extraordinary Together
                </h3>
                <p>For project inquiries, get in touch.</p>
                <SmartBtn href="#contact" variant="soft">
                  Get in Touch
                </SmartBtn>
              </div>
            </div>
          </ScrollReveal>
        )}
      </div>
      <WorkCursor />
      <ProjectModal
        project={activeProject}
        isOpen={Boolean(activeProject)}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
