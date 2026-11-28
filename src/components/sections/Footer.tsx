"use client";

import { usePathname } from "next/navigation";
import { profile } from "@/data/profile";
import { FEATURES } from "@/data/site";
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
            <span>
              <WordReveal text="Adam" />
            </span>
            <span>
              <WordReveal text="Teja" />
              <span className={styles.period}>.</span>
            </span>
          </p>
        </ScrollReveal>
        <div className={styles.top}>
          <p className={styles.tagline}>
            Pradea · Product &amp; UI/UX Designer
            <br />
            <span>Bogor, Indonesia</span>
          </p>
          <nav aria-label="Footer navigation">
            <a href={`${prefix}#about`}>About</a>
            <a href={`${prefix}#work`}>Work</a>
            <a href={`${prefix}#skills`}>Skills</a>
            <a href={`${prefix}#experience`}>Experience</a>
            {FEATURES.services && <a href={`${prefix}#services`}>Services</a>}
            <a href={`${prefix}#contact`}>Contact</a>
          </nav>
        </div>
        <div className={styles.bottom}>
          <p>
            © {new Date().getFullYear()} {profile.fullName}. All rights
            reserved.
          </p>
          <a href={`${prefix}#hero`}>Back to Top ↑</a>
        </div>
      </div>
    </footer>
  );
}
