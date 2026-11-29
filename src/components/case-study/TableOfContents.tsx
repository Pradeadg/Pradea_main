"use client";

import { useEffect, useState } from "react";
import styles from "./TableOfContents.module.css";

export interface TocItem {
  id: string;
  label: string;
}

export default function TableOfContents({
  items,
  label = "Contents",
}: {
  items: TocItem[];
  label?: string;
}) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    if (!items.length) return;
    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top,
          );
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-140px 0px -55% 0px",
        threshold: [0, 0.2, 0.6],
      },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [items]);

  return (
    <nav className={styles.toc} aria-label="Case study table of contents">
      <span className={styles.label}>{label}</span>
      {items.map((item) => {
        const isActive = activeId === item.id;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={() => setActiveId(item.id)}
            aria-current={isActive ? "location" : undefined}
            className={`${styles.item} ${isActive ? styles.active : ""}`}
          >
            {item.label}
          </a>
        );
      })}
    </nav>
  );
}
