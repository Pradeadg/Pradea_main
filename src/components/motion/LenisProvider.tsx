"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { MOVED_SECTION_LINKS } from "@/data/site";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

function landOn(target: HTMLElement, lenis: Lenis | undefined, immediate = false) {
  const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  const top = target.getBoundingClientRect().top + window.scrollY - padding;
  const focus = () => {
    if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
    target.focus({ preventScroll: true });
  };

  if (lenis) {
    lenis.scrollTo(top, { immediate, onComplete: focus });
  } else {
    window.scrollTo({ top, behavior: "instant" });
    focus();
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
        "a[href]",
      );
      if (!anchor || anchor.hasAttribute("download") || (anchor.target && anchor.target !== "_self")) return;
      const { origin, pathname, search, hash } = new URL(anchor.href);
      if (
        origin !== location.origin || pathname !== location.pathname ||
        search !== location.search || !hash
      ) return;
      const target = document.getElementById(hash.slice(1));
      if (!target) return;
      event.preventDefault();
      if (hash !== location.hash) history.pushState(null, "", hash);
      landOn(target, lenisRef.current);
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

  // Resolve legacy Home fragments and land on the destination after a route change.
  useEffect(() => {
    let frame = 0;
    const land = () => {
      cancelAnimationFrame(frame);
      const { hash } = window.location;
      const id = hash.slice(1);
      if (!id) return;
      if (window.location.pathname === "/" && Object.hasOwn(MOVED_SECTION_LINKS, id)) {
        window.location.replace(MOVED_SECTION_LINKS[id]);
        return;
      }
      frame = requestAnimationFrame(() => {
        const target = document.getElementById(id);
        if (target) landOn(target, lenisRef.current, true);
      });
    };
    if (window.location.hash) {
      land();
    } else {
      lenisRef.current?.scrollTo(0, { immediate: true });
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
    window.addEventListener("hashchange", land);
    window.addEventListener("pageshow", land);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", land);
      window.removeEventListener("pageshow", land);
    };
  }, [pathname]);

  return children;
}
