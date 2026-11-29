"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

export default function LenisProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | undefined>(undefined);

  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    const setup = () => {
      lenisRef.current?.destroy();
      lenisRef.current = query.matches
        ? undefined
        : new Lenis({ autoRaf: true, smoothWheel: true, duration: 1.05 });
      window.__lenis = lenisRef.current;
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
      if (lenisRef.current)
        lenisRef.current.scrollTo(target, { offset, onComplete: focus });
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
      lenisRef.current?.destroy();
      lenisRef.current = undefined;
      window.__lenis = undefined;
      query.removeEventListener("change", setup);
      document.removeEventListener("click", handler);
    };
  }, []);

  // Handle cross-page hash scrolling (e.g. /#contact, /#work) or reset to top
  useEffect(() => {
    const hash = window.location.hash;
    if (hash && hash !== "#") {
      const id = hash.slice(1);
      const raf = requestAnimationFrame(() => {
        const target = document.getElementById(id);
        if (!target) return;
        const mobile = matchMedia(
          "(max-width: 768px) and (orientation: portrait), (max-width: 599px)",
        ).matches;
        const offset = mobile ? -24 : -104;
        if (lenisRef.current) {
          lenisRef.current.scrollTo(target, { offset, immediate: true });
        } else {
          window.scrollTo({
            top: target.getBoundingClientRect().top + window.scrollY + offset,
            behavior: "instant",
          });
        }
      });
      return () => cancelAnimationFrame(raf);
    }

    lenisRef.current?.scrollTo(0, { immediate: true });
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);

  return children;
}
