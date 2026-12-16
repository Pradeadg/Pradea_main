"use client";

import { profile } from "@/data/profile";
import { FEATURES, LINKS } from "@/data/site";
import ScrollReveal from "../motion/ScrollReveal";
import WordReveal from "../motion/WordReveal";
import styles from "./Footer.module.css";

export default function Footer() {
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
            <a href={LINKS.work}>Work</a>
            <a href={LINKS.about}>About</a>
            <a href={LINKS.skills}>Skills</a>
            <a href={LINKS.education}>Credentials</a>
            <a href={LINKS.experience}>Experience</a>
            {FEATURES.services && <a href={LINKS.services}>Services</a>}
            <a href={LINKS.contact}>Contact</a>
          </nav>
        </div>
        <div className={styles.bottom}>
          <p>© 2026 {profile.name}. All rights reserved.</p>
          <a href="#main-content">Back to Top ↑</a>
        </div>
      </div>
    </footer>
  );
}
