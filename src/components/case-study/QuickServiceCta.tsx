"use client";

import Link from "next/link";
import { useRef, type PointerEvent, type ReactNode } from "react";
import { Arrow } from "../ui/Icons";
import styles from "./QuickServiceCta.module.css";

export default function QuickServiceCta({
  href,
  children,
  variant = "solid",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "solid" | "soft";
  className?: string;
}) {
  const blob = useRef<HTMLSpanElement>(null);

  const handlePointer = (event: PointerEvent<HTMLAnchorElement>, active: boolean) => {
    if (
      !blob.current ||
      matchMedia("(prefers-reduced-motion: reduce), (hover: none)").matches
    ) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const radius = Math.hypot(
      Math.max(x, rect.width - x),
      Math.max(y, rect.height - y),
    );
    Object.assign(blob.current.style, {
      left: `${x}px`,
      top: `${y}px`,
      width: `${radius * 2}px`,
      height: `${radius * 2}px`,
      transform: `translate(-50%, -50%) scale(${active ? 1 : 0})`,
    });
  };

  const classes = `btn ${variant === "solid" ? "btn-solid" : "btn-soft"} btn-md ${styles.root} ${className}`;
  const content = (
    <>
      <span className="btn-content">
        {children}
        <Arrow className="btn-icon" />
      </span>
      <span ref={blob} className={styles.blob} aria-hidden="true" />
    </>
  );

  if (href.startsWith("/")) {
    return (
      <Link
        href={href}
        className={classes}
        onPointerEnter={(e) => handlePointer(e, true)}
        onPointerLeave={(e) => handlePointer(e, false)}
      >
        {content}
      </Link>
    );
  }

  return (
    <a
      href={href}
      className={classes}
      onPointerEnter={(e) => handlePointer(e, true)}
      onPointerLeave={(e) => handlePointer(e, false)}
    >
      {content}
    </a>
  );
}
