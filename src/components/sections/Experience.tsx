import { experience } from "@/data/experience";
import { PROFILE_EXPERIENCE } from "@/data/profile";
import { LINKS } from "@/data/site";
import ScrollReveal from "../motion/ScrollReveal";
import { Spark } from "../ui/Icons";
import styles from "./Sections.module.css";

export function ExperienceSummary() {
  return (
    <section id="experience" className={`section ${styles.scanSection}`} aria-labelledby="experience-heading">
      <div className="container">
        <p className="eyebrow">Experience</p>
        <h2 id="experience-heading" className={styles.aboutTitle}>7+ years in creative design</h2>
        <p className={styles.bio}>From print production to product design, with a focus on UI/UX since 2024.</p>
        <ul className={styles.compactList}>
          {experience.slice(0, 2).map((job) => (
            <li key={job.company}>
              <strong>{job.role} · {job.company}</strong> <span>{job.dates}</span>
            </li>
          ))}
        </ul>
        <a href={LINKS.career} className={styles.resumeLink}>View full experience</a>
      </div>
    </section>
  );
}

export default function Experience() {
  return (
    <section
      id="experience"
      className="section"
      aria-labelledby="experience-heading"
    >
      <div className="container">
        <p className="eyebrow">
          Career Journey · {PROFILE_EXPERIENCE.careerPeriod}
        </p>
        <ScrollReveal>
          <div className="sectionHeading">
            <h2 id="experience-heading">7+ years in creative design</h2>
            <p>
              From print production to product design, and now building my own
              products.
            </p>
          </div>
        </ScrollReveal>
        <div className={styles.experienceList}>
          {experience.map((job, i) => (
            <ScrollReveal key={`${job.company}-${job.dates}`}>
              <article className={styles.experienceCard}>
                <div className={styles.jobMeta}>
                  <span className={styles.roundIcon} aria-hidden="true">
                    <Spark />
                  </span>
                  <p>{job.dates}</p>
                  <span>
                    {job.employmentType} · {job.location}
                  </span>
                </div>
                <div className={styles.jobBody}>
                  <h3>{job.role}</h3>
                  <p className={styles.company}>{job.company}</p>
                  <p>{job.description}</p>
                  <ul className={styles.toolTags}>
                    {job.tools.map((tool) => (
                      <li key={tool}>{tool}</li>
                    ))}
                  </ul>
                  <details open={i === 0}>
                    <summary>
                      Key Responsibilities &amp; Outcomes
                      <span aria-hidden="true">+</span>
                    </summary>
                    <ul className={styles.outcomes}>
                      {job.outcomes.map((outcome) => (
                        <li key={outcome}>{outcome}</li>
                      ))}
                    </ul>
                  </details>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
