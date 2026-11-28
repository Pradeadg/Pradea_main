"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../motion/useReducedMotion";
import styles from "./ArchSection.module.css";

export interface ArchItem {
  title: string;
  body: string;
}

// TODO(verify): SVG arch geometry (1440x406 circular dome arc, radius 890 centered at 720,932)
const DESKTOP_ARCH_PATH = "M -6 408 A 890 890 0 0 1 1446 408";
const DESKTOP_DOTS = [
  { cx: 330, cy: 132 },
  { cx: 520, cy: 65 },
  { cx: 720, cy: 42 },
  { cx: 920, cy: 65 },
  { cx: 1110, cy: 132 },
];

// TODO(verify): Mobile circular progress ring geometry (360x320)
const MOBILE_CX = 180;
const MOBILE_CY = 160;
const MOBILE_R = 148;
const MOBILE_CIRCUMFERENCE = 2 * Math.PI * MOBILE_R;

export default function ArchSection({
  items,
}: {
  items: readonly ArchItem[];
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const reduced = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [pathLength, setPathLength] = useState(1600);

  useEffect(() => {
    if (pathRef.current) {
      setPathLength(pathRef.current.getTotalLength());
    }
  }, []);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper || reduced) return;

    let frame = 0;
    let inView = false;

    const update = () => {
      frame = 0;
      const rect = wrapper.getBoundingClientRect();
      // TODO(verify): Scroll progression mapping over 240vh desktop / 220vh mobile runway
      const totalScroll = Math.max(1, wrapper.offsetHeight - window.innerHeight);
      const scrolled = Math.min(totalScroll, Math.max(0, -rect.top));
      const p = scrolled / totalScroll;
      setProgress(p);
      const nextIndex = Math.min(
        items.length - 1,
        Math.max(0, Math.floor(p * items.length)),
      );
      setActiveIndex(nextIndex);
    };

    const onScroll = () => {
      if (inView && !frame) frame = requestAnimationFrame(update);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? false;
        if (inView) onScroll();
      },
      { rootMargin: "100px 0px" },
    );

    observer.observe(wrapper);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items.length, reduced]);

  const handleSelectPhase = (index: number) => {
    setActiveIndex(index);
    const p = items.length > 1 ? index / (items.length - 1) : 0;
    setProgress(p);
  };

  const effectiveProgress = Math.max(0.08, progress);
  const dashOffset = pathLength * (1 - effectiveProgress);
  const mobileDashOffset = MOBILE_CIRCUMFERENCE * (1 - effectiveProgress);

  return (
    <div ref={wrapperRef} className={styles.wrapper} data-arch-section>
      <div className={styles.section}>
        <div className={styles.archWrapper} aria-hidden="true">
          <svg
            className={styles.svg}
            viewBox="0 0 1440 406"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d={DESKTOP_ARCH_PATH}
              className={styles.base}
              strokeWidth="1.5"
            />
            <path
              ref={pathRef}
              d={DESKTOP_ARCH_PATH}
              className={styles.overlay}
              strokeWidth="1.75"
              strokeDasharray={pathLength}
              strokeDashoffset={dashOffset}
            />
            {DESKTOP_DOTS.slice(0, items.length).map((pt, i) => {
              const lit = i <= activeIndex;
              return (
                <g key={`${pt.cx}-${pt.cy}`}>
                  <circle cx={pt.cx} cy={pt.cy} r={10} className={styles.dotBg} />
                  <circle
                    cx={pt.cx}
                    cy={pt.cy}
                    r={5}
                    className={lit ? `${styles.dot} ${styles.dotLit}` : styles.dot}
                  />
                </g>
              );
            })}
          </svg>
        </div>

        <div className={styles.circleWrap} aria-hidden="true">
          <svg className={styles.circleSvg} viewBox="0 0 360 320" fill="none">
            <circle
              cx={MOBILE_CX}
              cy={MOBILE_CY}
              r={MOBILE_R}
              className={styles.base}
              strokeWidth="1.5"
            />
            <circle
              cx={MOBILE_CX}
              cy={MOBILE_CY}
              r={MOBILE_R}
              className={styles.overlay}
              strokeWidth="1.75"
              strokeDasharray={MOBILE_CIRCUMFERENCE}
              strokeDashoffset={mobileDashOffset}
              transform={`rotate(-90 ${MOBILE_CX} ${MOBILE_CY})`}
            />
          </svg>
        </div>

        <div className={styles.cards}>
          {items.map((phase, i) => {
            const isActive = reduced || i === activeIndex;
            return (
              <article
                key={phase.title}
                className={
                  isActive
                    ? `${styles.card} ${styles.cardActive}`
                    : styles.card
                }
                aria-hidden={!isActive ? true : undefined}
              >
                <span className={styles.cardNumber}>Step 0{i + 1}</span>
                <h3 className={styles.cardTitle}>{phase.title}</h3>
                <p className={styles.cardBody}>{phase.body}</p>
              </article>
            );
          })}
        </div>

        {!reduced && (
          <div className={styles.stepNav} role="tablist" aria-label="Workflow steps">
            {items.map((phase, i) => (
              <button
                key={phase.title}
                type="button"
                role="tab"
                aria-selected={i === activeIndex}
                className={
                  i === activeIndex
                    ? `${styles.stepBtn} ${styles.stepBtnActive}`
                    : styles.stepBtn
                }
                onClick={() => handleSelectPhase(i)}
              >
                0{i + 1}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
