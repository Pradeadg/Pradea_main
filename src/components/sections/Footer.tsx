"use client";

import { usePathname } from "next/navigation";
import { profile } from "@/data/profile";
import { FEATURES, MOVED_SECTION_LINKS } from "@/data/site";
import ScrollReveal from "../motion/ScrollReveal";
import WordReveal from "../motion/WordReveal";
import styles from "./Footer.module.css";

export default function Footer() {
  const pathname = usePathname();
  const prefix = pathname === "/" ? "" : "/";

  return (
    <footer className={styles.footer}>
      <div className="container">
        <ScrollReveal>
          <p className={styles.bigName}>
            <span className="sr-only">{profile.name}.</span>
            <span aria-hidden="true" className={styles.bigNameWords}>
              <span>
                <WordReveal text="Adam" decorative />
              </span>{" "}
              <span>
                <WordReveal text="Teja" decorative />
              </span>{" "}
              <span>
                <WordReveal text="Diwangsa" decorative />
                <span className={styles.period}>.</span>
              </span>
            </span>
          </p>
        </ScrollReveal>
        <div className={styles.top}>
          <p className={styles.tagline}>
            {profile.name} · {profile.role}
            <br />
            <span>{profile.locationShort}</span>
          </p>
          <nav aria-label="Footer navigation">
            <a href={`${prefix}#work`}>Work</a>
            <a href={MOVED_SECTION_LINKS.about}>About</a>
            <a href={MOVED_SECTION_LINKS.skills}>Skills</a>
            <a href={`${prefix}#experience`}>Experience</a>
            {FEATURES.services && <a href={MOVED_SECTION_LINKS.services}>Services</a>}
            <a href={MOVED_SECTION_LINKS.contact}>Contact</a>
          </nav>
        </div>
        <div className={styles.bottom}>
          <p>© 2026 {profile.name}. All rights reserved.</p>
          <a href={`${prefix}#hero`}>Back to Top ↑</a>
        </div>
      </div>
    </footer>
  );
}
