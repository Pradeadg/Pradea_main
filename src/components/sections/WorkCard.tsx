"use client";

import { type CSSProperties, type PointerEvent } from "react";
import type { WorkItem } from "@/data/work";
import styles from "./Work.module.css";

export default function WorkCard({
  item,
  index,
  onSelect,
}: {
  item: WorkItem;
  index: number;
  onSelect?: (item: WorkItem) => void;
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
    <div className={styles.media}>
      {item.media.kind === "image" ? (
        <img src={item.media.ref} alt={item.title} loading="lazy" />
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
          <div className={styles.mockupFoot}>
            <span>Deep Dive Case Study</span>
            <span>View Full Spec →</span>
          </div>
        </div>
      )}
    </div>
  );

  const isInteractive = Boolean(item.caseStudyHref || onSelect);

  return (
    <article
      className={styles.card}
      style={{ "--work-accent": `var(--color-${palette}-9)` } as CSSProperties}
    >
      {item.caseStudyHref ? (
        <a
          className={styles.mediaLink}
          href={item.caseStudyHref}
          aria-label={`View case study: ${item.title}`}
          onPointerMove={move}
          onPointerEnter={move}
          onPointerLeave={(event) => move(event, false)}
        >
          {media}
        </a>
      ) : onSelect ? (
        <button
          type="button"
          className={styles.mediaLink}
          aria-label={`View case study: ${item.title}`}
          onClick={() => onSelect(item)}
          onPointerMove={move}
          onPointerEnter={move}
          onPointerLeave={(event) => move(event, false)}
        >
          {media}
        </button>
      ) : (
        media
      )}
      <div className={styles.body}>
        <div className={styles.tags}>
          {item.tags.map((tag) => (
            <span className="tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>
        <h3>
          {item.title}{" "}
          <span
            className={`${styles.suffix} ${!isInteractive ? styles.staticSuffix : ""}`}
          >
            <span>{item.outcome}</span>
          </span>
        </h3>
      </div>
    </article>
  );
}
