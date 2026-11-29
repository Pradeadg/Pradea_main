import type { CSSProperties } from "react";
import type { WorkItem } from "@/data/work";
import ScrollReveal from "../motion/ScrollReveal";
import SmartBtn from "../ui/SmartBtn";
import CaseStudyHero from "./CaseStudyHero";
import NextProject from "./NextProject";
import QuickServiceCta from "./QuickServiceCta";
import ResearchQuote from "./ResearchQuote";
import RevealSection from "./RevealSection";
import TableOfContents, { type TocItem } from "./TableOfContents";
import proseStyles from "./Prose.module.css";
import styles from "./CaseStudyLayout.module.css";

interface PlaceholderSlot {
  id: string;
  caption: string;
}

const ANVIEO_PLACEHOLDER_SLOTS: PlaceholderSlot[] = [
  {
    id: "anvieo-dynamic-ui",
    caption: "Track A & Track B — HR-First SaaS & Managed-Service Workspace",
  },
  {
    id: "anvieo-garda-chat",
    caption: "GARDA AI — Contextual Operations Chat & 1-Click Actions",
  },
  {
    id: "anvieo-onboarding",
    caption: "Simplified MSME Registration & Type Scale Refinement",
  },
];

function PlaceholderFrame({ caption }: { caption: string }) {
  return (
    <figure className={styles.placeholderFigure}>
      <div
        className={styles.placeholderFrame}
        data-testid="case-study-image-placeholder"
      >
        <span className={styles.placeholderLabel}>No image</span>
      </div>
      <figcaption className={styles.placeholderCaption}>{caption}</figcaption>
    </figure>
  );
}

const PALETTE_ORDER = ["yellow", "violet", "green", "blue"] as const;

const ANVIEO_TOC: TocItem[] = [
  { id: "overview", label: "01. Overview" },
  { id: "challenge", label: "02. The Challenge" },
  { id: "discovery", label: "03. Discovery" },
  { id: "insight", label: "04. Core Insight" },
  { id: "findings-hypotheses", label: "05. Findings vs. Hypotheses" },
  { id: "exploration", label: "06. Exploration" },
  { id: "decisions", label: "07. Design Decisions" },
  { id: "solution", label: "08. The Solution" },
  { id: "status", label: "09. Current Status" },
  { id: "next-steps", label: "10. Next Steps" },
  { id: "takeaway", label: "11. Key Takeaway" },
];

const STANDARD_TOC: TocItem[] = [
  { id: "problem", label: "01. The Challenge" },
  { id: "solution", label: "02. Design Solution" },
  { id: "outcomes", label: "03. Measurable Impact" },
  { id: "capabilities", label: "04. Key Capabilities" },
  { id: "deliverables", label: "05. Deliverables" },
];

export default function CaseStudyLayout({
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

  const tocItems = item.caseStudy ? ANVIEO_TOC : STANDARD_TOC;

  return (
    <article className={styles.page} style={accentStyle}>
      <CaseStudyHero item={item} index={index} />

      <hr className={styles.divider} />

      <div className={styles.article}>
        <div className="container">
          <div className={styles.articleLayout}>
            <aside className={styles.tocCol}>
              <TableOfContents
                items={tocItems}
                label={item.caseStudy ? "Case Study 01–11" : "Contents"}
              />
            </aside>

            <div className={proseStyles.prose}>
              {item.caseStudy ? (
                <>
                  <ScrollReveal>
                    <section id="overview" className={styles.section}>
                      <h2>01 — Overview</h2>
                      <h3>{item.caseStudy.overview.heading}</h3>
                      <p className={styles.lead}>
                        {item.caseStudy.overview.lead}
                      </p>
                      <p>{item.caseStudy.overview.body}</p>
                    </section>
                  </ScrollReveal>

                  <ScrollReveal>
                    <section id="challenge" className={styles.section}>
                      <h2>02 — The Challenge</h2>
                      <h3>{item.caseStudy.challenge.heading}</h3>
                      <p className={styles.lead}>
                        {item.caseStudy.challenge.lead}
                      </p>
                      <p>{item.caseStudy.challenge.body}</p>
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
                      <h2>03 — Discovery</h2>
                      <h3>{item.caseStudy.discovery.heading}</h3>
                      <div className={styles.numberedList}>
                        {item.caseStudy.discovery.items.map((disc) => (
                          <div key={disc.number} className={styles.numberedCard}>
                            <span className={styles.cardNum}>{disc.number}</span>
                            <div>
                              <h4 className={styles.cardHeading}>
                                {disc.title}
                              </h4>
                              <p className={styles.cardBody}>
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
                      <h2>04 — {item.caseStudy.coreInsight.heading}</h2>
                      <ResearchQuote
                        label="Core Research Synthesis"
                        quote={item.caseStudy.coreInsight.quote}
                        attribution="Synthesized from PT Pixel Perdana Jaya operational mapping & engineering scope reviews"
                      />
                    </section>
                  </ScrollReveal>

                  <ScrollReveal>
                    <section
                      id="findings-hypotheses"
                      className={styles.section}
                    >
                      <h2>05 — Findings vs. Hypotheses</h2>
                      <h3>{item.caseStudy.findingsVsHypotheses.heading}</h3>
                      <div className={styles.compareGrid}>
                        <div className={styles.compareCard}>
                          <h4 className={styles.compareHeading}>
                            Validated Findings
                          </h4>
                          <ul className={styles.compareList}>
                            {item.caseStudy.findingsVsHypotheses.findings.map(
                              (finding) => (
                                <li key={finding}>{finding}</li>
                              ),
                            )}
                          </ul>
                        </div>
                        <div className={styles.compareCard}>
                          <h4 className={styles.compareHeading}>
                            Working Hypotheses
                          </h4>
                          <ul className={styles.compareList}>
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
                      <h2>06 — Exploration</h2>
                      <h3>{item.caseStudy.exploration.heading}</h3>
                      <div className={styles.explorationGrid}>
                        {item.caseStudy.exploration.items.map((exp) => (
                          <div key={exp.number} className={styles.surfaceCard}>
                            <span className={styles.cardNum}>{exp.number}</span>
                            <h4 className={styles.cardHeading}>{exp.title}</h4>
                            <p className={styles.cardBody}>{exp.summary}</p>
                          </div>
                        ))}
                      </div>
                    </section>
                  </ScrollReveal>

                  <ScrollReveal>
                    <section id="decisions" className={styles.section}>
                      <h2>07 — Design Decisions</h2>
                      <h3>{item.caseStudy.designDecisions.heading}</h3>
                      <div className={styles.decisionsList}>
                        {item.caseStudy.designDecisions.pairs.map((pair) => (
                          <div key={pair.number} className={styles.decisionCard}>
                            <span className={styles.cardNum}>{pair.number}</span>
                            <div className={styles.decisionGrid}>
                              <div>
                                <span className={styles.decisionLbl}>
                                  Problem
                                </span>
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
                      <h2>08 — The Solution</h2>
                      <h3>{item.caseStudy.solution.heading}</h3>
                      <p className={styles.lead}>
                        {item.caseStudy.solution.lead}
                      </p>
                      <div className={styles.compareGrid}>
                        {item.caseStudy.solution.tracks.map((track) => (
                          <div
                            key={track.title}
                            className={styles.surfaceCard}
                          >
                            <span className={styles.trackTag}>
                              {track.label}
                            </span>
                            <h4 className={styles.cardHeading}>
                              {track.title}
                            </h4>
                            <p className={styles.cardBody}>
                              {track.description}
                            </p>
                          </div>
                        ))}
                      </div>
                      <p className={styles.collabNote}>
                        {item.caseStudy.solution.engineeringCollaboration}
                      </p>
                      <div className={styles.placeholderGrid}>
                        {ANVIEO_PLACEHOLDER_SLOTS.map((slot) => (
                          <PlaceholderFrame key={slot.id} caption={slot.caption} />
                        ))}
                      </div>
                    </section>
                  </ScrollReveal>

                  <ScrollReveal>
                    <section id="status" className={styles.section}>
                      <h2>09 — Current Status</h2>
                      <h3>{item.caseStudy.currentStatus.heading}</h3>
                      <div className={styles.statusBox}>
                        <span className={styles.statusPill}>
                          {item.caseStudy.currentStatus.statusBadge}
                        </span>
                        <p className={styles.statusBody}>
                          {item.caseStudy.currentStatus.body}
                        </p>
                      </div>
                    </section>
                  </ScrollReveal>

                  <ScrollReveal>
                    <section id="next-steps" className={styles.section}>
                      <h2>10 — Next Steps to Validate</h2>
                      <h3>{item.caseStudy.nextSteps.heading}</h3>
                      <div className={styles.numberedList}>
                        {item.caseStudy.nextSteps.items.map((step) => (
                          <div
                            key={step.number}
                            className={styles.numberedCard}
                          >
                            <span className={styles.cardNum}>
                              {step.number}
                            </span>
                            <div>
                              <h4 className={styles.cardHeading}>
                                {step.title}
                              </h4>
                              <p className={styles.cardBody}>
                                {step.description}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>
                  </ScrollReveal>

                  <ScrollReveal>
                    <section id="takeaway" className={`${styles.section} ${styles.sectionLast}`}>
                      <h2>11 — {item.caseStudy.keyTakeaway.heading}</h2>
                      <ResearchQuote
                        label="Product Reflection"
                        quote={item.caseStudy.keyTakeaway.quote}
                        attribution="Anvieo — HR-First SaaS & Pilot Preparation"
                      />
                    </section>
                  </ScrollReveal>
                </>
              ) : (
                <>
                  <ScrollReveal>
                    <section id="problem" className={styles.section}>
                      <h2>01 — The Challenge</h2>
                      <p>{item.problem}</p>
                    </section>
                  </ScrollReveal>

                  <ScrollReveal>
                    <section id="solution" className={styles.section}>
                      <h2>02 — Design Solution</h2>
                      <p>{item.solution}</p>
                      <div className={styles.placeholderSingle}>
                        <PlaceholderFrame
                          caption={`${item.title} — Solution & Screen Preview`}
                        />
                      </div>
                    </section>
                  </ScrollReveal>

                  <ScrollReveal>
                    <section id="outcomes" className={styles.section}>
                      <h2>03 — Measurable Impact</h2>
                      <div className={styles.outcomesStack}>
                        {item.metrics.map((metric) => (
                          <div
                            key={metric.label}
                            className={styles.outcomeItem}
                          >
                            <span className={styles.kpiMetric}>
                              {metric.value}
                            </span>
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
                      <h2>04 — Key Capabilities</h2>
                      <div className={styles.featuresGrid}>
                        {item.features.map((feat) => (
                          <div
                            key={feat.title}
                            className={styles.surfaceCard}
                          >
                            <h4 className={styles.cardHeading}>{feat.title}</h4>
                            <p className={styles.cardBody}>
                              {feat.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    </section>
                  </ScrollReveal>

                  <ScrollReveal>
                    <section id="deliverables" className={`${styles.section} ${styles.sectionLast}`}>
                      <h2>05 — Deliverables</h2>
                      <ul className={styles.deliverablesList}>
                        {item.deliverables.map((deliv) => (
                          <li key={deliv} className={styles.deliverableItem}>
                            {deliv}
                          </li>
                        ))}
                      </ul>
                    </section>
                  </ScrollReveal>
                </>
              )}

              <hr className={styles.articleDivider} />

              <RevealSection ctaHeading="Interested in building calm, human-centered products?">
                <div className={styles.actionsRow}>
                  <QuickServiceCta href="/#contact">
                    Discuss a similar project
                  </QuickServiceCta>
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
              </RevealSection>
            </div>
          </div>
        </div>
      </div>

      <hr className={styles.divider} />

      <NextProject prevItem={prevItem} nextItem={nextItem} />
    </article>
  );
}
