"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion, useAnimationControls } from "framer-motion";
import type Lenis from "lenis";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

export interface HeroTransitionState {
  href: string;
  slug: string;
  rect: { top: number; left: number; width: number; height: number };
  borderRadius: string;
  backgroundColor: string;
}

interface PageTransitionContextValue {
  heroTransition: HeroTransitionState | null;
  setHeroTransition: (state: HeroTransitionState) => void;
  clearHeroTransition: () => void;
  navigateTo: (href: string) => void;
}

const PageTransitionContext = createContext<PageTransitionContextValue>({
  heroTransition: null,
  setHeroTransition: () => {},
  clearHeroTransition: () => {},
  navigateTo: () => {},
});

export function usePageTransition() {
  return useContext(PageTransitionContext);
}

export function resetScrollToTop() {
  if (typeof window === "undefined") return;
  window.__lenis?.scrollTo(0, { immediate: true });
  window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
}

function resolveBackgroundColor(el: HTMLElement): string {
  const bg = getComputedStyle(el).backgroundColor;
  const isTransparent = bg === "rgba(0, 0, 0, 0)" || bg === "transparent";
  if (!isTransparent) return bg;
  if (el.firstElementChild instanceof HTMLElement) {
    const childBg = getComputedStyle(el.firstElementChild).backgroundColor;
    if (childBg !== "rgba(0, 0, 0, 0)" && childBg !== "transparent") {
      return childBg;
    }
  }
  return "#1c1c1c";
}

function getTargetCoverBox() {
  const vw = window.innerWidth;
  const root = document.documentElement;
  const styles = getComputedStyle(root);
  const pad = parseFloat(styles.getPropertyValue("--container-pad"));
  const maxWidth = parseFloat(styles.getPropertyValue("--container-max"));
  const layoutWidth = root.clientWidth;
  const width = Math.min(maxWidth, layoutWidth) - 2 * pad;
  const left = (layoutWidth - width) / 2;
  const coverPadTop = vw <= 768 ? 48 : Math.min(132, Math.max(96, vw * 0.1));
  const backRowOffset = vw <= 768 ? 64 : 68;
  const top = coverPadTop + backRowOffset;
  const height = (2 / 3) * width;
  const borderRadius = vw <= 768 ? "8px" : "12px";
  return { top, left, width, height, borderRadius };
}

function HeroTransitionOverlay() {
  const { heroTransition, clearHeroTransition } = usePageTransition();
  const router = useRouter();
  const pathname = usePathname();
  const controls = useAnimationControls();
  const [active, setActive] = useState<HeroTransitionState | null>(null);
  const activePathRef = useRef(pathname);
  const navigatingRef = useRef(false);

  useEffect(() => {
    if (heroTransition && !navigatingRef.current) {
      navigatingRef.current = true;
      setActive(heroTransition);
    }
  }, [heroTransition]);

  useLayoutEffect(() => {
    if (!active) return;
    document.documentElement.setAttribute("data-hero-exit", "");
    return () => {
      document.documentElement.removeAttribute("data-hero-exit");
    };
  }, [active]);

  useEffect(() => {
    if (!active) return;

    let cancelled = false;
    const targetBox = getTargetCoverBox();

    const frame = requestAnimationFrame(() => {
      if (cancelled) return;
      controls
        .start({
          top: targetBox.top,
          left: targetBox.left,
          width: targetBox.width,
          height: targetBox.height,
          borderRadius: targetBox.borderRadius,
          opacity: 1,
          transition: {
            duration: 0.75,
            ease: [0.76, 0, 0.24, 1],
          },
        })
        .then(() => {
          if (cancelled) return;
          resetScrollToTop();
          router.push(active.href, { scroll: false });
        });
    });

    // Safety fallback in case route does not change (e.g. same route or aborted)
    const fallbackTimer = window.setTimeout(() => {
      if (cancelled) return;
      document.documentElement.removeAttribute("data-hero-exit");
      resetScrollToTop();
      setActive(null);
      clearHeroTransition();
      navigatingRef.current = false;
    }, 1800);

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      window.clearTimeout(fallbackTimer);
    };
  }, [active, clearHeroTransition, controls, router]);

  useEffect(() => {
    const changed = activePathRef.current !== pathname;
    activePathRef.current = pathname;
    if (!changed || !active) return;

    document.documentElement.removeAttribute("data-hero-exit");
    resetScrollToTop();

    const raf = requestAnimationFrame(() => {
      resetScrollToTop();
      const coverEl = document.querySelector("[data-cover-img]");
      if (coverEl) {
        const rect = coverEl.getBoundingClientRect();
        controls.set({
          top: rect.top,
          left: rect.left,
          width: rect.width,
          height: rect.height,
        });
      }
      controls.set({ opacity: 0 });
      setActive(null);
      clearHeroTransition();
      navigatingRef.current = false;
    });

    return () => cancelAnimationFrame(raf);
  }, [pathname, active, clearHeroTransition, controls]);

  if (!active) return null;

  return (
    <motion.div
      aria-hidden="true"
      data-testid="page-transition-overlay"
      initial={{
        top: active.rect.top,
        left: active.rect.left,
        width: active.rect.width,
        height: active.rect.height,
        borderRadius: active.borderRadius,
        opacity: 1,
      }}
      animate={controls}
      style={{
        position: "fixed",
        zIndex: 10061,
        overflow: "hidden",
        pointerEvents: "none",
        backgroundColor: active.backgroundColor,
        border: "1px solid var(--color-wine-4)",
      }}
    />
  );
}

export function TransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [heroTransition, setHeroTransitionState] =
    useState<HeroTransitionState | null>(null);
  const prevPathnameRef = useRef(pathname);

  const navigateTo = useCallback(
    (href: string) => {
      if (href === pathname) {
        resetScrollToTop();
        return;
      }
      if (!href.includes("#")) {
        resetScrollToTop();
      }
      router.push(href, href.includes("#") ? { scroll: false } : undefined);
    },
    [pathname, router],
  );

  const setHeroTransition = useCallback((state: HeroTransitionState) => {
    setHeroTransitionState(state);
  }, []);

  const clearHeroTransition = useCallback(() => {
    setHeroTransitionState(null);
  }, []);

  // Ensure every route change without a hash lands cleanly at scrollY === 0
  useEffect(() => {
    if (prevPathnameRef.current !== pathname) {
      prevPathnameRef.current = pathname;
      if (!window.location.hash) {
        resetScrollToTop();
        const raf = requestAnimationFrame(() => resetScrollToTop());
        return () => cancelAnimationFrame(raf);
      }
    }
  }, [pathname]);

  return (
    <PageTransitionContext.Provider
      value={{
        heroTransition,
        setHeroTransition,
        clearHeroTransition,
        navigateTo,
      }}
    >
      {children}
      <HeroTransitionOverlay />
    </PageTransitionContext.Provider>
  );
}

export function TransitionLink({
  href,
  slug,
  children,
  className,
  "aria-label": ariaLabel,
  onPointerMove,
  onPointerEnter,
  onPointerLeave,
  onClick,
}: {
  href: string;
  slug: string;
  children: ReactNode;
  className?: string;
  "aria-label"?: string;
  onPointerMove?: (e: PointerEvent<HTMLAnchorElement>) => void;
  onPointerEnter?: (e: PointerEvent<HTMLAnchorElement>) => void;
  onPointerLeave?: (e: PointerEvent<HTMLAnchorElement>) => void;
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
}) {
  const { navigateTo, setHeroTransition } = usePageTransition();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (
      e.defaultPrevented ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      href.startsWith("http") ||
      href.startsWith("mailto:")
    ) {
      return;
    }

    e.preventDefault();

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      navigateTo(href);
      return;
    }

    const workImg = e.currentTarget.querySelector("[data-work-img]");
    if (workImg instanceof HTMLElement) {
      const rect = workImg.getBoundingClientRect();
      const computed = getComputedStyle(workImg);
      setHeroTransition({
        href,
        slug,
        rect: {
          top: rect.top,
          left: rect.left,
          width: rect.width,
          height: rect.height,
        },
        borderRadius: computed.borderRadius || "12px",
        backgroundColor: resolveBackgroundColor(workImg),
      });
    } else {
      navigateTo(href);
    }
  };

  return (
    <a
      href={href}
      className={className}
      aria-label={ariaLabel}
      onClick={handleClick}
      onPointerMove={onPointerMove}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
    >
      {children}
    </a>
  );
}
