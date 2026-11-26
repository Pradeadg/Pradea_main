import { education } from "@/data/experience";
import ScrollReveal from "../motion/ScrollReveal";
import styles from "./Sections.module.css";

export default function Education() {
  return (
    <section
      id="education"
      className="section"
      aria-labelledby="education-heading"
    >
      <div className="container">
        <p className="eyebrow">Academic &amp; Certifications</p>
        <ScrollReveal>
          <div className="sectionHeading">
            <h2 id="education-heading">
              Verified Credentials
              <br />
              &amp; Academic Background
            </h2>
            <p>
              Formalized bootcamp rigor, continuous UX heuristic certifications,
              and multimedia foundational education.
            </p>
          </div>
        </ScrollReveal>
        <div className={styles.educationGrid}>
          {education.map((item, i) => (
            <ScrollReveal key={item.title} delay={i}>
              <article className={styles.educationCard}>
                <div className={styles.educationMeta}>
                  <span>{item.type}</span>
                  <span>{item.year}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.school}</p>
                <hr />
                <p className={styles.competencyLabel}>Mastered Competencies</p>
                <ul>
                  {item.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
