import { profile } from "@/data/profile";
import ScrollReveal from "../motion/ScrollReveal";
import SmartBtn from "../ui/SmartBtn";
import { Spark } from "../ui/Icons";
import styles from "./Sections.module.css";

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container">
        <p className="eyebrow">About</p>
        <div className={styles.aboutGrid}>
          <ScrollReveal>
            <h2 id="about-heading" className={styles.aboutTitle}>
              {profile.aboutTitle}
            </h2>
            <blockquote className={styles.quote}>
              {profile.philosophy}
            </blockquote>
            <p className={styles.bio}>{profile.bio}</p>
            <p className={styles.bio} style={{ marginTop: "20px" }}>
              {profile.aiCraftBio}
            </p>
            <div className={styles.aboutActions}>
              <SmartBtn href="#contact" variant="soft">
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
              {profile.photo ? (
                <div className={styles.photoFrame}>
                  <img
                    src={profile.photo}
                    alt={`${profile.shortName} (${profile.brand}) — ${profile.role}`}
                    width="280"
                    height="350"
                  />
                </div>
              ) : (
                <div
                  className={styles.identityArt}
                  role="img"
                  aria-label="Adam Teja typographic monogram"
                >
                  <Spark />
                  <span className={styles.monogram}>
                    at<span>.</span>
                  </span>
                  <span className={styles.identityCaption}>
                    ADAM TEJA
                    <br />
                    PRADEA
                  </span>
                </div>
              )}
            </div>
            <p className={styles.photoCaption}>
              {profile.shortName} · {profile.location}
            </p>
          </ScrollReveal>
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
