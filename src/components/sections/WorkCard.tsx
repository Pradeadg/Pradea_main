"use client";

import { type CSSProperties, type PointerEvent } from "react";
import type { WorkItem } from "@/data/work";
import { TransitionLink } from "../motion/PageTransition";
import styles from "./Work.module.css";

export default function WorkCard({ item, index }: { item: WorkItem; index: number }) {
  const palette = ["yellow", "violet", "green", "blue"][index % 4];
  const move = (event: PointerEvent, visible = true) => {
    window.dispatchEvent(new CustomEvent("work-cursor", {
      detail: { x: event.clientX, y: event.clientY, visible, palette },
    }));
  };
  return (
    <article className={styles.card} style={{ "--work-accent": `var(--color-${palette}-9)` } as CSSProperties}>
      <TransitionLink
        className={styles.mediaLink}
        href={item.caseStudyHref ?? `/work/${item.slug}`}
        slug={item.slug}
        onPointerMove={move}
        onPointerLeave={(event) => move(event, false)}
      >
        <div className={styles.body}>
          <p className={styles.cardContext}>{item.clientOrContext}</p>
          <h3>{item.title}</h3>
          <p className={styles.summary}>{item.tagline}</p>
          {item.role && item.role !== item.clientOrContext && <p className={styles.summary}>{item.role}</p>}
          {item.status && <p className={styles.cardStatus}>{item.status}</p>}
          <span className={styles.cardAction}>View case study <span aria-hidden="true">↗</span></span>
        </div>
        {item.media.kind === "image" && (
          <div className={styles.media} data-work-img data-palette={palette}>
            <img
              src={item.media.ref}
              alt="Credit Risk Management Risk Overview showing exposure metrics, risk scores, and AI confidence"
              loading="lazy"
            />
          </div>
        )}
      </TransitionLink>
    </article>
  );
}
