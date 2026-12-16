import { LINKS } from "@/data/site";
import type { WorkItem } from "@/data/work";
import styles from "./CaseStudyHero.module.css";

export default function CaseStudyHero({
  item,
  index,
}: {
  item: WorkItem;
  index: number;
}) {
  return (
    <header className={styles.cover}>
      <div className={`container ${styles.hero}`}>
        <div className={styles.backRow}>
          <a href={LINKS.work} className={styles.backLink}>
            <span aria-hidden="true">←</span> Back to Selected Work
          </a>
        </div>

        {item.media.kind !== "mockup" && <section
          className={styles.coverContainer}
          data-cover-container
          aria-label={`${item.title} preview`}
        >
          <div
            className={styles.coverImg}
            data-cover-img
            data-case-study-cover
          >
            {item.media.kind === "image" ? (
              <img
                src={item.media.ref}
                alt={
                  item.slug === "credit-risk-management"
                    ? "Credit Risk Management Dashboard Risk Overview UI showing Total Exposure, High Risk Cases, Risk Score, and AI Confidence"
                    : item.title
                }
              />
            ) : item.media.kind === "video" ? (
              <video muted loop playsInline controls aria-label={item.title}>
                {item.media.mobileRef && (
                  <source
                    src={item.media.mobileRef}
                    media="(max-width:768px)"
                  />
                )}
                <source src={item.media.ref} />
              </video>
            ) : null}
          </div>
        </section>}

        <div className={styles.heroGrid}>
          <div className={styles.heroLeft}>
            <span className={styles.eyebrowMeta}>
              {item.slug === "credit-risk-management"
                ? "Concept Case Study"
                : "Case Study"}{" "}
              {String(index + 1).padStart(2, "0")} · {item.category}
            </span>
            <h1 className={styles.title}>{item.title}</h1>
            <div className={styles.tags}>
              {item.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className={styles.heroRight}>
            <div className={styles.heroRightText}>
              <p className={styles.description}>{item.tagline}</p>
              <p className={styles.summary}>{item.overview}</p>
            </div>

            <dl className={styles.meta}>
              {item.role ? (
                <div className={styles.metaItem}>
                  <dt className={styles.metaLabel}>Role</dt>
                  <dd className={styles.metaValue}>
                    {item.role}
                    {item.roleScope ? (
                      <span className={styles.metaSub}>{item.roleScope}</span>
                    ) : null}
                  </dd>
                </div>
              ) : (
                <div className={styles.metaItem}>
                  <dt className={styles.metaLabel}>Client / Context</dt>
                  <dd className={styles.metaValue}>{item.clientOrContext}</dd>
                </div>
              )}

              <div className={styles.metaItem}>
                <dt className={styles.metaLabel}>Timeline</dt>
                <dd className={styles.metaValue}>{item.period}</dd>
              </div>

              <div className={styles.metaItem}>
                <dt className={styles.metaLabel}>
                  {item.role ? "Context" : "Discipline"}
                </dt>
                <dd className={styles.metaValue}>
                  {item.role ? item.clientOrContext : item.category}
                </dd>
              </div>

              {(item.status || item.metrics.length > 0) && <div className={styles.metaItem}>
                <dt className={styles.metaLabel}>
                  {item.status ? "Status" : "Headline Outcome"}
                </dt>
                <dd className={styles.metaValue}>
                  {item.status ?? item.outcome}
                </dd>
              </div>}
            </dl>
          </div>
        </div>
      </div>
    </header>
  );
}
