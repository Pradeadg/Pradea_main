import Link from "next/link";
import type { CSSProperties } from "react";
import type { WorkItem } from "@/data/work";
import { profile } from "@/data/profile";
import ScrollReveal from "../motion/ScrollReveal";
import SmartBtn from "../ui/SmartBtn";
import styles from "./WorkDetail.module.css";

const PALETTE_ORDER = ["yellow", "violet", "green", "blue"] as const;

export default function WorkDetail({
  item,
  index,
  prevItem,
  nextItem,
}: {
  item: WorkItem;
  index: number;
  prevItem?: WorkItem | null;
  nextItem?: WorkItem | null;
}) {
  const palette = PALETTE_ORDER[index % PALETTE_ORDER.length];
  const accentStyle = {
    "--project-accent": `var(--color-${palette}-9)`,
  } as CSSProperties;
  const whatsappDiscussUrl = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(
    `Hi Adam, I'm interested in discussing a project similar to ${item.title}`,
  )}`;

  return (
    <article className={styles.page} style={accentStyle}>
      <header className={styles.cover}>
        <div className="container">
          <div className={styles.backRow}>
            <Link href="/#work" className={styles.backLink}>
              <span aria-hidden="true">←</span> Back to Selected Work
            </Link>
          </div>
          <div className={styles.heroGrid}>
            <div className={styles.heroLeft}>
              <span className={styles.eyebrowMeta}>
                Case Study {String(index + 1).padStart(2, "0")} · {item.category}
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
                <div className={styles.metaItem}>
                  <dt className={styles.metaLabel}>Client / Context</dt>
                  <dd className={styles.metaValue}>{item.clientOrContext}</dd>
                </div>
                <div className={styles.metaItem}>
                  <dt className={styles.metaLabel}>Timeline</dt>
                  <dd className={styles.metaValue}>{item.period}</dd>
                </div>
                <div className={styles.metaItem}>
                  <dt className={styles.metaLabel}>Discipline</dt>
                  <dd className={styles.metaValue}>{item.category}</dd>
                </div>
                <div className={styles.metaItem}>
                  <dt className={styles.metaLabel}>Headline Outcome</dt>
                  <dd className={styles.metaValue}>{item.outcome}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </header>

      <section className={styles.coverMedia} aria-label={`${item.title} preview`}>
        <div className="container">
          <div className={styles.coverImg}>
            {item.media.kind === "image" ? (
              <img src={item.media.ref} alt={item.title} />
            ) : item.media.kind === "video" ? (
              <video muted loop playsInline controls aria-label={item.title}>
                {item.media.mobileRef && (
                  <source src={item.media.mobileRef} media="(max-width:768px)" />
                )}
                <source src={item.media.ref} />
              </video>
            ) : (
              <div className={styles.mockup}>
                <div className={styles.mockupTop}>
                  <span className={styles.mockupIndex}>
                    {String(index + 1).padStart(2, "0")} / {item.category}
                  </span>
                  <span className={styles.mockupMeta}>
                    {item.period} · {item.deliverables.length} Deliverables
                  </span>
                </div>
                <div className={styles.mockupCenter}>
                  <span className={styles.mockupClient}>
                    {item.clientOrContext}
                  </span>
                  <strong className={styles.mockupHeadline}>
                    {item.overview}
                  </strong>
                </div>
                <div className={styles.mockupMetrics}>
                  {item.metrics.map((metric) => (
                    <div key={metric.label} className={styles.mockupMetric}>
                      <span className={styles.mockupMetricVal}>
                        {metric.value}
                      </span>
                      <span className={styles.mockupMetricLbl}>
                        {metric.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <hr className={styles.divider} />

      <div className={styles.article}>
        <div className="container">
          <div className={styles.articleLayout}>
            <aside className={styles.tocCol} aria-label="Case study sections">
              <span className={styles.tocLabel}>Contents</span>
              <a href="#problem" className={styles.tocLink}>
                01. The Challenge
              </a>
              <a href="#solution" className={styles.tocLink}>
                02. Design Solution
              </a>
              <a href="#outcomes" className={styles.tocLink}>
                03. Measurable Impact
              </a>
              <a href="#capabilities" className={styles.tocLink}>
                04. Key Capabilities
              </a>
              <a href="#deliverables" className={styles.tocLink}>
                05. Deliverables
              </a>
            </aside>

            <div>
              <ScrollReveal>
                <section id="problem" className={styles.section}>
                  <h2 className={styles.sectionTitle}>The Challenge</h2>
                  <p className={styles.sectionBody}>{item.problem}</p>
                </section>
              </ScrollReveal>

              <ScrollReveal>
                <section id="solution" className={styles.section}>
                  <h2 className={styles.sectionTitle}>Design Solution</h2>
                  <p className={styles.sectionBody}>{item.solution}</p>
                </section>
              </ScrollReveal>

              <ScrollReveal>
                <section id="outcomes" className={styles.section}>
                  <h2 className={styles.sectionTitle}>Measurable Impact</h2>
                  <div className={styles.outcomesStack}>
                    {item.metrics.map((metric) => (
                      <div key={metric.label} className={styles.outcomeItem}>
                        <span className={styles.kpiMetric}>{metric.value}</span>
                        <span className={styles.outcomeLabel}>
                          {metric.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              </ScrollReveal>

              <ScrollReveal>
                <section id="capabilities" className={styles.section}>
                  <h2 className={styles.sectionTitle}>Key Capabilities</h2>
                  <div className={styles.featuresGrid}>
                    {item.features.map((feat) => (
                      <div key={feat.title} className={styles.featureCard}>
                        <h3 className={styles.featureTitle}>{feat.title}</h3>
                        <p className={styles.featureDesc}>{feat.description}</p>
                      </div>
                    ))}
                  </div>
                </section>
              </ScrollReveal>

              <ScrollReveal>
                <section id="deliverables" className={styles.section}>
                  <h2 className={styles.sectionTitle}>Deliverables</h2>
                  <ul className={styles.deliverablesList}>
                    {item.deliverables.map((deliv) => (
                      <li key={deliv} className={styles.deliverableItem}>
                        {deliv}
                      </li>
                    ))}
                  </ul>
                  <div className={styles.actionsRow}>
                    <SmartBtn href={whatsappDiscussUrl} variant="solid">
                      Discuss a similar project
                    </SmartBtn>
                    {item.prototypeLink && (
                      <SmartBtn href={item.prototypeLink} variant="soft">
                        Open Interactive Prototype
                      </SmartBtn>
                    )}
                    {item.figmaMockupUrl && (
                      <SmartBtn href={item.figmaMockupUrl} variant="soft">
                        View Figma File
                      </SmartBtn>
                    )}
                  </div>
                </section>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </div>

      <hr className={styles.divider} />

      <section className={styles.backSection} aria-label="More case studies">
        <div className="container">
          <div className={styles.projectNav}>
            {prevItem ? (
              <Link
                href={prevItem.caseStudyHref ?? `/work/${prevItem.slug}`}
                className={styles.projectNavItem}
              >
                <span className={styles.projectNavLabel}>
                  ← Previous Project
                </span>
                <span className={styles.projectNavTitle}>{prevItem.title}</span>
              </Link>
            ) : (
              <div />
            )}
            {nextItem ? (
              <Link
                href={nextItem.caseStudyHref ?? `/work/${nextItem.slug}`}
                className={`${styles.projectNavItem} ${styles.projectNavItemNext}`}
              >
                <span className={styles.projectNavLabel}>Next Project →</span>
                <span className={styles.projectNavTitle}>{nextItem.title}</span>
              </Link>
            ) : (
              <div />
            )}
          </div>

          <div className={styles.bottomCta}>
            <Link href="/#work" className={styles.backLink}>
              <span aria-hidden="true">←</span> Back to all selected work
            </Link>
            <SmartBtn href="/#contact" variant="soft">
              Start a conversation
            </SmartBtn>
          </div>
        </div>
      </section>
    </article>
  );
}
