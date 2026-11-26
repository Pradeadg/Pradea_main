import { profile } from "@/data/profile";
import { FEATURES } from "@/data/site";
import ScrollReveal from "../motion/ScrollReveal";
import WordReveal from "../motion/WordReveal";
import styles from "./Footer.module.css";

export default function Footer() {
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
            <a href="#about">About</a>
            <a href="#work">Work</a>
            <a href="#skills">Skills</a>
            <a href="#experience">Experience</a>
            {FEATURES.services && <a href="#services">Services</a>}
            <a href="#contact">Contact</a>
          </nav>
        </div>
        <div className={styles.bottom}>
          <p>
            © {new Date().getFullYear()} {profile.fullName}. All rights
            reserved.
          </p>
          <a href="#hero">Back to Top ↑</a>
        </div>
      </div>
    </footer>
  );
}
