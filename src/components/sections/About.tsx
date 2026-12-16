import { profile } from "@/data/profile";
import { LINKS } from "@/data/site";
import ScrollReveal from "../motion/ScrollReveal";
import SmartBtn from "../ui/SmartBtn";
import styles from "./Sections.module.css";

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container">
        <p className="eyebrow">About</p>
        <div className={styles.aboutGrid}>
          <ScrollReveal>
            <h1 id="about-heading" className={styles.aboutTitle}>
              {profile.aboutTitle}
            </h1>
            <p className={styles.quote}>{profile.aboutClosingCta}</p>
            <div className={styles.aboutActions}>
              <SmartBtn href={LINKS.contact} variant="soft">
                Let’s Connect
              </SmartBtn>
              {profile.resume && (
                <a
                  href={profile.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.resumeLink}
                >
                  Resume / CV
                </a>
              )}
            </div>
          </ScrollReveal>
          <ScrollReveal direction="fromRight">
            <div className={styles.photoStack}>
              <div className={styles.photoFrame}>
                <img
                  src={profile.photo}
                  alt={profile.photoAlt}
                  width="280"
                  height="350"
                />
              </div>
            </div>
            <p className={styles.photoCaption}>
              {profile.name} · {profile.location} · {profile.timezone}
            </p>
          </ScrollReveal>
        </div>
        <div className={`${styles.bio} ${styles.profileBio}`}>
          {profile.bioParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <a href={profile.behance}>Behance</a>
        </div>
        <ScrollReveal>
          <div className={styles.stats}>
            {profile.stats.map((stat) => (
              <div key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
                <small>{stat.detail}</small>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
