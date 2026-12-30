"use client";

import { type CSSProperties, type PointerEvent } from "react";
import type { WorkItem } from "@/data/work";
import { TransitionLink } from "../motion/PageTransition";
import styles from "./Work.module.css";

export default function WorkCard({
  item,
  index,
}: {
  item: WorkItem;
  index: number;
}) {
  const palette = ["yellow", "violet", "green", "blue"][index % 4];
  const move = (e: PointerEvent, visible = true) => {
    window.dispatchEvent(
      new CustomEvent("work-cursor", {
        detail: { x: e.clientX, y: e.clientY, visible, palette },
      }),
    );
  };

  const media = (
    <div className={styles.media} data-work-img data-palette={palette}>
      {item.media.kind === "image" ? (
        <img
          src={item.media.ref}
          alt={
            item.slug === "credit-risk-management"
              ? "Credit Risk Management Dashboard Risk Overview UI showing exposure KPIs, risk score, and AI confidence"
              : item.media.alt ?? item.title
          }
          loading="lazy"
        />
      ) : item.media.kind === "video" ? (
        <video
          muted
          loop
          playsInline
          controls
          preload="none"
          aria-label={item.title}
        >
          {item.media.mobileRef && (
            <source src={item.media.mobileRef} media="(max-width:768px)" />
          )}
          <source src={item.media.ref} />
        </video>
      ) : item.media.ref === "anvieo" ? (
        // TODO(verify): swap with final Figma exports when ready
        <div className={styles.anvieoMockup}>
          <div className={styles.mockupTop}>
            <span className={styles.anvieoBrandBadge}>
              <img
                src="/projects/anvieo/anvieo-mark-light.png"
                alt="Anvieo logo mark on dark surface"
                width={22}
                height={22}
                className={styles.anvieoMarkImg}
              />
              <span>
                {String(index + 1).padStart(2, "0")} / Anvieo · HR-First SaaS
              </span>
            </span>
            <span className={styles.mockupMeta}>
              {item.period} · Pilot Partner: PT Pixel
            </span>
          </div>

          <div className={styles.anvieoStage}>
            <div className={styles.anvieoUiShell} aria-hidden="true">
              <div className={styles.anvieoUiSidebar}>
                <span className={styles.anvieoUiNavActive}>Overview</span>
                <span>Employees</span>
                <span>Attendance / Shifts</span>
                <span>Leave &amp; Requests</span>
                <span className={styles.anvieoUiNavAi}>GARDA AI</span>
              </div>
              <div className={styles.anvieoUiMain}>
                <div className={styles.anvieoUiHeader}>
                  <span>Morning Operations · HR-First Mode</span>
                  <span className={styles.anvieoUiPill}>Dynamic UI</span>
                </div>
                <div className={styles.anvieoUiKpis}>
                  <div>
                    <strong>24 / 26</strong>
                    <span>Checked In</span>
                  </div>
                  <div>
                    <strong>3 Pending</strong>
                    <span>Leave Requests</span>
                  </div>
                  <div>
                    <strong>PT Pixel</strong>
                    <span>Pilot Mode Ready</span>
                  </div>
                </div>
                <div className={styles.anvieoGardaBar}>
                  <span className={styles.anvieoGardaTag}>GARDA AI</span>
                  <span className={styles.anvieoGardaPrompt}>
                    “2 morning shifts need coverage — notify standby staff?”
                  </span>
                </div>
              </div>
            </div>

            <div className={styles.anvieoPortraitWrap}>
              <img
                src="/projects/anvieo/anvieo-msme-couple.png"
                alt="Indonesian MSME business couple reviewing daily operations together on a tablet"
                width={1281}
                height={1228}
                className={styles.anvieoCoupleImg}
              />
            </div>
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
            <span className={styles.mockupClient}>{item.clientOrContext}</span>
            <strong className={styles.mockupHeadline}>{item.overview}</strong>
          </div>
          <div className={styles.mockupMetrics}>
            {item.metrics.map((metric) => (
              <div key={metric.label} className={styles.mockupMetric}>
                <span className={styles.mockupMetricVal}>{metric.value}</span>
                <span className={styles.mockupMetricLbl}>{metric.label}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const href = item.caseStudyHref;
  const isFazch = item.slug === "fazch";
  const isCredit = item.slug === "credit-risk-management";
  const content = (
    <>
      {media}
      <div className={styles.body}>
        <div>
          <p className={styles.status}>
            {isFazch ? "Featured · Pre-launch" : isCredit ? "Concept" : item.status}
          </p>
          <h3>{item.title}</h3>
          <p className={styles.contribution}>
            {isFazch ? "I designed, built and shipped FAZCH on my own."
              : isCredit ? "UI/UX · Design system" : item.outcome}
          </p>
        </div>
        {href && <span className={styles.cta}>View case study <span aria-hidden="true">↗</span></span>}
      </div>
    </>
  );

  return (
    <article
      className={styles.card}
      style={{
        "--work-accent": `var(--color-${palette}-9)`,
        "--art": item.media.kind === "image" ? `url("${item.media.ref}")` : "none",
      } as CSSProperties}
    >
      {href ? (
        <TransitionLink
          className={styles.mediaLink}
          href={href}
          slug={item.slug}
          aria-label={`View case study: ${item.title}`}
          onClick={(event) => {
            if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
              // Restore the Work context on browser Back, including visits via manual scroll.
              history.replaceState(history.state, "", "#work");
            }
          }}
          onPointerMove={move}
          onPointerEnter={move}
          onPointerLeave={(event) => move(event, false)}
        >
          {content}
        </TransitionLink>
      ) : content}
    </article>
  );
}
