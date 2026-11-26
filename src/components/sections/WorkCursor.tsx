"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import styles from "./Work.module.css";

export type CursorDetail = {
  x: number;
  y: number;
  visible: boolean;
  palette: string;
};

export default function WorkCursor() {
  const ref = useRef<HTMLSpanElement>(null),
    [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (!mounted) return;
    let frame = 0,
      x = 0,
      y = 0,
      targetX = 0,
      targetY = 0,
      visible = false;
    const render = () => {
      frame = 0;
      if (!ref.current || !visible) return;
      x += (targetX - x) * 0.28;
      y += (targetY - y) * 0.28;
      ref.current.style.transform = `translate(${x + 16}px,${y + 16}px)`;
      if (Math.abs(x - targetX) + Math.abs(y - targetY) > 0.1)
        frame = requestAnimationFrame(render);
    };
    const handle = (event: Event) => {
      const detail = (event as CustomEvent<CursorDetail>).detail;
      if (!ref.current) return;
      const enabled = matchMedia("(hover:hover) and (pointer:fine)").matches;
      if (!detail.visible || !enabled) {
        visible = false;
        ref.current.style.opacity = "0";
        cancelAnimationFrame(frame);
        frame = 0;
        return;
      }
      if (!visible) {
        x = detail.x;
        y = detail.y;
      }
      visible = true;
      targetX = detail.x;
      targetY = detail.y;
      ref.current.dataset.palette = detail.palette;
      ref.current.style.opacity = "1";
      if (!frame) frame = requestAnimationFrame(render);
    };
    const hide = () => {
      visible = false;
      if (ref.current) ref.current.style.opacity = "0";
      cancelAnimationFrame(frame);
      frame = 0;
    };
    addEventListener("work-cursor", handle);
    addEventListener("blur", hide);
    addEventListener("scroll", hide, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("work-cursor", handle);
      removeEventListener("blur", hide);
      removeEventListener("scroll", hide);
    };
  }, [mounted]);
  return mounted
    ? createPortal(
        <span ref={ref} className={styles.cursor} aria-hidden="true">
          View case study
        </span>,
        document.body,
      )
    : null;
}
