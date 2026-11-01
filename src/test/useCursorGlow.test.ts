/**
 * Unit Tests for Cursor Glow Hook and Kinetic Motion Utilities
 * Validates React 19 typing, passive event listener attachment,
 * CSS custom property setting, fine-pointer gating, and motion physics constants.
 */

import { attachCursorGlow, isFinePointerDevice } from "../hooks/useCursorGlow";
import {
  KINETIC_EASING,
  KINETIC_EASING_CSS,
  KINETIC_DURATIONS,
  SPRING_PILL_HOVER_SCALE,
  SPRING_PILL_TAP_SCALE,
  SPRING_PILL_DAMPING,
  SPRING_PILL_STIFFNESS,
  TACTILE_SPRING_PHYSICS,
  TACTILE_SPRING_PILL,
  CARD_HOVER_IMAGE_ZOOM_SCALE,
  CARD_HOVER_IMAGE_ZOOM_DURATION_MS,
  CARD_HOVER_IMAGE_ZOOM_EASING,
  CARD_IMAGE_ZOOM,
  REDUCED_MOTION_TRANSITION,
  shouldReduceMotion,
  getAccessibleTransition,
  getAccessibleVariants,
} from "../utils/motion";

// ─── MOCK DOM INFRASTRUCTURE FOR NODE.JS ENVIRONMENT ───

interface ListenerRecord {
  type: string;
  listener: (e: any) => void;
  options?: any;
}

class MockStyle {
  private props: Map<string, string> = new Map();

  setProperty(name: string, value: string): void {
    this.props.set(name, value);
  }

  getPropertyValue(name: string): string {
    return this.props.get(name) || "";
  }
}

class MockElement {
  style = new MockStyle();
  listeners: ListenerRecord[] = [];
  boundingClientRect = { left: 50, top: 100, width: 300, height: 200 };

  getBoundingClientRect() {
    return this.boundingClientRect;
  }

  addEventListener(type: string, listener: (e: any) => void, options?: any) {
    this.listeners.push({ type, listener, options });
  }

  removeEventListener(type: string, listener: (e: any) => void) {
    this.listeners = this.listeners.filter(
      (l) => !(l.type === type && l.listener === listener)
    );
  }

  dispatchEvent(event: { type: string; clientX: number; clientY: number }) {
    const matching = this.listeners.filter((l) => l.type === event.type);
    for (const record of matching) {
      record.listener(event);
    }
  }
}

// Global window mock helper
function setupMockWindow(mediaMatches: Record<string, boolean> = {}) {
  const originalWindow = (globalThis as any).window;

  (globalThis as any).window = {
    matchMedia: (query: string) => ({
      matches: Boolean(mediaMatches[query]),
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  };

  return () => {
    (globalThis as any).window = originalWindow;
  };
}

// ─── TEST SUITE EXECUTION ───

export function runCursorGlowAndMotionTests(): {
  success: boolean;
  results: Array<{ name: string; passed: boolean; message?: string }>;
} {
  const results: Array<{ name: string; passed: boolean; message?: string }> = [];

  function assert(name: string, condition: boolean, message?: string) {
    results.push({ name, passed: condition, message });
  }

  // 1. Fine-Pointer Gating: Bypass on coarse/touch screens
  {
    const restore = setupMockWindow({
      "(hover: hover) and (pointer: fine)": false,
    });
    const mockElem = new MockElement() as unknown as HTMLElement;
    const cleanup = attachCursorGlow(mockElem);

    assert(
      "TASK-016: Fine-pointer gating suppresses listener on coarse/touch screens",
      (mockElem as any).listeners.length === 0 && cleanup === undefined,
      `Expected 0 listeners, got ${(mockElem as any).listeners.length}`
    );
    assert(
      "TASK-016: isFinePointerDevice() returns false on coarse devices",
      isFinePointerDevice() === false
    );
    restore();
  }

  // 2. Passive Listener Attachment on fine-pointer devices
  {
    const restore = setupMockWindow({
      "(hover: hover) and (pointer: fine)": true,
    });
    const mockElem = new MockElement() as unknown as HTMLElement;
    const cleanup = attachCursorGlow(mockElem);

    const listeners = (mockElem as any).listeners as ListenerRecord[];
    const pointerMoveListener = listeners.find((l) => l.type === "pointermove");

    assert(
      "TASK-015: Attaches pointermove listener on fine-pointer devices",
      pointerMoveListener !== undefined
    );
    assert(
      "TASK-015: pointermove listener uses passive: true for scroll performance",
      pointerMoveListener?.options?.passive === true
    );
    assert(
      "TASK-016: isFinePointerDevice() returns true on fine pointer screens",
      isFinePointerDevice() === true
    );

    // 3. CSS Custom Property updates on pointermove without component re-renders
    (mockElem as any).dispatchEvent({
      type: "pointermove",
      clientX: 120, // 120 - rect.left(50) = 70px
      clientY: 250, // 250 - rect.top(100) = 150px
    });

    const mouseX = (mockElem as any).style.getPropertyValue("--mouse-x");
    const mouseY = (mockElem as any).style.getPropertyValue("--mouse-y");
    const glowColor = (mockElem as any).style.getPropertyValue("--glow-color");
    const glowRadius = (mockElem as any).style.getPropertyValue("--glow-radius");

    assert(
      "TASK-015: --mouse-x computed relative to element bounds (70px)",
      mouseX === "70px",
      `Expected 70px, got ${mouseX}`
    );
    assert(
      "TASK-015: --mouse-y computed relative to element bounds (150px)",
      mouseY === "150px",
      `Expected 150px, got ${mouseY}`
    );
    assert(
      "TASK-015: Default --glow-color is subtle warm gold tint",
      glowColor === "rgba(255, 221, 26, 0.08)",
      `Got ${glowColor}`
    );
    assert(
      "TASK-015: Default --glow-radius is 350px",
      glowRadius === "350px",
      `Got ${glowRadius}`
    );

    // 4. Custom options for glowColor and glowRadius
    const customElem = new MockElement() as unknown as HTMLElement;
    const customCleanup = attachCursorGlow(customElem, {
      glowColor: "rgba(255, 221, 26, 0.15)",
      glowRadius: "450px",
    });

    (customElem as any).dispatchEvent({
      type: "pointermove",
      clientX: 80,
      clientY: 130,
    });

    assert(
      "TASK-015: Custom glowColor applied to inline style",
      (customElem as any).style.getPropertyValue("--glow-color") === "rgba(255, 221, 26, 0.15)"
    );
    assert(
      "TASK-015: Custom glowRadius applied to inline style",
      (customElem as any).style.getPropertyValue("--glow-radius") === "450px"
    );

    // 5. Cleanup removes listener
    if (cleanup) {
      cleanup();
    }
    assert(
      "TASK-015: Cleanup removes pointermove listener on unmount/effect cleanup",
      (mockElem as any).listeners.length === 0
    );

    if (customCleanup) {
      customCleanup();
    }
    assert(
      "TASK-015: Custom cleanup removes listeners completely",
      (customElem as any).listeners.length === 0
    );

    restore();
  }

  // 6. Kinetic Motion Curves (TASK-017 / Requirements 2.1)
  {
    assert(
      "TASK-017: Easing curve is [0.16, 1, 0.3, 1]",
      KINETIC_EASING[0] === 0.16 &&
        KINETIC_EASING[1] === 1 &&
        KINETIC_EASING[2] === 0.3 &&
        KINETIC_EASING[3] === 1
    );
    assert(
      "TASK-017: Easing curve CSS string matches cubic-bezier(0.16, 1, 0.3, 1)",
      KINETIC_EASING_CSS === "cubic-bezier(0.16, 1, 0.3, 1)"
    );
    assert(
      "TASK-017: Motion durations range between 0.6s and 0.9s",
      KINETIC_DURATIONS.min >= 0.6 &&
        KINETIC_DURATIONS.max <= 0.9 &&
        KINETIC_DURATIONS.default >= 0.6 &&
        KINETIC_DURATIONS.default <= 0.9
    );
  }

  // 7. Tactile Spring Pill Physics Constants (TASK-017 / Requirements 2.4)
  {
    assert(
      "TASK-017: Spring pill hover scale is 1.04",
      SPRING_PILL_HOVER_SCALE === 1.04 && TACTILE_SPRING_PILL.hover.scale === 1.04
    );
    assert(
      "TASK-017: Spring pill tap scale is 0.97",
      SPRING_PILL_TAP_SCALE === 0.97 && TACTILE_SPRING_PILL.tap.scale === 0.97
    );
    assert(
      "TASK-017: Spring pill physics damping is 20",
      SPRING_PILL_DAMPING === 20 && TACTILE_SPRING_PHYSICS.damping === 20
    );
    assert(
      "TASK-017: Spring pill physics stiffness is 300",
      SPRING_PILL_STIFFNESS === 300 && TACTILE_SPRING_PHYSICS.stiffness === 300
    );
  }

  // 8. Card Hover Image Zoom Constants (TASK-017 / Requirements 2.6)
  {
    assert(
      "TASK-017: Card image zoom maximum scale is 1.03",
      CARD_HOVER_IMAGE_ZOOM_SCALE === 1.03 && CARD_IMAGE_ZOOM.scale === 1.03
    );
    assert(
      "TASK-017: Card image zoom duration is 400ms",
      CARD_HOVER_IMAGE_ZOOM_DURATION_MS === 400 && CARD_IMAGE_ZOOM.durationMs === 400
    );
    assert(
      "TASK-017: Card image zoom easing is ease-out",
      CARD_HOVER_IMAGE_ZOOM_EASING === "ease-out" && CARD_IMAGE_ZOOM.cssEasing === "ease-out"
    );
  }

  // 9. Reduced-Motion Detection & Immediate Fallback Transitions (TASK-017 / Requirements 2.5)
  {
    // Standard environment (no reduced motion)
    const restoreStandard = setupMockWindow({
      "(prefers-reduced-motion: reduce)": false,
    });
    assert(
      "TASK-017: shouldReduceMotion() false when prefers-reduced-motion is inactive",
      shouldReduceMotion() === false
    );
    const standardTransition = getAccessibleTransition({ duration: 0.75, ease: KINETIC_EASING });
    assert(
      "TASK-017: Standard transition preserved when reduced motion is inactive",
      standardTransition.duration === 0.75
    );
    restoreStandard();

    // Reduced-motion environment
    const restoreReduced = setupMockWindow({
      "(prefers-reduced-motion: reduce)": true,
    });
    assert(
      "TASK-017: shouldReduceMotion() true when prefers-reduced-motion: reduce is enabled",
      shouldReduceMotion() === true
    );
    const reducedTransition = getAccessibleTransition({ duration: 0.75, ease: KINETIC_EASING });
    assert(
      "TASK-017: Fallback immediate opacity transition (duration: 0) when reduced motion is enabled",
      reducedTransition.duration === 0 && reducedTransition.ease === "linear"
    );

    const testVariants = {
      initial: { opacity: 0, y: 20, scale: 0.95 },
      animate: { opacity: 1, y: 0, scale: 1 },
    };
    const accessibleVariants = getAccessibleVariants(testVariants, { forceReduced: true });
    assert(
      "TASK-017: Accessible variants neutralize spatial offset y to 0",
      (accessibleVariants.initial as any).y === 0 && (accessibleVariants.animate as any).y === 0
    );
    assert(
      "TASK-017: Accessible variants neutralize scale to 1",
      (accessibleVariants.initial as any).scale === 1 && (accessibleVariants.animate as any).scale === 1
    );
    assert(
      "TASK-017: Accessible variants apply REDUCED_MOTION_TRANSITION",
      (accessibleVariants.initial as any).transition.duration === 0
    );
    restoreReduced();
  }

  const allPassed = results.every((r) => r.passed);
  return { success: allPassed, results };
}

// Execute test suite when run
const { success, results } = runCursorGlowAndMotionTests();
console.log("=== Kinetic Motion & Cursor Glow Verification Suite ===");
results.forEach((r) => {
  const mark = r.passed ? "PASS" : "FAIL";
  const detail = r.message ? ` (${r.message})` : "";
  console.log(`[${mark}] ${r.name}${detail}`);
});
if (!success && typeof process !== "undefined") {
  process.exit(1);
}
