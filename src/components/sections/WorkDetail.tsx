import Link from "next/link";
import type { CSSProperties } from "react";
import type { WorkItem } from "@/data/work";
import { profile } from "@/data/profile";
import ScrollReveal from "../motion/ScrollReveal";
import SmartBtn from "../ui/SmartBtn";
import AnvieoProductMockups from "./AnvieoProductMockups";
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
                <div className={styles.metaItem}>
                  <dt className={styles.metaLabel}>
                    {item.status ? "Status" : "Headline Outcome"}
                  </dt>
                  <dd className={styles.metaValue}>
                    {item.status ?? item.outcome}
                  </dd>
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
            ) : item.media.ref === "anvieo" ? (
              // TODO(verify): swap with final Figma exports when ready
              <div className={styles.anvieoCover}>
                <div className={styles.anvieoCoverLeft}>
                  <div className={styles.anvieoCoverTop}>
                    <span className={styles.anvieoCoverBrand}>
                      <img
                        src="/projects/anvieo/anvieo-mark-light.png"
                        alt="Anvieo light brand mark on dark workspace header"
                        width={28}
                        height={28}
                        className={styles.anvieoCoverLogo}
                      />
                      <span>Anvieo Workspace</span>
                    </span>
                    <span className={styles.anvieoLightChip}>
                      <img
                        src="/projects/anvieo/anvieo-mark-dark.png"
                        alt="Anvieo dark brand mark on light badge"
                        width={18}
                        height={18}
                        className={styles.anvieoCoverLogoSm}
                      />
                      <span>Dual-Track ERP + GARDA AI</span>
                    </span>
                  </div>

                  <div className={styles.anvieoCoverCenter}>
                    <span className={styles.mockupClient}>
                      {item.clientOrContext}
                    </span>
                    <strong className={styles.anvieoCoverHeadline}>
                      Calm operational visibility for Indonesian MSMEs—without
                      ERP bloat.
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

                <div className={styles.anvieoCoverRight}>
                  <img
                    src="/projects/anvieo/anvieo-msme-couple.png"
                    alt="Indonesian MSME business owners collaborating on a tablet using Anvieo"
                    width={1281}
                    height={1228}
                    className={styles.anvieoCoverCouple}
                  />
                </div>
              </div>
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
          {item.caseStudy ? (
            <div className={styles.articleLayout}>
              <aside className={styles.tocCol} aria-label="Case study sections">
                <span className={styles.tocLabel}>Case Study 01–11</span>
                <a href="#overview" className={styles.tocLink}>
                  01. Overview
                </a>
                <a href="#challenge" className={styles.tocLink}>
                  02. The Challenge
                </a>
                <a href="#discovery" className={styles.tocLink}>
                  03. Discovery
                </a>
                <a href="#insight" className={styles.tocLink}>
                  04. Core Insight
                </a>
                <a href="#findings-hypotheses" className={styles.tocLink}>
                  05. Findings vs. Hypotheses
                </a>
                <a href="#exploration" className={styles.tocLink}>
                  06. Exploration
                </a>
                <a href="#decisions" className={styles.tocLink}>
                  07. Design Decisions
                </a>
                <a href="#solution" className={styles.tocLink}>
                  08. The Solution
                </a>
                <a href="#status" className={styles.tocLink}>
                  09. Current Status
                </a>
                <a href="#next-steps" className={styles.tocLink}>
                  10. Next Steps
                </a>
                <a href="#takeaway" className={styles.tocLink}>
                  11. Key Takeaway
                </a>
              </aside>

              <div>
                <ScrollReveal>
                  <section id="overview" className={styles.section}>
                    <span className={styles.sectionStep}>01 — Overview</span>
                    <h2 className={styles.sectionTitle}>
                      {item.caseStudy.overview.heading}
                    </h2>
                    <p className={styles.sectionLead}>
                      {item.caseStudy.overview.lead}
                    </p>
                    <p className={styles.sectionBody}>
                      {item.caseStudy.overview.body}
                    </p>
                  </section>
                </ScrollReveal>

                <ScrollReveal>
                  <section id="challenge" className={styles.section}>
                    <span className={styles.sectionStep}>
                      02 — The Challenge
                    </span>
                    <h2 className={styles.sectionTitle}>
                      {item.caseStudy.challenge.heading}
                    </h2>
                    <p className={styles.sectionLead}>
                      {item.caseStudy.challenge.lead}
                    </p>
                    <p className={styles.sectionBody}>
                      {item.caseStudy.challenge.body}
                    </p>
                    <div className={styles.macroStatCard}>
                      <strong className={styles.macroStatVal}>
                        {item.caseStudy.challenge.macroStat.value}
                      </strong>
                      <span className={styles.macroStatLbl}>
                        {item.caseStudy.challenge.macroStat.label}
                      </span>
                      <span className={styles.macroStatSrc}>
                        Source: {item.caseStudy.challenge.macroStat.source}
                      </span>
                    </div>
                  </section>
                </ScrollReveal>

                <ScrollReveal>
                  <section id="discovery" className={styles.section}>
                    <span className={styles.sectionStep}>03 — Discovery</span>
                    <h2 className={styles.sectionTitle}>
                      {item.caseStudy.discovery.heading}
                    </h2>
                    <div className={styles.numberedList}>
                      {item.caseStudy.discovery.items.map((disc) => (
                        <div key={disc.number} className={styles.numberedCard}>
                          <span className={styles.cardNum}>{disc.number}</span>
                          <div>
                            <h3 className={styles.featureTitle}>{disc.title}</h3>
                            <p className={styles.featureDesc}>
                              {disc.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                </ScrollReveal>

                <ScrollReveal>
                  <section id="insight" className={styles.section}>
                    <span className={styles.sectionStep}>
                      04 — {item.caseStudy.coreInsight.heading}
                    </span>
                    <blockquote className={styles.quoteBlock}>
                      “{item.caseStudy.coreInsight.quote}”
                    </blockquote>
                  </section>
                </ScrollReveal>

                <ScrollReveal>
                  <section id="findings-hypotheses" className={styles.section}>
                    <span className={styles.sectionStep}>
                      05 — Findings vs. Hypotheses
                    </span>
                    <h2 className={styles.sectionTitle}>
                      {item.caseStudy.findingsVsHypotheses.heading}
                    </h2>
                    <div className={styles.compareGrid}>
                      <div className={styles.compareCard}>
                        <h3 className={styles.compareHeading}>
                          Validated Findings
                        </h3>
                        <ul className={styles.bulletList}>
                          {item.caseStudy.findingsVsHypotheses.findings.map(
                            (finding) => (
                              <li key={finding}>{finding}</li>
                            ),
                          )}
                        </ul>
                      </div>
                      <div className={styles.compareCard}>
                        <h3 className={styles.compareHeading}>
                          Working Hypotheses
                        </h3>
                        <ul className={styles.bulletList}>
                          {item.caseStudy.findingsVsHypotheses.hypotheses.map(
                            (hyp) => (
                              <li key={hyp}>{hyp}</li>
                            ),
                          )}
                        </ul>
                      </div>
                    </div>
                  </section>
                </ScrollReveal>

                <ScrollReveal>
                  <section id="exploration" className={styles.section}>
                    <span className={styles.sectionStep}>06 — Exploration</span>
                    <h2 className={styles.sectionTitle}>
                      {item.caseStudy.exploration.heading}
                    </h2>
                    <div className={styles.explorationGrid}>
                      {item.caseStudy.exploration.items.map((exp) => (
                        <div key={exp.number} className={styles.featureCard}>
                          <span className={styles.cardNum}>{exp.number}</span>
                          <h3 className={styles.featureTitle}>{exp.title}</h3>
                          <p className={styles.featureDesc}>{exp.summary}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                </ScrollReveal>

                <ScrollReveal>
                  <section id="decisions" className={styles.section}>
                    <span className={styles.sectionStep}>
                      07 — Design Decisions
                    </span>
                    <h2 className={styles.sectionTitle}>
                      {item.caseStudy.designDecisions.heading}
                    </h2>
                    <div className={styles.decisionsList}>
                      {item.caseStudy.designDecisions.pairs.map((pair) => (
                        <div key={pair.number} className={styles.decisionCard}>
                          <span className={styles.cardNum}>{pair.number}</span>
                          <div className={styles.decisionGrid}>
                            <div>
                              <span className={styles.decisionLbl}>Problem</span>
                              <p className={styles.decisionText}>
                                {pair.problem}
                              </p>
                            </div>
                            <div>
                              <span className={styles.decisionLblAccent}>
                                Design Response
                              </span>
                              <p className={styles.decisionText}>
                                {pair.response}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                </ScrollReveal>

                <ScrollReveal>
                  <section id="solution" className={styles.section}>
                    <span className={styles.sectionStep}>08 — The Solution</span>
                    <h2 className={styles.sectionTitle}>
                      {item.caseStudy.solution.heading}
                    </h2>
                    <p className={styles.sectionLead}>
                      {item.caseStudy.solution.lead}
                    </p>
                    <div className={styles.compareGrid}>
                      {item.caseStudy.solution.tracks.map((track) => (
                        <div key={track.title} className={styles.featureCard}>
                          <span className={styles.trackTag}>{track.label}</span>
                          <h3 className={styles.featureTitle}>{track.title}</h3>
                          <p className={styles.featureDesc}>
                            {track.description}
                          </p>
                        </div>
                      ))}
                    </div>
                    <p className={styles.collabNote}>
                      {item.caseStudy.solution.engineeringCollaboration}
                    </p>

                    <AnvieoProductMockups />
                  </section>
                </ScrollReveal>

                <ScrollReveal>
                  <section id="status" className={styles.section}>
                    <span className={styles.sectionStep}>
                      09 — Current Status
                    </span>
                    <h2 className={styles.sectionTitle}>
                      {item.caseStudy.currentStatus.heading}
                    </h2>
                    <div className={styles.statusBox}>
                      <span className={styles.statusPill}>
                        {item.caseStudy.currentStatus.statusBadge}
                      </span>
                      <p className={styles.sectionBody}>
                        {item.caseStudy.currentStatus.body}
                      </p>
                    </div>
                  </section>
                </ScrollReveal>

                <ScrollReveal>
                  <section id="next-steps" className={styles.section}>
                    <span className={styles.sectionStep}>
                      10 — Next Steps to Validate
                    </span>
                    <h2 className={styles.sectionTitle}>
                      {item.caseStudy.nextSteps.heading}
                    </h2>
                    <div className={styles.numberedList}>
                      {item.caseStudy.nextSteps.items.map((step) => (
                        <div key={step.number} className={styles.numberedCard}>
                          <span className={styles.cardNum}>{step.number}</span>
                          <div>
                            <h3 className={styles.featureTitle}>{step.title}</h3>
                            <p className={styles.featureDesc}>
                              {step.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                </ScrollReveal>

                <ScrollReveal>
                  <section id="takeaway" className={styles.section}>
                    <span className={styles.sectionStep}>
                      11 — {item.caseStudy.keyTakeaway.heading}
                    </span>
                    <blockquote className={styles.quoteBlock}>
                      “{item.caseStudy.keyTakeaway.quote}”
                    </blockquote>
                    <div className={styles.actionsRow}>
                      <SmartBtn href={whatsappDiscussUrl} variant="solid">
                        Discuss a similar project
                      </SmartBtn>
                    </div>
                  </section>
                </ScrollReveal>
              </div>
            </div>
          ) : (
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
          )}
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
