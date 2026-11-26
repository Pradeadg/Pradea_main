"use client";

import { useEffect, useRef, type ReactNode } from "react";

export default function ScrollReveal({
  children,
  className = "",
  slow = false,
  direction = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  slow?: boolean;
  direction?: "" | "fromLeft" | "fromRight";
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // TODO(verify): observer threshold is inferred from the reference.
    el.dataset.state = "hidden";
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          el.dataset.state = "visible";
          observer.disconnect();
        }
      },
      { threshold: Math.min(0.15, 100 / Math.max(el.offsetHeight, 1)) },
    );
    observer.observe(el);
    const onFocus = () => {
      el.dataset.state = "visible";
      observer.disconnect();
    };
    el.addEventListener("focusin", onFocus);
    return () => {
      observer.disconnect();
      el.removeEventListener("focusin", onFocus);
    };
  }, []);
  return (
    <div
      ref={ref}
      className={`reveal ${slow ? "slow" : ""} ${direction} d${delay} ${className}`}
    >
      {children}
    </div>
  );
}
