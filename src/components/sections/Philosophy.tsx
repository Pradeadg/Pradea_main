"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { principles, lifecycle } from "@/data/principles";
import ScrollReveal from "../motion/ScrollReveal";
import { LetterReveal } from "../motion/WordReveal";
import { useReducedMotion } from "../motion/useReducedMotion";
import styles from "./Philosophy.module.css";

export default function Philosophy() {
  const ref = useRef<HTMLDivElement>(null),
    [active, setActive] = useState(1),
    reduced = useReducedMotion();
  useEffect(() => {
    const root = ref.current;
    if (!root || reduced) return;
    const cards = [...root.querySelectorAll<HTMLElement>("[data-principle]")];
    let frame = 0,
      inView = false;
    const update = () => {
      frame = 0;
      const top = innerWidth <= 768 ? 32 : 128;
      let current = 1;
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        let progress = 0;
        if (next)
          progress = Math.max(
            0,
            Math.min(1, 1 - (next.getBoundingClientRect().top - top) / 420),
          );
        card.style.setProperty("--stack-scale", String(1 - progress * 0.08));
        if (card.getBoundingClientRect().top <= top + 100) current = i + 1;
      });
      setActive(current);
    };
    const scroll = () => {
      if (inView && !frame) frame = requestAnimationFrame(update);
    };
    const observer = new IntersectionObserver((entries) => {
      inView = entries[0].isIntersecting;
      if (inView) scroll();
      else {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    });
    observer.observe(root);
    addEventListener("scroll", scroll, { passive: true });
    addEventListener("resize", scroll);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      removeEventListener("scroll", scroll);
      removeEventListener("resize", scroll);
      cards.forEach((card) => card.style.removeProperty("--stack-scale"));
    };
  }, [reduced]);
  return (
    <section
      id="philosophy"
      className="section"
      aria-labelledby="philosophy-heading"
    >
      <div className="container">
        <div
          className={styles.layout}
          ref={ref}
          style={{ "--card-count": 4 } as CSSProperties}
        >
          <div className={styles.stickyHeader}>
            <p className="eyebrow">Design Approach &amp; Process</p>
            <h2 id="philosophy-heading">
              How I Solve
              <br />
              Complex Friction
            </h2>
            <div className={styles.counter} aria-hidden="true">
              <span>0</span>
              <span className={styles.counterDigit} key={active}>
                {active}
              </span>
              <span className={styles.countTotal}>/ 04</span>
            </div>
            <p className={styles.headerNote}>Core Design Pillars</p>
          </div>
          <div className={styles.cards}>
            {principles.map((principle, i) => (
              <article
                data-principle
                className={styles.card}
                key={principle.id}
                style={
                  {
                    zIndex: i + 1,
                    "--pillar-color": `var(--color-${["violet", "yellow", "green", "blue"][i]}-9)`,
                  } as CSSProperties
                }
              >
                <div className={styles.cardInner}>
                  <div className={styles.cardTop}>
                    <span className="eyebrow">Core Pillar</span>
                    <span>0{principle.id}</span>
                  </div>
                  <ScrollReveal>
                    <h3>
                      <LetterReveal text={principle.title} />
                    </h3>
                    <p>{principle.body}</p>
                  </ScrollReveal>
                  <div
                    className={`${styles.symbol} ${styles[`symbol${i}`]}`}
                    aria-hidden="true"
                  >
                    <i />
                    <i />
                    <i />
                    <i />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className={styles.lifecycle}>
          <ScrollReveal>
            <p className="eyebrow">Operational UX Lifecycle</p>
            <div className="sectionHeading">
              <h2>
                The End-to-End
                <br />
                Product Design Lifecycle
              </h2>
              <p>
                A repeatable framework ensuring zero ambiguity between research
                discovery and engineering release.
              </p>
            </div>
          </ScrollReveal>
          <div className={styles.lifecycleGrid}>
            {lifecycle.map((phase, i) => (
              <ScrollReveal key={phase.title} delay={i}>
                <article>
                  <span className={styles.phase}>Phase 0{i + 1}</span>
                  <h3>{phase.title}</h3>
                  <p>{phase.body}</p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
