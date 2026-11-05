/**
 * Comprehensive Unit and Hook Test Suite for Scroll Velocity and Marquee Translation
 * TASK-160 / TASK-161 / TASK-162 (Subtasks 5.1 & 5.2)
 *
 * Verifies:
 * 1. Scroll delta calculations (deltaY = currentScrollY - lastScrollY) with finite guards.
 * 2. Constant base velocity translation (1.5px/frame) under idle / non-scrolling state.
 * 3. Dynamic velocity acceleration proportional to scroll speed delta.
 * 4. Inertia deceleration returning translation speed smoothly to base velocity via damping factor 0.92.
 * 5. Upward scroll vector inversion when deltaY < 0.
 * 6. Velocity clamping to MAX_VELOCITY_CAP (50) and finite number guards against NaN/Infinity.
 * 7. Prefers-reduced-motion compliance: disabled dynamic acceleration and fixed low-velocity fallback.
 * 8. Passive scroll listener attachment and unmount cleanup.
 * 9. VelocityMarquee component implementation, hardware-accelerated translate3d, and editorial tokens.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  DEFAULT_BASE_VELOCITY,
  DEFAULT_VELOCITY_DAMPING,
  DEFAULT_MAX_VELOCITY,
  DEFAULT_ACCELERATION_FACTOR,
  REDUCED_MOTION_VELOCITY,
  VELOCITY_CUTOFF,
  DEFAULT_MARQUEE_ITEMS,
  type MarqueeItem,
  type ScrollVelocityOptions,
  type ScrollVelocityState,
  calculateScrollDelta,
  calculateVelocityAcceleration,
  stepInertiaDamping,
  clampVelocity,
  formatTranslate3d,
  createScrollVelocityTracker,
} from "../hooks/useScrollVelocity";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function assert(condition: boolean, message: string) {
  if (!condition) {
    throw new Error(`[FAIL] ${message}`);
  }
  console.log(`[PASS] ${message}`);
}

// ─── MOCK WINDOW FOR PASSIVE EVENT LISTENER AND SCROLL VERIFICATION ───

interface MockListener {
  type: string;
  listener: (e?: any) => void;
  options?: any;
}

class MockScrollWindow {
  scrollY: number = 0;
  listeners: MockListener[] = [];

  addEventListener(type: string, listener: (e?: any) => void, options?: any) {
    this.listeners.push({ type, listener, options });
  }

  removeEventListener(type: string, listener: (e?: any) => void) {
    this.listeners = this.listeners.filter(
      (l) => !(l.type === type && l.listener === listener)
    );
  }

  emitScroll(newScrollY: number) {
    this.scrollY = newScrollY;
    const matching = this.listeners.filter((l) => l.type === "scroll");
    for (const record of matching) {
      record.listener();
    }
  }
}

export function runScrollVelocityTests() {
  console.log("=== Running Scroll Velocity & VelocityMarquee Verification Suite ===");

  // ───────────────────────────────────────────────────────────────────────────
  // 1. Delta Calculations (deltaY = currentScrollY - lastScrollY)
  // ───────────────────────────────────────────────────────────────────────────
  console.log("\n--- 1. Scroll Delta Calculations ---");

  // Downward scroll delta (positive)
  const downDelta = calculateScrollDelta(150, 50);
  assert(downDelta === 100, `Downward scroll delta: current 150 - last 50 = 100 (got ${downDelta})`);

  // Upward scroll delta (negative)
  const upDelta = calculateScrollDelta(40, 160);
  assert(upDelta === -120, `Upward scroll delta: current 40 - last 160 = -120 (got ${upDelta})`);

  // Stationary / idle delta
  const idleDelta = calculateScrollDelta(200, 200);
  assert(idleDelta === 0, `Idle state delta: current 200 - last 200 = 0 (got ${idleDelta})`);

  // Finite number guards preventing NaN or Infinity
  assert(calculateScrollDelta(NaN, 50) === 0, "calculateScrollDelta guards NaN currentScrollY with 0");
  assert(calculateScrollDelta(50, NaN) === 0, "calculateScrollDelta guards NaN lastScrollY with 0");
  assert(calculateScrollDelta(Infinity, 50) === 0, "calculateScrollDelta guards Infinity with 0");
  assert(calculateScrollDelta(50, -Infinity) === 0, "calculateScrollDelta guards -Infinity with 0");

  // Tracker scroll delta updating
  const deltaTracker = createScrollVelocityTracker({ baseVelocity: 1.5 });
  deltaTracker.onScroll(100);
  assert(deltaTracker.getDeltaY() === 100, `Tracker correctly computes initial deltaY = 100 (got ${deltaTracker.getDeltaY()})`);
  deltaTracker.onScroll(250);
  assert(deltaTracker.getDeltaY() === 150, `Tracker updates deltaY on subsequent scroll = 150 (got ${deltaTracker.getDeltaY()})`);
  deltaTracker.onScroll(210);
  assert(deltaTracker.getDeltaY() === -40, `Tracker updates deltaY on upward scroll = -40 (got ${deltaTracker.getDeltaY()})`);

  // ───────────────────────────────────────────────────────────────────────────
  // 2. Constant Base Velocity Translation under Idle State (1.5px/frame)
  // ───────────────────────────────────────────────────────────────────────────
  console.log("\n--- 2. Constant Base Velocity Translation under Idle State ---");

  assert(DEFAULT_BASE_VELOCITY === 1.5, `DEFAULT_BASE_VELOCITY is 1.5px/frame (got ${DEFAULT_BASE_VELOCITY})`);

  const idleTracker = createScrollVelocityTracker({ baseVelocity: 1.5 });
  assert(idleTracker.getVelocity() === 1.5, `Idle velocity is exactly base velocity 1.5px/frame (got ${idleTracker.getVelocity()})`);
  assert(idleTracker.getSpeed() === 1.5, `Idle speed magnitude is 1.5px/frame (got ${idleTracker.getSpeed()})`);

  // Verify multiple consecutive step() frames remain constant at 1.5px/frame
  let remainsConstant = true;
  for (let i = 0; i < 20; i++) {
    const v = idleTracker.step();
    if (v !== 1.5) remainsConstant = false;
  }
  assert(remainsConstant, "Translation speed remains constant at 1.5px/frame across 20 idle frames");

  // Custom base velocity configuration
  const customTracker = createScrollVelocityTracker({ baseVelocity: 2.2 });
  assert(customTracker.getVelocity() === 2.2, `Custom baseVelocity (2.2px/frame) respected under idle (got ${customTracker.getVelocity()})`);

  // ───────────────────────────────────────────────────────────────────────────
  // 3. Velocity Acceleration Proportional to Scroll Speed Delta
  // ───────────────────────────────────────────────────────────────────────────
  console.log("\n--- 3. Velocity Acceleration Proportional to Scroll Speed Delta ---");

  const accSmall = calculateVelocityAcceleration(20, DEFAULT_ACCELERATION_FACTOR);
  const accLarge = calculateVelocityAcceleration(100, DEFAULT_ACCELERATION_FACTOR);

  assert(accSmall === 20 * 0.05, `Small delta (20) accelerates by 1.0 (got ${accSmall})`);
  assert(accLarge === 100 * 0.05, `Large delta (100) accelerates by 5.0 (got ${accLarge})`);
  assert(accLarge === accSmall * 5, "Acceleration is directly proportional to scroll speed delta");

  // Finite number guards on acceleration
  assert(calculateVelocityAcceleration(NaN, 0.05) === 0, "calculateVelocityAcceleration guards NaN delta with 0");
  assert(calculateVelocityAcceleration(50, NaN) === 0, "calculateVelocityAcceleration guards NaN factor with 0");

  // Proportional acceleration in tracker
  const accelTracker = createScrollVelocityTracker({ baseVelocity: 1.5, acceleration: 0.05 });
  accelTracker.onScroll(80); // delta = 80 -> dynamic = 80 * 0.05 = 4.0 -> total = 1.5 + 4.0 = 5.5
  assert(accelTracker.getVelocity() === 5.5, `Tracker velocity accelerated to 5.5px/frame (got ${accelTracker.getVelocity()})`);
  assert(accelTracker.getSpeed() === 5.5, `Tracker speed magnitude reflects dynamic acceleration (got ${accelTracker.getSpeed()})`);

  // ───────────────────────────────────────────────────────────────────────────
  // 4. Inertia Deceleration Returning Speed to Base Velocity (damping: 0.92)
  // ───────────────────────────────────────────────────────────────────────────
  console.log("\n--- 4. Inertia Deceleration Returning Speed to Base Velocity ---");

  assert(DEFAULT_VELOCITY_DAMPING === 0.92, `DEFAULT_VELOCITY_DAMPING matches 0.92 damping factor (got ${DEFAULT_VELOCITY_DAMPING})`);

  // Step damping math verification
  const decayed1 = stepInertiaDamping(10, 0.92);
  assert(Math.abs(decayed1 - 9.2) < 0.0001, `Single step decay: 10 * 0.92 = 9.2 (got ${decayed1})`);
  const decayed2 = stepInertiaDamping(decayed1, 0.92);
  assert(Math.abs(decayed2 - 8.464) < 0.0001, `Second step decay: 9.2 * 0.92 = 8.464 (got ${decayed2})`);

  // Cutoff threshold (0.01) truncation
  assert(stepInertiaDamping(0.008, 0.92, VELOCITY_CUTOFF) === 0, "stepInertiaDamping truncates to 0 below cutoff threshold (0.01)");

  // Tracker inertia decay simulation
  const decayTracker = createScrollVelocityTracker({
    baseVelocity: 1.5,
    damping: 0.92,
    acceleration: 0.1,
  });
  decayTracker.onScroll(100); // delta = 100 -> dynamic = 10 -> velocity = 11.5

  let prevVelocity = decayTracker.getVelocity();
  let strictlyDecaying = true;
  let framesToReturn = 0;

  for (let frame = 0; frame < 200; frame++) {
    const currentV = decayTracker.step();
    if (currentV > prevVelocity) {
      strictlyDecaying = false;
    }
    prevVelocity = currentV;
    if (currentV === 1.5) {
      framesToReturn = frame + 1;
      break;
    }
  }

  assert(strictlyDecaying, "Inertia deceleration is strictly monotonic towards base velocity");
  assert(framesToReturn > 0 && framesToReturn < 100, `Speed returns smoothly to base velocity 1.5 in ${framesToReturn} frames`);
  assert(decayTracker.getVelocity() === 1.5, `Final converged velocity equals base velocity 1.5px/frame (got ${decayTracker.getVelocity()})`);
  assert(decayTracker.step() === 1.5, "Subsequent frames after convergence remain steady at base velocity (1.5px/frame)");

  // ───────────────────────────────────────────────────────────────────────────
  // 5. Translation Direction Inversion on Upward Scroll (deltaY < 0)
  // ───────────────────────────────────────────────────────────────────────────
  console.log("\n--- 5. Translation Direction Inversion on Upward Scroll ---");

  const directionTracker = createScrollVelocityTracker({
    baseVelocity: 1.5,
    acceleration: 0.05,
  });

  // Downward scroll
  directionTracker.onScroll(100); // deltaY = +100
  assert(directionTracker.getDirection() === 1, `Downward scroll (deltaY = +100) sets direction = 1 (got ${directionTracker.getDirection()})`);
  assert(directionTracker.getVelocity() > 0, `Downward scroll velocity is positive (got ${directionTracker.getVelocity()})`);

  // Upward scroll: deltaY < 0 -> vector inversion
  directionTracker.reset();
  directionTracker.onScroll(40); // deltaY = 40 - 100 = -60
  assert(directionTracker.getDirection() === -1, `Upward scroll (deltaY = -60) inverts direction to -1 (got ${directionTracker.getDirection()})`);
  assert(directionTracker.getVelocity() < 0, `Upward scroll inverts velocity to negative (got ${directionTracker.getVelocity()})`);
  assert(
    directionTracker.getVelocity() === -(1.5 + 60 * 0.05),
    `Inverted velocity reflects accelerated magnitude: -4.5px/frame (got ${directionTracker.getVelocity()})`
  );
  assert(
    directionTracker.getSpeed() === 4.5,
    `Speed magnitude remains positive 4.5px/frame (got ${directionTracker.getSpeed()})`
  );

  // Subsequent downward scroll flips direction back
  directionTracker.onScroll(90); // deltaY = 90 - 40 = +50
  assert(directionTracker.getDirection() === 1, `Subsequent downward scroll flips direction back to +1 (got ${directionTracker.getDirection()})`);
  assert(directionTracker.getVelocity() > 0, `Velocity returns to positive translation (got ${directionTracker.getVelocity()})`);

  // ───────────────────────────────────────────────────────────────────────────
  // 6. Velocity Clamping & Finite Number Guards (MAX_VELOCITY_CAP: 50)
  // ───────────────────────────────────────────────────────────────────────────
  console.log("\n--- 6. Velocity Clamping & Finite Guards ---");

  assert(DEFAULT_MAX_VELOCITY === 50, `DEFAULT_MAX_VELOCITY matches MAX_VELOCITY_CAP (50) (got ${DEFAULT_MAX_VELOCITY})`);

  assert(clampVelocity(25, 50) === 25, "clampVelocity preserves within-bound velocity (25)");
  assert(clampVelocity(120, 50) === 50, "clampVelocity clamps excessive positive velocity (120) to +50");
  assert(clampVelocity(-120, 50) === -50, "clampVelocity clamps excessive negative velocity (-120) to -50");

  // Finite number guards preventing NaN or Infinity
  assert(clampVelocity(NaN, 50) === 0, "clampVelocity guards NaN velocity with 0");
  assert(clampVelocity(Infinity, 50) === 0, "clampVelocity guards Infinity with 0");
  assert(clampVelocity(30, NaN) === 0, "clampVelocity guards NaN cap with 0");

  // Tracker clamping with extreme scroll delta
  const clampTracker = createScrollVelocityTracker({
    baseVelocity: 1.5,
    maxVelocity: 50,
    acceleration: 0.1,
  });
  clampTracker.onScroll(2000); // delta = 2000 -> would be 201.5 without clamp
  assert(clampTracker.getVelocity() === 50, `Excessive positive delta clamped to max velocity 50px/frame (got ${clampTracker.getVelocity()})`);

  clampTracker.onScroll(-3000); // delta = -5000 -> would be -501.5 without clamp
  assert(clampTracker.getVelocity() === -50, `Excessive negative delta clamped to -50px/frame (got ${clampTracker.getVelocity()})`);

  // Hardware-accelerated translate3d transform string builder
  assert(
    formatTranslate3d(-145.5) === "translate3d(-145.5px, 0, 0)",
    `formatTranslate3d generates hardware-accelerated CSS (got ${formatTranslate3d(-145.5)})`
  );
  assert(
    formatTranslate3d(NaN) === "translate3d(0px, 0, 0)",
    "formatTranslate3d guards NaN coordinate with translate3d(0px, 0, 0)"
  );
  assert(
    formatTranslate3d(Infinity) === "translate3d(0px, 0, 0)",
    "formatTranslate3d guards Infinity coordinate with translate3d(0px, 0, 0)"
  );

  // ───────────────────────────────────────────────────────────────────────────
  // 7. Prefers-Reduced-Motion Compliance
  // ───────────────────────────────────────────────────────────────────────────
  console.log("\n--- 7. Prefers-Reduced-Motion Compliance ---");

  assert(REDUCED_MOTION_VELOCITY === 0.5, `REDUCED_MOTION_VELOCITY is fixed low-velocity 0.5px/frame (got ${REDUCED_MOTION_VELOCITY})`);

  const reducedTracker = createScrollVelocityTracker({
    baseVelocity: 1.5,
    reducedMotionVelocity: 0.5,
    isReducedMotion: true,
  });

  assert(
    reducedTracker.getVelocity() === 0.5,
    `Under reduced motion, velocity is fixed at low velocity 0.5px/frame (got ${reducedTracker.getVelocity()})`
  );
  assert(
    reducedTracker.getSpeed() === 0.5,
    `Under reduced motion, speed magnitude is fixed at 0.5px/frame (got ${reducedTracker.getSpeed()})`
  );

  // Attempt large scroll events under reduced motion: dynamic acceleration MUST be suppressed
  reducedTracker.onScroll(500);
  assert(
    reducedTracker.getVelocity() === 0.5,
    `Dynamic scroll acceleration disabled under reduced motion (got ${reducedTracker.getVelocity()})`
  );

  reducedTracker.onScroll(100); // deltaY = -400 (upward)
  assert(
    reducedTracker.getVelocity() === 0.5,
    `Rapid direction shifts suppressed under reduced motion (got ${reducedTracker.getVelocity()})`
  );

  for (let i = 0; i < 10; i++) {
    assert(reducedTracker.step() === 0.5, "step() under reduced motion remains fixed low-velocity (0.5px/frame)");
  }

  // ───────────────────────────────────────────────────────────────────────────
  // 8. Passive Scroll Listener Attachment & Cleanup
  // ───────────────────────────────────────────────────────────────────────────
  console.log("\n--- 8. Passive Scroll Listener Attachment & Cleanup ---");

  const mockWin = new MockScrollWindow();
  const listenerTracker = createScrollVelocityTracker({ baseVelocity: 1.5 }, mockWin as any);

  const scrollRecords = mockWin.listeners.filter((l) => l.type === "scroll");
  assert(scrollRecords.length === 1, `Passive scroll listener attached to window (found ${scrollRecords.length})`);
  assert(
    scrollRecords[0].options?.passive === true,
    "Scroll listener attached with passive: true for compositor performance"
  );

  // Emit scroll event via mock window
  mockWin.emitScroll(120);
  assert(
    listenerTracker.getDeltaY() === 120,
    `Window scroll event correctly delivered to tracker deltaY = 120 (got ${listenerTracker.getDeltaY()})`
  );

  // Cleanup removes listener completely
  listenerTracker.cleanup();
  const remainingListeners = mockWin.listeners.filter((l) => l.type === "scroll");
  assert(remainingListeners.length === 0, "cleanup() removes passive scroll listener on unmount/effect cleanup");

  // ───────────────────────────────────────────────────────────────────────────
  // 9. VelocityMarquee Component Implementation & Editorial Styling
  // ───────────────────────────────────────────────────────────────────────────
  console.log("\n--- 9. VelocityMarquee Component Implementation & Editorial Tokens ---");

  const componentPath = path.resolve(__dirname, "../components/hero/VelocityMarquee.tsx");
  assert(fs.existsSync(componentPath), "VelocityMarquee.tsx exists in src/components/hero/");

  const componentSrc = fs.readFileSync(componentPath, "utf8");

  // Verification of exported types & functions
  assert(
    componentSrc.includes("export function VelocityMarquee") &&
      componentSrc.includes("export default VelocityMarquee"),
    "VelocityMarquee component is exported as named and default function"
  );
  assert(
    Array.isArray(DEFAULT_MARQUEE_ITEMS) && DEFAULT_MARQUEE_ITEMS.length > 0,
    "DEFAULT_MARQUEE_ITEMS is exported with items"
  );
  assert(
    componentSrc.includes("export interface VelocityMarqueeProps") &&
      componentSrc.includes("export interface MarqueeItem"),
    "VelocityMarquee implements VelocityMarqueeProps and MarqueeItem interfaces"
  );

  // Hardware-accelerated translate3d transform
  assert(
    componentSrc.includes("translate3d") || componentSrc.includes("formatTranslate3d"),
    "VelocityMarquee uses hardware-accelerated translate3d CSS transform"
  );
  assert(
    componentSrc.includes("will-change-transform"),
    "VelocityMarquee declares will-change-transform for compositor optimization"
  );

  // Editorial palette styling: #dedede typography, #8a8a8a metadata chips, #2d2d2d hairline dividers
  assert(
    componentSrc.includes("#dedede"),
    "Primary typography styled with editorial palette #dedede"
  );
  assert(
    componentSrc.includes("#8a8a8a"),
    "Editorial metadata chips styled with #8a8a8a"
  );
  assert(
    componentSrc.includes("#2d2d2d"),
    "Hairline dividers separating duplicated instances styled with #2d2d2d"
  );
  assert(
    componentSrc.includes("#141414"),
    "Lateral edge fade masks blend into canvas background #141414"
  );

  // Duplicated horizontal track loop for zero-stutter infinite animation
  assert(
    componentSrc.includes("set-1") && componentSrc.includes("set-2") && componentSrc.includes("set-3"),
    "Track loop renders 3 duplicated sets of items for seamless infinite wrap-around"
  );

  // requestAnimationFrame loop and cleanup
  assert(
    componentSrc.includes("requestAnimationFrame"),
    "VelocityMarquee utilizes requestAnimationFrame API for 60fps translation"
  );
  assert(
    componentSrc.includes("cancelAnimationFrame"),
    "VelocityMarquee implements cancelAnimationFrame unmount cleanup"
  );

  // Accessibility container role and aria-label
  assert(
    componentSrc.includes('role="region"'),
    "VelocityMarquee provides accessible region landmark (role=\"region\")"
  );
  assert(
    componentSrc.includes("aria-label="),
    "VelocityMarquee includes descriptive aria-label"
  );

  console.log("\n=== ALL SCROLL VELOCITY & VELOCITY MARQUEE TESTS PASSED SUCCESSFULLY! ===");
}

// Run immediately when executed directly
runScrollVelocityTests();
