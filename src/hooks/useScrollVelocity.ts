"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import {
  INERTIA_DAMPING_FACTOR,
  MAX_VELOCITY_CAP,
  usePrefersReducedMotion,
  shouldReduceMotion,
} from "../utils/motion";

/**
 * Velocity Marquee Physics Constants
 * Indra Editorial Design System
 */
export const DEFAULT_BASE_VELOCITY = 1.5; // Constant idle translation speed (1.5px/frame)
export const DEFAULT_VELOCITY_DAMPING = INERTIA_DAMPING_FACTOR; // 0.92 inertia damping factor
export const DEFAULT_MAX_VELOCITY = MAX_VELOCITY_CAP; // 50px/frame maximum clamp cap
export const DEFAULT_ACCELERATION_FACTOR = 0.05; // Scroll speed delta sensitivity
export const REDUCED_MOTION_VELOCITY = 0.5; // Fixed low velocity when reduced motion is preferred
export const VELOCITY_CUTOFF = 0.01; // Minimum dynamic velocity threshold

export interface MarqueeItem {
  id?: string;
  text?: string;
  label?: string;
  metadata?: string;
  category?: string;
}

/**
 * Default editorial marquee items showcasing core disciplines and competencies
 */
export const DEFAULT_MARQUEE_ITEMS: MarqueeItem[] = [
  { text: "Digital Product Architecture", metadata: "SaaS & Fintech" },
  { text: "Design Systems Engineering", metadata: "Multi-Brand Scale" },
  { text: "Kinetic Micro-Interactions", metadata: "60 FPS Fluidity" },
  { text: "Accessibility & WCAG 2.1 AA", metadata: "Inclusive Systems" },
  { text: "Full-Stack Prototyping", metadata: "Next.js & React 19" },
  { text: "User Research & Empathy", metadata: "Data-Driven UX" },
];

export interface ScrollVelocityOptions {
  /** Constant base velocity translation under idle state in px/frame (default: 1.5) */
  baseVelocity?: number;
  /** Inertia damping factor for decay towards base velocity (default: 0.92) */
  damping?: number;
  /** Acceleration sensitivity factor proportional to scroll delta (default: 0.05) */
  acceleration?: number;
  /** Velocity clamping limit (default: 50) */
  maxVelocity?: number;
  /** Alias for maxVelocity */
  clampCap?: number;
  /** Fixed low velocity translation applied when prefers-reduced-motion is active (default: 0.5) */
  reducedMotionVelocity?: number;
  /** Disable scroll listener and velocity calculations */
  disabled?: boolean;
}

export interface ScrollVelocityState {
  currentScrollY: number;
  lastScrollY: number;
  deltaY: number;
  direction: number; // 1 (forward/downward) or -1 (inverted/upward)
  dynamicVelocity: number;
  speed: number;
  velocity: number;
  isReducedMotion: boolean;
}

export interface ScrollVelocityController {
  getState: () => ScrollVelocityState;
  getVelocity: () => number;
  getDirection: () => number;
  getDeltaY: () => number;
  getSpeed: () => number;
  step: () => number;
  onScroll: (currentScrollY: number) => void;
  reset: () => void;
  cleanup: () => void;
  setReducedMotion: (reduced: boolean) => void;
}

/**
 * Calculates vertical scroll delta (deltaY = currentScrollY - lastScrollY).
 * Employs finite number guards to prevent NaN and Infinity.
 */
export function calculateScrollDelta(currentScrollY: number, lastScrollY: number): number {
  if (!Number.isFinite(currentScrollY) || !Number.isFinite(lastScrollY)) {
    return 0;
  }
  return currentScrollY - lastScrollY;
}

/**
 * Calculates dynamic velocity acceleration proportional to scroll speed delta.
 * Finite number guarded.
 */
export function calculateVelocityAcceleration(
  deltaY: number,
  accelerationFactor: number = DEFAULT_ACCELERATION_FACTOR
): number {
  if (!Number.isFinite(deltaY) || !Number.isFinite(accelerationFactor)) {
    return 0;
  }
  return Math.abs(deltaY) * accelerationFactor;
}

/**
 * Decays dynamic velocity using exponential inertia damping factor (default: 0.92).
 * Truncates to 0 once dynamic momentum drops below velocity cutoff (0.01).
 * Finite number guarded.
 */
export function stepInertiaDamping(
  dynamicVelocity: number,
  dampingFactor: number = DEFAULT_VELOCITY_DAMPING,
  cutoff: number = VELOCITY_CUTOFF
): number {
  if (
    !Number.isFinite(dynamicVelocity) ||
    !Number.isFinite(dampingFactor) ||
    !Number.isFinite(cutoff)
  ) {
    return 0;
  }
  const decayed = dynamicVelocity * dampingFactor;
  return Math.abs(decayed) < cutoff ? 0 : decayed;
}

/**
 * Clamps signed velocity within [-maxCap, maxCap].
 * Finite number guarded.
 */
export function clampVelocity(
  velocity: number,
  maxCap: number = DEFAULT_MAX_VELOCITY
): number {
  if (!Number.isFinite(velocity)) {
    return 0;
  }
  if (!Number.isFinite(maxCap) || maxCap < 0) {
    return 0;
  }
  return Math.max(-maxCap, Math.min(maxCap, velocity));
}

/**
 * Formats translation coordinate as hardware-accelerated translate3d CSS transform.
 * Protects against NaN/Infinity by defaulting to translate3d(0px, 0, 0).
 */
export function formatTranslate3d(x: number): string {
  if (!Number.isFinite(x)) {
    return "translate3d(0px, 0, 0)";
  }
  return `translate3d(${x}px, 0, 0)`;
}

/**
 * Creates an imperative scroll velocity tracker managing scroll listeners, delta calculations,
 * directional vector inversion, inertia damping, and velocity clamping.
 */
export function createScrollVelocityTracker(
  options: ScrollVelocityOptions & { isReducedMotion?: boolean } = {},
  targetWindow?: Window | (EventTarget & { scrollY?: number; pageYOffset?: number }) | null
): ScrollVelocityController {
  const baseVelocity = Number.isFinite(options.baseVelocity)
    ? (options.baseVelocity as number)
    : DEFAULT_BASE_VELOCITY;
  const damping = Number.isFinite(options.damping)
    ? (options.damping as number)
    : DEFAULT_VELOCITY_DAMPING;
  const acceleration = Number.isFinite(options.acceleration)
    ? (options.acceleration as number)
    : DEFAULT_ACCELERATION_FACTOR;
  const maxVelocity = Number.isFinite(options.clampCap ?? options.maxVelocity)
    ? ((options.clampCap ?? options.maxVelocity) as number)
    : DEFAULT_MAX_VELOCITY;
  const reducedMotionVelocity = Number.isFinite(options.reducedMotionVelocity)
    ? (options.reducedMotionVelocity as number)
    : REDUCED_MOTION_VELOCITY;
  const disabled = Boolean(options.disabled);

  let isReducedMotion = options.isReducedMotion ?? (typeof window !== "undefined" ? shouldReduceMotion() : false);

  let currentScrollY = 0;
  let lastScrollY = 0;
  let deltaY = 0;
  let direction = 1; // 1 = forward (downward scroll), -1 = inverted (upward scroll)
  let dynamicVelocity = 0;

  function computeCurrentSpeed(): number {
    if (isReducedMotion) {
      return reducedMotionVelocity;
    }
    return baseVelocity + dynamicVelocity;
  }

  function computeCurrentVelocity(): number {
    if (isReducedMotion) {
      return reducedMotionVelocity;
    }
    const speed = computeCurrentSpeed();
    return clampVelocity(direction * speed, maxVelocity);
  }

  function onScroll(newScrollY: number): void {
    if (disabled) return;
    if (!Number.isFinite(newScrollY)) return;

    currentScrollY = newScrollY;
    deltaY = calculateScrollDelta(currentScrollY, lastScrollY);
    lastScrollY = currentScrollY;

    if (isReducedMotion) {
      // Dynamic acceleration is disabled under reduced motion
      dynamicVelocity = 0;
      return;
    }

    if (deltaY !== 0) {
      // Translation direction inversion when scrolling upward (deltaY < 0)
      direction = deltaY < 0 ? -1 : 1;

      // Proportional scroll acceleration
      const addedVelocity = calculateVelocityAcceleration(deltaY, acceleration);
      const maxDynamic = Math.max(0, maxVelocity - baseVelocity);
      dynamicVelocity = Math.min(maxDynamic, dynamicVelocity + addedVelocity);
    }
  }

  function step(): number {
    if (!isReducedMotion && dynamicVelocity > 0) {
      // Inertia deceleration returning translation speed smoothly to base velocity
      dynamicVelocity = stepInertiaDamping(dynamicVelocity, damping, VELOCITY_CUTOFF);
    }
    return computeCurrentVelocity();
  }

  function reset(): void {
    deltaY = 0;
    direction = 1;
    dynamicVelocity = 0;
  }

  let scrollListener: (() => void) | null = null;
  const win = targetWindow ?? (typeof window !== "undefined" ? window : null);

  if (win && !disabled && typeof (win as any).addEventListener === "function") {
    currentScrollY = (win as any).scrollY ?? (win as any).pageYOffset ?? 0;
    lastScrollY = currentScrollY;

    scrollListener = () => {
      const scrollY = (win as any).scrollY ?? (win as any).pageYOffset ?? 0;
      onScroll(scrollY);
    };

    (win as any).addEventListener("scroll", scrollListener, { passive: true });
  }

  function cleanup(): void {
    if (win && scrollListener && typeof (win as any).removeEventListener === "function") {
      (win as any).removeEventListener("scroll", scrollListener);
      scrollListener = null;
    }
  }

  return {
    getState: (): ScrollVelocityState => ({
      currentScrollY,
      lastScrollY,
      deltaY,
      direction,
      dynamicVelocity,
      speed: computeCurrentSpeed(),
      velocity: computeCurrentVelocity(),
      isReducedMotion,
    }),
    getVelocity: computeCurrentVelocity,
    getDirection: () => direction,
    getDeltaY: () => deltaY,
    getSpeed: computeCurrentSpeed,
    step,
    onScroll,
    reset,
    cleanup,
    setReducedMotion: (reduced: boolean) => {
      isReducedMotion = reduced;
      if (reduced) {
        dynamicVelocity = 0;
      }
    },
  };
}

export interface ScrollVelocityHookResult {
  velocity: number;
  direction: number;
  deltaY: number;
  speed: number;
  isReducedMotion: boolean;
  getVelocity: () => number;
  getDirection: () => number;
  getDeltaY: () => number;
  getSpeed: () => number;
  step: () => number;
  reset: () => void;
}

/**
 * High-performance React 19 hook for scroll velocity measurement, continuous translation,
 * upward scroll vector inversion, inertia damping, and reduced motion compliance.
 *
 * Attaches a passive window scroll event listener and manages velocity decay damping.
 */
export function useScrollVelocity(
  options: ScrollVelocityOptions = {}
): ScrollVelocityHookResult {
  const prefersReduced = usePrefersReducedMotion();
  const trackerRef = useRef<ScrollVelocityController | null>(null);

  if (!trackerRef.current) {
    trackerRef.current = createScrollVelocityTracker({
      ...options,
      isReducedMotion: prefersReduced,
    });
  }

  useEffect(() => {
    if (trackerRef.current) {
      trackerRef.current.setReducedMotion(prefersReduced);
    }
  }, [prefersReduced]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const tracker = createScrollVelocityTracker(
      {
        ...options,
        isReducedMotion: prefersReduced,
      },
      window
    );
    trackerRef.current = tracker;

    return () => {
      tracker.cleanup();
    };
  }, [
    prefersReduced,
    options.baseVelocity,
    options.damping,
    options.acceleration,
    options.maxVelocity,
    options.clampCap,
    options.reducedMotionVelocity,
    options.disabled,
  ]);

  const getVelocity = useCallback(() => {
    return trackerRef.current?.getVelocity() ?? (prefersReduced ? (options.reducedMotionVelocity ?? REDUCED_MOTION_VELOCITY) : (options.baseVelocity ?? DEFAULT_BASE_VELOCITY));
  }, [prefersReduced, options.reducedMotionVelocity, options.baseVelocity]);

  const getDirection = useCallback(() => {
    return trackerRef.current?.getDirection() ?? 1;
  }, []);

  const getDeltaY = useCallback(() => {
    return trackerRef.current?.getDeltaY() ?? 0;
  }, []);

  const getSpeed = useCallback(() => {
    return trackerRef.current?.getSpeed() ?? (prefersReduced ? (options.reducedMotionVelocity ?? REDUCED_MOTION_VELOCITY) : (options.baseVelocity ?? DEFAULT_BASE_VELOCITY));
  }, [prefersReduced, options.reducedMotionVelocity, options.baseVelocity]);

  const step = useCallback(() => {
    return trackerRef.current?.step() ?? (prefersReduced ? (options.reducedMotionVelocity ?? REDUCED_MOTION_VELOCITY) : (options.baseVelocity ?? DEFAULT_BASE_VELOCITY));
  }, [prefersReduced, options.reducedMotionVelocity, options.baseVelocity]);

  const reset = useCallback(() => {
    trackerRef.current?.reset();
  }, []);

  return {
    velocity: getVelocity(),
    direction: getDirection(),
    deltaY: getDeltaY(),
    speed: getSpeed(),
    isReducedMotion: prefersReduced,
    getVelocity,
    getDirection,
    getDeltaY,
    getSpeed,
    step,
    reset,
  };
}

export default useScrollVelocity;
