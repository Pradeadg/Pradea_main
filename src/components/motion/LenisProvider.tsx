"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { LEGACY_HOME_HASHES } from "@/data/site";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

export default function LenisProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | undefined>(undefined);

  function landOn(target: HTMLElement, immediate: boolean) {
    const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const top = target.getBoundingClientRect().top + window.scrollY - padding;
    const focus = () => {
      if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
      target.focus({ preventScroll: true });
    };
    if (lenisRef.current) {
      lenisRef.current.scrollTo(top, { immediate, onComplete: focus });
      if (immediate) focus();
    } else {
      window.scrollTo({ top, behavior: "instant" });
      focus();
    }
  }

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
      if (location.hash !== hash) history.pushState(null, "", hash);
      landOn(target, false);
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

  // Reconcile the browser's hash landing once the destination has rendered.
  useEffect(() => {
    let frame = 0;
    const observer = new MutationObserver(() => {
      if (document.getElementById(location.hash.slice(1))) resolve();
    });
    const resolve = () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      const { hash } = location;
      if (!hash) return;
      const legacy = pathname === "/" && LEGACY_HOME_HASHES[hash];
      if (legacy) {
        location.replace(legacy);
        return;
      }
      const target = document.getElementById(hash.slice(1));
      if (!target) {
        if (document.readyState === "loading") observer.observe(document.body, { childList: true, subtree: true });
        return;
      }
      frame = requestAnimationFrame(() => landOn(target, true));
    };
    if (location.hash) {
      resolve();
    } else {
      lenisRef.current?.scrollTo(0, { immediate: true });
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
    window.addEventListener("hashchange", resolve);
    window.addEventListener("pageshow", resolve);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", resolve);
      window.removeEventListener("pageshow", resolve);
    };
  }, [pathname]);

  return children;
}
