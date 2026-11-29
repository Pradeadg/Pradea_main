"use client";

import type { ReactNode } from "react";
import ScrollReveal from "../motion/ScrollReveal";
import styles from "./RevealSection.module.css";

export default function RevealSection({
  children,
  className = "",
  slow = false,
  withDivider = false,
  ctaHeading,
}: {
  children: ReactNode;
  className?: string;
  slow?: boolean;
  withDivider?: boolean;
  ctaHeading?: string;
}) {
  return (
    <ScrollReveal slow={slow} className={className}>
      {ctaHeading ? <h2 className={styles.ctaHed}>{ctaHeading}</h2> : null}
      {children}
      {withDivider ? <hr className={styles.ctaDivider} /> : null}
    </ScrollReveal>
  );
}
