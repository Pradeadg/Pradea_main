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

/**
 * Kinetic Spring Physics Parameters (TASK-148 / TASK-150)
 * stiffness: 0.05, damping: 0.85, repelRadius: 120px, convergence tolerance: 0.01px
 */
export const SPRING_PHYSICS = {
  stiffness: 0.05,
  damping: 0.85,
  repelRadius: 120,
  tolerance: 0.01,
} as const;

export const SPRING_STIFFNESS = 0.05;
export const SPRING_DAMPING = 0.85;
export const SPRING_REPEL_RADIUS = 120;
export const SPRING_CONVERGENCE_TOLERANCE = 0.01;

/**
 * Velocity Clamping and Scroll Inertia Attenuation Constants
 */
export const MAX_VELOCITY_CAP = 50;
export const INERTIA_DAMPING_FACTOR = 0.92;

export const SCROLL_PHYSICS = {
  inertiaDamping: INERTIA_DAMPING_FACTOR,
  maxVelocityCap: MAX_VELOCITY_CAP,
  velocityCutoff: 0.01,
} as const;

export interface SpringParticleState {
  position: number;
  velocity: number;
}

/**
 * Calculates Hooke's law restorative displacement / force towards target equilibrium:
 * F = -k * (current - target)
 * Guarantees finite numbers via Number.isFinite check.
 */
export function calculateRestorativeDisplacement(
  current: number,
  target: number,
  stiffness: number = SPRING_PHYSICS.stiffness
): number {
  if (!Number.isFinite(current) || !Number.isFinite(target) || !Number.isFinite(stiffness)) {
    return 0;
  }
  return -stiffness * (current - target);
}

/**
 * Hooke's law force alias: F = -k * displacement
 */
export function calculateHookeForce(
  displacement: number,
  stiffness: number = SPRING_PHYSICS.stiffness
): number {
  if (!Number.isFinite(displacement) || !Number.isFinite(stiffness)) {
    return 0;
  }
  return -stiffness * displacement;
}

/**
 * Executes a single discrete spring simulation integration step.
 * Returns updated position and velocity.
 */
export function stepSpring(
  state: SpringParticleState,
  target: number,
  stiffness: number = SPRING_PHYSICS.stiffness,
  damping: number = SPRING_PHYSICS.damping
): SpringParticleState {
  if (!Number.isFinite(state.position) || !Number.isFinite(state.velocity)) {
    return { position: target, velocity: 0 };
  }
  const force = -stiffness * (state.position - target);
  const velocity = (state.velocity + force) * damping;
  const position = state.position + velocity;
  return { position, velocity };
}

/**
 * Simulates spring damping convergence towards target equilibrium.
 * Validates that position converges within the specified tolerance (default 0.01px).
 */
export function simulateSpringConvergence(
  initialPosition: number,
  targetPosition: number,
  stiffness: number = SPRING_PHYSICS.stiffness,
  damping: number = SPRING_PHYSICS.damping,
  tolerance: number = SPRING_PHYSICS.tolerance,
  maxIterations: number = 1000
): {
  converged: boolean;
  iterations: number;
  finalPosition: number;
  finalVelocity: number;
} {
  let state: SpringParticleState = {
    position: Number.isFinite(initialPosition) ? initialPosition : targetPosition,
    velocity: 0,
  };
  let iterations = 0;

  while (iterations < maxIterations) {
    iterations++;
    state = stepSpring(state, targetPosition, stiffness, damping);
    const displacement = Math.abs(state.position - targetPosition);
    const speed = Math.abs(state.velocity);
    if (displacement <= tolerance && speed <= tolerance) {
      return {
        converged: true,
        iterations,
        finalPosition: state.position,
        finalVelocity: state.velocity,
      };
    }
  }

  return {
    converged: Math.abs(state.position - targetPosition) <= tolerance,
    iterations,
    finalPosition: state.position,
    finalVelocity: state.velocity,
  };
}

export interface RepulsionVector {
  dx: number;
  dy: number;
  distance: number;
  angle: number;
  force: number;
  vx: number;
  vy: number;
}

/**
 * Computes repulsion angle and force vector for points within repelRadius (default 120px).
 * Points outside repelRadius have 0 force.
 * Employs Number.isFinite guards to prevent NaN/Infinity.
 */
export function calculateRepulsionVector(
  pointX: number,
  pointY: number,
  originX: number,
  originY: number,
  repelRadius: number = SPRING_PHYSICS.repelRadius
): RepulsionVector {
  if (
    !Number.isFinite(pointX) ||
    !Number.isFinite(pointY) ||
    !Number.isFinite(originX) ||
    !Number.isFinite(originY) ||
    !Number.isFinite(repelRadius)
  ) {
    return { dx: 0, dy: 0, distance: 0, angle: 0, force: 0, vx: 0, vy: 0 };
  }

  const dx = pointX - originX;
  const dy = pointY - originY;
  const distance = Math.sqrt(dx * dx + dy * dy);

  if (distance >= repelRadius || repelRadius <= 0) {
    return {
      dx,
      dy,
      distance,
      angle: Math.atan2(dy, dx),
      force: 0,
      vx: 0,
      vy: 0,
    };
  }

  if (distance === 0) {
    return {
      dx: 0,
      dy: 0,
      distance: 0,
      angle: 0,
      force: 1,
      vx: 1,
      vy: 0,
    };
  }

  const angle = Math.atan2(dy, dx);
  const force = (repelRadius - distance) / repelRadius;
  const vx = Math.cos(angle) * force;
  const vy = Math.sin(angle) * force;

  return {
    dx,
    dy,
    distance,
    angle,
    force,
    vx,
    vy,
  };
}

/**
 * Attenuates inertia using exponential decay damping factor (default 0.92).
 * Guarded with Number.isFinite.
 */
export function attenuateInertia(
  velocity: number,
  dampingFactor: number = INERTIA_DAMPING_FACTOR
): number {
  if (!Number.isFinite(velocity) || !Number.isFinite(dampingFactor)) {
    return 0;
  }
  return velocity * dampingFactor;
}

/**
 * Decays scroll velocity using inertia damping factor (default 0.92) with a threshold cutoff.
 * Guarded with Number.isFinite.
 */
export function decayScrollVelocity(
  velocity: number,
  dampingFactor: number = INERTIA_DAMPING_FACTOR,
  cutoff: number = 0.01
): number {
  if (!Number.isFinite(velocity) || !Number.isFinite(dampingFactor) || !Number.isFinite(cutoff)) {
    return 0;
  }
  const decayed = velocity * dampingFactor;
  return Math.abs(decayed) < cutoff ? 0 : decayed;
}

/**
 * Clamps velocity to [-MAX_VELOCITY_CAP, MAX_VELOCITY_CAP].
 * Guarded with Number.isFinite.
 */
export function clampVelocity(
  velocity: number,
  maxCap: number = MAX_VELOCITY_CAP
): number {
  if (!Number.isFinite(velocity)) {
    return 0;
  }
  if (!Number.isFinite(maxCap) || maxCap < 0) {
    return 0;
  }
  return Math.max(-maxCap, Math.min(maxCap, velocity));
}
