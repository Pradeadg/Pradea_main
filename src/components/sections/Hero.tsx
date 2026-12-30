import { profile } from "@/data/profile";
import { MOVED_SECTION_LINKS } from "@/data/site";
import WordReveal from "../motion/WordReveal";
import SmartBtn from "../ui/SmartBtn";
import ParticleText from "./ParticleText";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={`container ${styles.container}`}>
        <p className={styles.tag}>{profile.name} · <span>{profile.role}</span></p>
        <h1
          id="hero-heading"
          className={styles.headline}
          aria-label={profile.headline}
        >
          <span aria-hidden="true">
            <span className={styles.line}>
              <WordReveal text="From user research" decorative />
            </span>{" "}
            <span className={styles.line}>
              <WordReveal text="to" decorative />{" "}
              <ParticleText text="shipped" />{" "}
              <WordReveal text="products." decorative />
            </span>
          </span>
        </h1>
        <div>
          <p className={styles.sub}>
            <WordReveal text={profile.hero.description} />
          </p>
          <p className={styles.experience}>{profile.hero.experience}</p>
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
            <a className={styles.textLink} href={MOVED_SECTION_LINKS.contact}>Contact</a>
          </div>
        </div>
        <div className={styles.caption}>
          <span className={styles.availabilityBadge}>
            <span className={styles.availabilityDot} aria-hidden="true" />
            <span>{profile.hero.availability}</span>
          </span>
          <span>
            {profile.eyebrowLeft} · {profile.locationShort}
          </span>
        </div>
      </div>
    </section>
  );
}
