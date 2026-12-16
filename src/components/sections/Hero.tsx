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
          <span>{profile.eyebrowLeft}</span>
          <span aria-hidden="true" className={styles.dot}>
            ·
          </span>
          <span>{profile.eyebrowRight}</span>
        </p>
        <h1
          id="hero-heading"
          className={styles.headline}
          aria-label={profile.headline}
        >
          <span className={styles.desktopHeadline} aria-hidden="true">
            <span className={styles.line}>
              <WordReveal text="From user research" decorative />
            </span>{" "}
            <span className={styles.line}>
              <WordReveal text="to" decorative />{" "}
              <ParticleText text="shipped" />{" "}
              <WordReveal text="products." decorative />
            </span>
          </span>
          <span className={styles.mobileHeadline} aria-hidden="true">{profile.headline}</span>
        </h1>
        <div className={styles.bottom}>
          <p className={styles.sub}>{profile.intro}</p>
          <div className={styles.actions}>
            <SmartBtn href="#work" size="lg">
              View Selected Work
            </SmartBtn>
            <a
              className={styles.textLink}
              href={profile.resume}
              download="Adam_Teja_CV_2026.pdf"
            >
              Download CV
            </a>
            <a className={styles.textLink} href="#contact">
              Get in Touch
            </a>
          </div>
        </div>
        <div className={styles.caption}>
          <span>{profile.name}</span>
          <span className={styles.availabilityBadge}>
            <span className={styles.availabilityDot} aria-hidden="true" />
            <span>{profile.availabilityText}</span>
          </span>
          <span>
            {profile.locationShort} · {profile.timezone}
          </span>
        </div>
      </div>
    </section>
  );
}
