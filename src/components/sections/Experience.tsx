import { LINKS } from "@/data/site";
import { experience } from "@/data/experience";
import { PROFILE_EXPERIENCE } from "@/data/profile";
import ScrollReveal from "../motion/ScrollReveal";
import SmartBtn from "../ui/SmartBtn";
import { Spark } from "../ui/Icons";
import styles from "./Sections.module.css";

export default function Experience({ summary = false }: { summary?: boolean }) {
  const jobs = summary ? experience.slice(0, 2) : experience;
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
          {jobs.map((job, i) => (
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
                  <details open={!summary && i === 0}>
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
        {summary && (
          <ScrollReveal>
            <SmartBtn href={LINKS.career} variant="soft">View full experience</SmartBtn>
          </ScrollReveal>
        )}
      </div>
    </section>
  );
}
