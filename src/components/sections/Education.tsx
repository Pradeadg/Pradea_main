import {
  education,
  LINKEDIN_CREDENTIALS_URL,
  type CredentialGroup,
} from "@/data/experience";
import ScrollReveal from "../motion/ScrollReveal";
import { Arrow } from "../ui/Icons";
import styles from "./Sections.module.css";

const GROUPS: readonly CredentialGroup[] = [
  "Featured",
  "Design & Product",
  "Build & AI",
  "Digdaya x Hackathon",
  "Foundation",
];

export default function Education() {
  return (
    <section
      id="education"
      className="section"
      aria-labelledby="education-heading"
    >
      <div className="container">
        <p className="eyebrow">Education &amp; Certifications</p>
        <ScrollReveal>
          <div className="sectionHeading">
            <h2 id="education-heading">
              Formal training in UI/UX, plus recent work in AI-assisted and
              front-end development
            </h2>
            <p>
              Credentials from Rakamin Academy, Digdaya x Bank Indonesia,
              Dicoding Indonesia, and SMK Amaliah 1.
            </p>
          </div>
        </ScrollReveal>
        <div className={styles.credentialGroups}>
          {GROUPS.map((groupName) => {
            const items = education.filter((item) =>
              item.group === groupName &&
              !["cred-dicoding-pm", "cred-dicoding-genai", "cred-dicoding-dl", "cred-digdaya-essential"].includes(item.id)
            );
            if (!items.length) return null;
            return (
              <div key={groupName} className={styles.credentialGroupBlock}>
                <h3 className={styles.credentialGroupLabel}>{groupName}</h3>
                <div
                  className={
                    items.length === 1
                      ? `${styles.educationGrid} ${styles.educationGridSingle}`
                      : styles.educationGrid
                  }
                >
                  {items.map((item, i) => (
                    <ScrollReveal key={item.id} delay={i % 3}>
                      <article
                        className={
                          item.featured
                            ? `${styles.educationCard} ${styles.educationCardFeatured}`
                            : styles.educationCard
                        }
                      >
                        <div className={styles.educationMeta}>
                          <span>{item.type}</span>
                          <span>{item.year}</span>
                        </div>
                        <h4>{item.title}</h4>
                        <p>{item.school}</p>
                        {item.subtitle && (
                          <p className={styles.credentialSubtitle}>
                            {item.subtitle}
                          </p>
                        )}
                        <hr />
                        {item.credentialId && (
                          <p className={styles.credentialId}>
                            Credential ID: <span>{item.credentialId}</span>
                            {item.secondaryCredentialId && (
                              <>
                                {" "}
                                · Completion:{" "}
                                <span>{item.secondaryCredentialId}</span>
                              </>
                            )}
                          </p>
                        )}
                        <p className={styles.competencyLabel}>Credentials</p>
                        <ul>
                          {item.skills.map((skill) => (
                            <li key={skill}>{skill}</li>
                          ))}
                        </ul>
                        {item.verifyUrl && (
                          <div className={styles.credentialActions}>
                            <a
                              href={item.verifyUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={styles.credentialVerifyLink}
                            >
                              Verify credential <Arrow />
                            </a>
                          </div>
                        )}
                      </article>
                    </ScrollReveal>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
        <ScrollReveal>
          <div className={styles.credentialsFooter}>
            <a
              href={LINKEDIN_CREDENTIALS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.linkedinCredentialsLink}
            >
              View all credentials on LinkedIn <Arrow />
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
