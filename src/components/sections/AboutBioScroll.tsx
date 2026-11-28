"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "../motion/useReducedMotion";
import styles from "./AboutBioScroll.module.css";

export default function AboutBioScroll({
  paragraphs,
}: {
  paragraphs: string[];
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const tokenized = useMemo(() => {
    let runningIndex = 0;
    return paragraphs.map((p) => {
      const words = p.split(/\s+/).filter(Boolean);
      const startIndex = runningIndex;
      runningIndex += words.length;
      return { words, startIndex };
    });
  }, [paragraphs]);

  const totalWords = useMemo(
    () => tokenized.reduce((acc, item) => acc + item.words.length, 0),
    [tokenized],
  );

  // Start with a readable leading phrase lit, then reveal word by word on scroll.
  const [litCount, setLitCount] = useState(totalWords);

  useEffect(() => {
    if (reduced) {
      setLitCount(totalWords);
      return;
    }

    const container = scrollRef.current;
    if (!container) return;

    let frame = 0;
    let inView = false;

    const update = () => {
      frame = 0;
      const rect = container.getBoundingClientRect();
      // TODO(verify): Scroll progression mapping over 400vh desktop / 600vh mobile runway
      const runway = Math.max(1, container.offsetHeight - window.innerHeight);
      const passed = Math.min(runway, Math.max(0, -rect.top));
      const progress = passed / runway;
      const nextLit = Math.min(
        totalWords,
        Math.max(0, Math.round(progress * totalWords)),
      );
      setLitCount(nextLit);
    };

    const onScroll = () => {
      if (inView && !frame) frame = requestAnimationFrame(update);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? false;
        if (inView) onScroll();
      },
      { rootMargin: "120px 0px" },
    );

    observer.observe(container);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reduced, totalWords]);

  return (
    <div ref={scrollRef} className={styles.bioScroll} data-about-bio-scroll>
      <div className={styles.bioSticky}>
        <div className={styles.bioInner}>
          <div className={styles.bioGrid}>
            <div className="sr-only">
              {paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>
            {tokenized.map((para, pIdx) => (
              <p
                key={pIdx}
                className={styles.bioParagraph}
                aria-hidden="true"
              >
                {para.words.map((word, wIdx) => {
                  const globalIdx = para.startIndex + wIdx;
                  const isLit = reduced || globalIdx < litCount;
                  return (
                    <span key={`${pIdx}-${wIdx}`}>
                      <span
                        className={
                          isLit
                            ? `${styles.bioWord} ${styles.bioWordLit}`
                            : styles.bioWord
                        }
                      >
                        {word}
                      </span>
                      {wIdx < para.words.length - 1 ? " " : ""}
                    </span>
                  );
                })}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
