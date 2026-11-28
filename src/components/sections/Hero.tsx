import { profile } from "@/data/profile";
import WordReveal from "../motion/WordReveal";
import SmartBtn from "../ui/SmartBtn";
import ParticleText from "./ParticleText";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="hero" className={styles.hero} aria-labelledby="hero-heading">
      <div className={`container ${styles.container}`}>
        <p className={styles.tag}>
          <span>Product &amp; UI/UX Designer</span>
          <span aria-hidden="true" className={styles.dot}>
            ·
          </span>
          <span>Agentic AI Workflow Orchestrator</span>
        </p>
        <h1 id="hero-heading" className={styles.headline}>
          <span className={styles.line}>
            <WordReveal text="Crafting End-to-End" />
          </span>
          <span className={styles.line}>
            <WordReveal text="Digital Products with" />
          </span>
          <span className={styles.line}>
            <WordReveal text="Design" />{" "}
            <span style={{ whiteSpace: "nowrap" }}>
              <ParticleText text="Precision" /> <WordReveal text="&" />
            </span>
          </span>
          <span className={styles.line}>
            <WordReveal text="Agentic AI." />
          </span>
        </h1>
        <div className={styles.bottom}>
          <p className={styles.sub}>
            <WordReveal text={profile.intro} />
          </p>
          <div className={styles.actions}>
            <SmartBtn href="#work" size="lg">
              Explore Work
            </SmartBtn>
            <a className={styles.textLink} href="#contact">
              Get in Touch
            </a>
          </div>
        </div>
        <div className={styles.caption}>
          <span>{profile.shortName} @ Pradea</span>
          <span className={styles.availabilityBadge}>
            <span className={styles.availabilityDot} aria-hidden="true" />
            <span>{profile.availabilityText}</span>
          </span>
          <span>Bogor, Indonesia · GMT+7</span>
        </div>
      </div>
    </section>
  );
}
