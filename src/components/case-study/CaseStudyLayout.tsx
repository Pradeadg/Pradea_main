import type { CSSProperties } from "react";
import { MOVED_SECTION_LINKS } from "@/data/site";
import type { CaseStudyMediaItem, DecisionArchitectureSpec, WorkItem } from "@/data/work";
import ScrollReveal from "../motion/ScrollReveal";
import SmartBtn from "../ui/SmartBtn";
import CaseStudyHero, { StoreCapture } from "./CaseStudyHero";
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

function CaseStudyMediaFrame({ media }: { media: CaseStudyMediaItem }) {
  const frameClass =
    media.tone === "light"
      ? `${styles.mediaFrame} ${styles.mediaFrameLight}`
      : `${styles.mediaFrame} ${styles.mediaFrameDark}`;
  const imgClass =
    media.fit === "contain" ? styles.mediaImgContain : styles.mediaImgCover;

  return (
    <figure className={styles.placeholderFigure}>
      <div className={frameClass} data-testid="case-study-media-3x2">
        <img
          src={media.src}
          alt={media.alt}
          width={media.width}
          height={media.height}
          loading="lazy"
          className={imgClass}
        />
      </div>
      <figcaption className={styles.placeholderCaption}>
        {media.caption}
      </figcaption>
    </figure>
  );
}

function DecisionArchitectureBlock({
  arch,
}: {
  arch: DecisionArchitectureSpec;
}) {
  return (
    <div className={styles.archStack}>
      <div className={styles.archBlock}>
        <h4 className={styles.archBlockTitle}>{arch.riskScore.heading}</h4>
        <p className={styles.cardBody}>{arch.riskScore.summary}</p>
        <div className={styles.archPills}>
          {arch.riskScore.sources.map((src) => (
            <span key={src} className={styles.archPill}>
              {src}
            </span>
          ))}
        </div>
        <div className={styles.tierGrid}>
          {arch.riskScore.tiers.map((tier) => (
            <div key={tier.label} className={styles.surfaceCard}>
              <span className={styles.trackTag}>{tier.range}</span>
              <h5 className={styles.cardHeading}>{tier.label}</h5>
              <p className={styles.cardBody}>{tier.meaning}</p>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.archBlock}>
        <h4 className={styles.archBlockTitle}>
          {arch.confidenceThreshold.heading}
        </h4>
        <p className={styles.cardBody}>{arch.confidenceThreshold.summary}</p>
        <div className={styles.tierGrid}>
          {arch.confidenceThreshold.tiers.map((tier) => (
            <div key={tier.label} className={styles.surfaceCard}>
              <span className={styles.trackTag}>{tier.range}</span>
              <h5 className={styles.cardHeading}>{tier.label}</h5>
              <p className={styles.cardBody}>{tier.meaning}</p>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.archBlock}>
        <h4 className={styles.archBlockTitle}>{arch.quadrantMatrix.heading}</h4>
        <p className={styles.cardBody}>{arch.quadrantMatrix.summary}</p>
        <div className={styles.quadrantGrid}>
          {arch.quadrantMatrix.quadrants.map((q) => (
            <div key={q.condition} className={styles.surfaceCard}>
              <span className={styles.trackTag}>{q.condition}</span>
              <h5 className={styles.cardHeading}>{q.action}</h5>
              <p className={styles.cardBody}>{q.rationale}</p>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.compareGrid}>
        <div className={styles.compareCard}>
          <h4 className={styles.compareHeading}>
            {arch.automationGuardrails.heading}
          </h4>
          <ul className={styles.compareList}>
            {arch.automationGuardrails.rules.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ul>
        </div>
        <div className={styles.compareCard}>
          <h4 className={styles.compareHeading}>
            {arch.manualReviewRules.heading}
          </h4>
          <ul className={styles.compareList}>
            {arch.manualReviewRules.actions.map((act) => (
              <li key={act}>{act}</li>
            ))}
          </ul>
          <p className={styles.overrideBanner}>
            {arch.manualReviewRules.overrideRule}
          </p>
        </div>
      </div>

      <div className={styles.archBlock}>
        <h4 className={styles.archBlockTitle}>
          {arch.rolePermissions.heading}
        </h4>
        <div className={styles.tableWrap}>
          <table>
            <thead>
              <tr>
                <th>Role</th>
                <th>Focus</th>
                <th>Can Do</th>
                <th>Cannot Do</th>
              </tr>
            </thead>
            <tbody>
              {arch.rolePermissions.roles.map((r) => (
                <tr key={r.role}>
                  <td>
                    <strong>{r.role}</strong>
                  </td>
                  <td>{r.focus}</td>
                  <td>{r.can}</td>
                  <td>{r.cannot}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className={styles.archBlock}>
        <h4 className={styles.archBlockTitle}>{arch.decisionTree.heading}</h4>
        <p className={styles.cardBody}>{arch.decisionTree.summary}</p>
        <div className={styles.branchList}>
          {arch.decisionTree.branches.map((b) => (
            <div key={b.branch} className={styles.branchRow}>
              <span className={styles.trackTag}>{b.branch}</span>
              <span className={styles.branchPath}>{b.path}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.archBlock}>
        <h4 className={styles.archBlockTitle}>
          {arch.informationArchitecture.heading}
        </h4>
        <div className={styles.iaGrid}>
          {arch.informationArchitecture.levels.map((lvl) => (
            <div key={lvl.level} className={styles.surfaceCard}>
              <span className={styles.trackTag}>{lvl.level}</span>
              <h5 className={styles.cardHeading}>{lvl.title}</h5>
              <ul className={styles.compareList}>
                {lvl.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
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
  { id: "outcomes", label: "03. Design Focus" },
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

  const tocItems: TocItem[] = item.caseStudy
    ? ANVIEO_TOC.map((entry) =>
        entry.id === "discovery" && item.slug === "credit-risk-management"
          ? { ...entry, label: "03. Research" }
          : entry,
      )
    : STANDARD_TOC;

  return (
    <article className={styles.page} style={accentStyle} data-project={item.slug}>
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
                      <h2>{item.slug === "fazch" && "Detailed Design Process · "}01 — Overview</h2>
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
                      {item.caseStudy.challenge.macroStat ? (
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
                      ) : null}
                      {item.caseStudy.challenge.designGoal ? (
                        <div className={styles.macroStatCard}>
                          <span className={styles.designGoalBadge}>
                            Design Goal · Unvalidated Target
                          </span>
                          <strong className={styles.macroStatVal}>
                            {item.caseStudy.challenge.designGoal.value}
                          </strong>
                          <span className={styles.macroStatLbl}>
                            {item.caseStudy.challenge.designGoal.label}
                          </span>
                          <span className={styles.macroStatSrc}>
                            {item.caseStudy.challenge.designGoal.note}
                          </span>
                        </div>
                      ) : null}
                    </section>
                  </ScrollReveal>

                  <ScrollReveal>
                    <section id="discovery" className={styles.section}>
                      <h2>03 — {item.slug === "credit-risk-management" ? "Research" : "Discovery"}</h2>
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
                        label={
                          item.caseStudy.coreInsight.label ??
                          "Core Research Synthesis"
                        }
                        quote={item.caseStudy.coreInsight.quote}
                        attribution={
                          item.caseStudy.coreInsight.attribution ??
                          "Synthesized from PT Pixel Perdana Jaya operational mapping & engineering scope reviews"
                        }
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
                            {item.caseStudy.findingsVsHypotheses.findingsLabel ??
                              "Validated Findings"}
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
                                {pair.result && (
                                  <p className={styles.decisionText}>{pair.result}</p>
                                )}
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
                      {item.caseStudy.solution.tracks?.length ? (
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
                      ) : null}
                      {item.caseStudy.solution.engineeringCollaboration ? (
                        <p className={styles.collabNote}>
                          {item.caseStudy.solution.engineeringCollaboration}
                        </p>
                      ) : null}
                      {item.caseStudy.solution.decisionArchitecture ? (
                        <DecisionArchitectureBlock
                          arch={item.caseStudy.solution.decisionArchitecture}
                        />
                      ) : null}
                      {item.caseStudy.solution.media?.length ? (
                        <div className={styles.placeholderGrid}>
                          {item.caseStudy.solution.media.map((m) => (
                            <CaseStudyMediaFrame key={m.src} media={m} />
                          ))}
                        </div>
                      ) : (
                        <div className={styles.placeholderGrid}>
                          {ANVIEO_PLACEHOLDER_SLOTS.map((slot) => (
                            <PlaceholderFrame
                              key={slot.id}
                              caption={slot.caption}
                            />
                          ))}
                        </div>
                      )}
                      {item.slug === "fazch" && (
                        <>
                          <h4>Public storefront · December 2026</h4>
                          <StoreCapture view="catalog" />
                          <StoreCapture view="product" />
                          <StoreCapture view="variant" />
                        </>
                      )}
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
                        {item.caseStudy.currentStatus.details?.map((detail) => (
                          <p className={styles.statusBody} key={detail}>{detail}</p>
                        ))}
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
                        label={
                          item.caseStudy.keyTakeaway.label ??
                          "Product Reflection"
                        }
                        quote={item.caseStudy.keyTakeaway.quote}
                        attribution={
                          item.caseStudy.keyTakeaway.attribution ??
                          "Anvieo — HR-First SaaS & Pilot Preparation"
                        }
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
                          caption={`${item.title} — Design approach`}
                        />
                      </div>
                    </section>
                  </ScrollReveal>

                  <ScrollReveal>
                    <section id="outcomes" className={styles.section}>
                      <h2>03 — Design Focus</h2>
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
                  <QuickServiceCta href={MOVED_SECTION_LINKS.contact}>
                    Discuss a similar project
                  </QuickServiceCta>
                  {item.productUrl && (
                    <SmartBtn href={item.productUrl} variant="soft">
                      Visit {item.title}
                    </SmartBtn>
                  )}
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
