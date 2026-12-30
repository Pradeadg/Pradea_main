import { experience } from "@/data/experience";
import { PROFILE_EXPERIENCE } from "@/data/profile";
import ScrollReveal from "../motion/ScrollReveal";
import styles from "./Sections.module.css";

function jobs(entries: typeof experience) {
  return entries.map((job) => (
    <details className={styles.job} key={`${job.company}-${job.dates}`}>
      <summary>
        <span><strong>{job.role}</strong>{job.company}</span>
        <span>{job.dates}<small>{job.employmentType}</small></span>
        <span aria-hidden="true">+</span>
      </summary>
      <div className={styles.jobBody}>
        <p>{job.location}</p>
        <p>{job.description}</p>
        <h3>Key Responsibilities &amp; Outcomes</h3>
        <ul className={styles.outcomes}>
          {job.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}
        </ul>
        <ul className={styles.toolTags}>
          {job.tools.map((tool) => <li key={tool}>{tool}</li>)}
        </ul>
      </div>
    </details>
  ));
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
          {jobs(experience.slice(0, 3))}
          <details className={styles.job}>
            <summary>
              <strong>Earlier Design Experience ({experience.length - 3})</strong>
              <span>2018 – 2024</span>
              <span aria-hidden="true">+</span>
            </summary>
            {jobs(experience.slice(3))}
          </details>
        </div>
      </div>
    </section>
  );
}
