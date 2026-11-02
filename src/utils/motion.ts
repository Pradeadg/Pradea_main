"use client";

import { useEffect, useState } from "react";
import type { Transition, Variants } from "framer-motion";

/**
 * Shared Kinetic Motion Primitives & Easing Curves
 * Indra Editorial Design System
 */

/**
 * Editorial Kinetic Easing Curve: cubic-bezier(0.16, 1, 0.3, 1)
 * Used across typography reveals, section containers, and layout shifts.
 */
export const KINETIC_EASING = [0.16, 1, 0.3, 1] as const;
export const KINETIC_EASING_CSS = "cubic-bezier(0.16, 1, 0.3, 1)";

/**
 * Editorial Kinetic Duration ranges (0.6s – 0.9s)
 */
export const KINETIC_DURATIONS = {
  fast: 0.6,
  default: 0.75,
  slow: 0.9,
  min: 0.6,
  max: 0.9,
} as const;

/**
 * Standard Kinetic transition definition for framer-motion
 */
export const KINETIC_TRANSITION: Transition = {
  duration: KINETIC_DURATIONS.default,
  ease: KINETIC_EASING,
};

/**
 * Tactile Spring Pill Physics Constants
 * scale: 1.04 hover, scale: 0.97 tap, damping: 20, stiffness: 300
 */
export const SPRING_PILL_HOVER_SCALE = 1.04;
export const SPRING_PILL_TAP_SCALE = 0.97;
export const SPRING_PILL_DAMPING = 20;
export const SPRING_PILL_STIFFNESS = 300;

export const TACTILE_SPRING_PHYSICS = {
  type: "spring" as const,
  damping: SPRING_PILL_DAMPING,
  stiffness: SPRING_PILL_STIFFNESS,
};

export const TACTILE_SPRING_PILL = {
  hover: { scale: SPRING_PILL_HOVER_SCALE },
  tap: { scale: SPRING_PILL_TAP_SCALE },
  transition: TACTILE_SPRING_PHYSICS,
} as const;

export const tactilePillVariants: Variants = {
  initial: { scale: 1 },
  hover: { scale: SPRING_PILL_HOVER_SCALE, transition: TACTILE_SPRING_PHYSICS },
  tap: { scale: SPRING_PILL_TAP_SCALE, transition: TACTILE_SPRING_PHYSICS },
};

/**
 * Card Hover Image Zoom Constants
 * Maximum 1.03 zoom, 400ms ease-out
 */
export const CARD_HOVER_IMAGE_ZOOM_SCALE = 1.03;
export const CARD_HOVER_IMAGE_ZOOM_DURATION = 0.4;
export const CARD_HOVER_IMAGE_ZOOM_DURATION_MS = 400;
export const CARD_HOVER_IMAGE_ZOOM_EASING = "ease-out";
export const CARD_HOVER_IMAGE_ZOOM_TRANSITION = "transform 400ms ease-out";

/**
 * Tool Stack Bento Card Hover Scaling Constants
 * Subtle scale: 1.02 with 300ms ease-out duration on fine-pointer devices
 */
export const TOOL_CARD_HOVER_SCALE = 1.02;
export const TOOL_CARD_HOVER_DURATION_MS = 300;
export const TOOL_CARD_HOVER_DURATION = 0.3;
export const TOOL_CARD_HOVER_EASING = "ease-out";
export const TOOL_CARD_HOVER_TRANSITION = "all 300ms ease-out";

export const TOOL_CARD_HOVER = {
  scale: TOOL_CARD_HOVER_SCALE,
  duration: TOOL_CARD_HOVER_DURATION,
  durationMs: TOOL_CARD_HOVER_DURATION_MS,
  ease: "easeOut" as const,
  cssEasing: TOOL_CARD_HOVER_EASING,
  cssTransition: TOOL_CARD_HOVER_TRANSITION,
} as const;

export const CARD_IMAGE_ZOOM = {
  scale: CARD_HOVER_IMAGE_ZOOM_SCALE,
  duration: CARD_HOVER_IMAGE_ZOOM_DURATION,
  durationMs: CARD_HOVER_IMAGE_ZOOM_DURATION_MS,
  ease: "easeOut" as const,
  cssEasing: CARD_HOVER_IMAGE_ZOOM_EASING,
  cssTransition: CARD_HOVER_IMAGE_ZOOM_TRANSITION,
  transition: {
    duration: CARD_HOVER_IMAGE_ZOOM_DURATION,
    ease: "easeOut",
  },
} as const;

/**
 * Immediate / zero-duration fallback transitions for reduced motion
 */
export const REDUCED_MOTION_TRANSITION: Transition = {
  duration: 0,
  ease: "linear",
};

export const IMMEDIATE_OPACITY_TRANSITION: Transition = {
  duration: 0,
  ease: "linear",
};

/**
 * Pure utility to inspect whether the user prefers reduced motion
 */
export function shouldReduceMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * React hook to listen to user's prefers-reduced-motion preference in real-time
 */
export function usePrefersReducedMotion(): boolean {
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    return shouldReduceMotion();
  });

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mediaQuery.matches);

    const handler = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
    };

    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", handler);
      return () => mediaQuery.removeEventListener("change", handler);
    } else if (typeof (mediaQuery as any).addListener === "function") {
      (mediaQuery as any).addListener(handler);
      return () => (mediaQuery as any).removeListener(handler);
    }
  }, []);

  return reducedMotion;
}

/**
 * Return accessible transition: fallback immediate transition when reduced motion is preferred
 */
export function getAccessibleTransition<T extends Record<string, any>>(
  standardTransition: T,
  reducedMotionFallback: Record<string, any> = REDUCED_MOTION_TRANSITION,
  forceReduced?: boolean
): Record<string, any> {
  const isReduced = forceReduced !== undefined ? forceReduced : shouldReduceMotion();
  return isReduced ? reducedMotionFallback : standardTransition;
}

/**
 * Converts motion variants into accessible fallbacks when reduced motion is enabled,
 * replacing spatial movement/transforms with immediate opacity transitions.
 */
export function getAccessibleVariants(
  standardVariants: Variants,
  options: { forceReduced?: boolean } = {}
): Variants {
  const isReduced = options.forceReduced !== undefined ? options.forceReduced : shouldReduceMotion();
  if (!isReduced) {
    return standardVariants;
  }

  const accessibleVariants: Variants = {};
  for (const [key, variant] of Object.entries(standardVariants)) {
    if (typeof variant === "object" && variant !== null) {
      accessibleVariants[key] = {
        ...variant,
        x: 0,
        y: 0,
        scale: 1,
        rotate: 0,
        skewX: 0,
        skewY: 0,
        transition: REDUCED_MOTION_TRANSITION,
      };
    } else {
      accessibleVariants[key] = variant;
    }
  }
  return accessibleVariants;
}

/**
 * Kinetic text & element reveal animation variants (staggerChildren: 0.05, custom easing)
 */
export const kineticStaggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.05,
    },
  },
};

export const kineticRevealItem: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: KINETIC_TRANSITION,
  },
};
