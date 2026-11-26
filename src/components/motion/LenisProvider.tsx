"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";

export default function LenisProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | undefined;
    const setup = () => {
      lenis?.destroy();
      lenis = query.matches
        ? undefined
        : new Lenis({ autoRaf: true, smoothWheel: true, duration: 1.05 });
    };
    setup();
    query.addEventListener("change", setup);
    const handler = (event: MouseEvent) => {
      if (
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey ||
        event.button !== 0 ||
        event.defaultPrevented
      )
        return;
      const anchor = (event.target as Element).closest<HTMLAnchorElement>(
        'a[href^="#"]',
      );
      if (!anchor) return;
      const hash = anchor.getAttribute("href")!;
      if (hash === "#") return;
      const target = document.getElementById(hash.slice(1));
      if (!target) return;
      event.preventDefault();
      const mobile = matchMedia(
        "(max-width: 768px) and (orientation: portrait), (max-width: 599px)",
      ).matches;
      const offset = mobile ? -24 : -104;
      const focus = () => {
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      };
      if (lenis) lenis.scrollTo(target, { offset, onComplete: focus });
      else {
        window.scrollTo({
          top: target.getBoundingClientRect().top + window.scrollY + offset,
          behavior: "instant",
        });
        focus();
      }
      history.pushState(null, "", hash);
    };
    document.addEventListener("click", handler);
    return () => {
      lenis?.destroy();
      query.removeEventListener("change", setup);
      document.removeEventListener("click", handler);
    };
  }, []);
  return children;
}
