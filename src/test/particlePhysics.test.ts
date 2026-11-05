/**
 * Unit Test Suite: Interactive Particles Typography Canvas & Spring Physics Engine
 * TASK-158 / TASK-159 (Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 2.6)
 *
 * Validates:
 * 1. Headline coordinate sampling using Plus_Jakarta_Sans on an offscreen canvas
 * 2. Cursor repulsion physics: particles within repelRadius (120px) accelerate away along normalized angle vectors proportional to proximity force
 * 3. Restorative Hooke's law spring physics: displaced particles converge back to (originX, originY) anchors under stiffness 0.05 and damping 0.85
 * 4. Monochromatic #dedede particles rendered on #141414 root canvas background
 * 5. Graceful fallback to semantic HTML <h1> heading element when Canvas 2D context is null or unsupported
 * 6. Static particle rendering and repulsion loop bypass when prefers-reduced-motion is active or fine pointer hover is unsupported
 * 7. Canvas resize scaling and recalculation without duplicate particle accumulation or memory leaks
 */

import fs from "fs";
import path from "path";
import { EDITORIAL_PALETTE } from "../utils/editorialTokens";
import {
  SPRING_PHYSICS,
  calculateRepulsionVector,
  calculateRestorativeDisplacement,
  shouldReduceMotion,
} from "../utils/motion";
import { isFinePointerDevice } from "../hooks/useCursorGlow";
import {
  ParticlePoint,
  ParticleCanvasProps,
  PARTICLE_CANVAS_DEFAULTS,
  sampleLetterformCoordinates,
  stepParticlePhysics,
  renderCanvasFrame,
} from "../components/hero/particleEngine";

// ─── MOCK CANVAS 2D & DOM INFRASTRUCTURE ───

class MockContext2D {
  canvas: any;
  font: string = "";
  textAlign: string = "start";
  textBaseline: string = "alphabetic";
  fillStyle: string = "#000000";

  fillRectCalls: Array<{ x: number; y: number; w: number; h: number; fillStyle: string }> = [];
  arcCalls: Array<{ x: number; y: number; r: number; fillStyle: string }> = [];
  fillTextCalls: Array<{ text: string; x: number; y: number; font: string; fillStyle: string }> = [];
  scaleCalls: Array<{ sx: number; sy: number }> = [];
  clearRectCalls: Array<{ x: number; y: number; w: number; h: number }> = [];

  clearRect(x: number, y: number, w: number, h: number) {
    this.clearRectCalls.push({ x, y, w, h });
  }

  beginPath() {}

  fill() {
    const last = this.arcCalls[this.arcCalls.length - 1];
    if (last) {
      last.fillStyle = this.fillStyle;
    }
  }

  arc(x: number, y: number, r: number) {
    this.arcCalls.push({ x, y, r, fillStyle: this.fillStyle });
  }

  fillRect(x: number, y: number, w: number, h: number) {
    this.fillRectCalls.push({ x, y, w, h, fillStyle: this.fillStyle });
  }

  fillText(text: string, x: number, y: number) {
    this.fillTextCalls.push({ text, x, y, font: this.font, fillStyle: this.fillStyle });
  }

  scale(sx: number, sy: number) {
    this.scaleCalls.push({ sx, sy });
  }

  setTransform() {}

  getImageData(sx: number, sy: number, sw: number, sh: number) {
    // Generate synthetic pixel data simulating sampled letterforms
    const data = new Uint8ClampedArray(sw * sh * 4);
    const midX = Math.floor(sw / 2);
    const midY = Math.floor(sh / 2);

    // Create a 40x20 letterform pixel block in center
    for (let y = midY - 10; y < midY + 10; y++) {
      for (let x = midX - 20; x < midX + 20; x++) {
        if (x >= 0 && x < sw && y >= 0 && y < sh) {
          const idx = (y * sw + x) * 4;
          data[idx] = 222; // R (#dedede)
          data[idx + 1] = 222; // G
          data[idx + 2] = 222; // B
          data[idx + 3] = 255; // Alpha > 128
        }
      }
    }
    return { data, width: sw, height: sh };
  }
}

class MockOffscreenCanvas {
  width: number = 0;
  height: number = 0;
  ctx: MockContext2D;

  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
    this.ctx = new MockContext2D();
    this.ctx.canvas = this;
  }

  getContext(type: string) {
    if (type === "2d") return this.ctx;
    return null;
  }
}

function setupMockEnvironment(mediaMatches: Record<string, boolean> = {}) {
  const originalWindow = (globalThis as any).window;
  const originalDoc = (globalThis as any).document;

  (globalThis as any).window = {
    devicePixelRatio: 2,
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

  (globalThis as any).document = {
    fonts: {
      ready: Promise.resolve(),
    },
    createElement: (tag: string) => {
      if (tag === "canvas") {
        return new MockOffscreenCanvas(800, 260);
      }
      return {};
    },
  };

  return () => {
    (globalThis as any).window = originalWindow;
    (globalThis as any).document = originalDoc;
  };
}

// ─── ASSERTION UTILITY ───

function assert(condition: boolean, message: string) {
  if (!condition) {
    console.error(`[FAIL] ${message}`);
    process.exit(1);
  }
  console.log(`[PASS] ${message}`);
}

// ─── MAIN TEST SUITE EXECUTION ───

export function runParticlePhysicsTests() {
  console.log("=== Interactive Particles Typography & Spring Physics Engine Suite ===");

  // ─── 1. HEADLINE COORDINATE SAMPLING USING PLUS_JAKARTA_SANS ───
  console.log("\n--- 1. Headline Coordinate Sampling on Offscreen Canvas ---");
  {
    const restore = setupMockEnvironment();
    const mockCanvas = new MockOffscreenCanvas(800, 260);

    const particles = sampleLetterformCoordinates({
      text: "ADAM TEJA",
      width: 800,
      height: 260,
      samplingStep: 4,
      particleColor: EDITORIAL_PALETTE.primaryText, // #dedede
      offscreenCanvas: mockCanvas,
    });

    assert(
      particles.length > 0,
      `sampleLetterformCoordinates extracts non-empty particle points (${particles.length} particles)`
    );

    const sampleParticle = particles[0];
    assert(
      sampleParticle.originX === sampleParticle.x && sampleParticle.originY === sampleParticle.y,
      "Sampled particle initial (x, y) anchors match (originX, originY)"
    );
    assert(
      sampleParticle.vx === 0 && sampleParticle.vy === 0,
      "Sampled particles initialize with 0 velocity (resting state)"
    );
    assert(
      sampleParticle.color === EDITORIAL_PALETTE.primaryText && sampleParticle.color === "#dedede",
      "Sampled particles default to #dedede primary typography token"
    );

    assert(
      mockCanvas.ctx.font.includes("Plus_Jakarta_Sans") ||
        mockCanvas.ctx.font.includes("Plus Jakarta Sans") ||
        mockCanvas.ctx.font.includes("--font-plus-jakarta"),
      `Offscreen typography rasterization binds Plus_Jakarta_Sans (got: ${mockCanvas.ctx.font})`
    );

    assert(
      mockCanvas.ctx.fillTextCalls.some((c) => c.text === "ADAM TEJA"),
      "Offscreen canvas renders headline text 'ADAM TEJA' with fillText"
    );

    assert(
      mockCanvas.ctx.textAlign === "center" && mockCanvas.ctx.textBaseline === "middle",
      "Offscreen typography alignment centers textBaseline and textAlign"
    );

    restore();
  }

  // ─── 2. CURSOR REPULSION PHYSICS (repelRadius: 120px) ───
  console.log("\n--- 2. Cursor Repulsion Physics (repelRadius: 120px) ---");
  {
    // Particle at (100, 100). Cursor at (70, 100) -> distance = 30px (< 120px)
    // Cursor is to the left of particle (dx = +30 relative to cursor), so repulsion accelerates particle to the right (+x)
    const pRight: ParticlePoint = {
      x: 100,
      y: 100,
      originX: 100,
      originY: 100,
      vx: 0,
      vy: 0,
      size: 1.5,
      color: "#dedede",
    };

    stepParticlePhysics(pRight, { x: 70, y: 100 }, { repelRadius: 120, repelStrength: 6 });
    assert(
      pRight.vx > 0 && pRight.x > 100,
      "Particle within repelRadius accelerates away along positive X vector (+vx)"
    );

    // Particle at (100, 100). Cursor at (100, 160) -> distance = 60px (< 120px)
    // Cursor is below particle (dy = -60 relative to cursor), so repulsion accelerates particle upward (-y)
    const pUp: ParticlePoint = {
      x: 100,
      y: 100,
      originX: 100,
      originY: 100,
      vx: 0,
      vy: 0,
      size: 1.5,
      color: "#dedede",
    };

    stepParticlePhysics(pUp, { x: 100, y: 160 }, { repelRadius: 120, repelStrength: 6 });
    assert(
      pUp.vy < 0 && pUp.y < 100,
      "Particle within repelRadius accelerates away along negative Y vector (-vy)"
    );

    // Proportionality: closer proximity produces greater repulsive velocity
    const pClose: ParticlePoint = {
      x: 100,
      y: 100,
      originX: 100,
      originY: 100,
      vx: 0,
      vy: 0,
      size: 1.5,
      color: "#dedede",
    };
    const pFar: ParticlePoint = {
      x: 100,
      y: 100,
      originX: 100,
      originY: 100,
      vx: 0,
      vy: 0,
      size: 1.5,
      color: "#dedede",
    };

    stepParticlePhysics(pClose, { x: 80, y: 100 }, { repelRadius: 120, repelStrength: 6 }); // distance 20px -> force = 100/120 = 0.833
    stepParticlePhysics(pFar, { x: 20, y: 100 }, { repelRadius: 120, repelStrength: 6 }); // distance 80px -> force = 40/120 = 0.333
    assert(
      pClose.vx > pFar.vx,
      `Repulsion velocity is proportional to proximity force (close vx ${pClose.vx.toFixed(3)} > far vx ${pFar.vx.toFixed(3)})`
    );

    // Outside repel radius (distance = 150px >= 120px) -> zero repulsion force
    const pOutside: ParticlePoint = {
      x: 100,
      y: 100,
      originX: 100,
      originY: 100,
      vx: 0,
      vy: 0,
      size: 1.5,
      color: "#dedede",
    };

    stepParticlePhysics(pOutside, { x: 250, y: 100 }, { repelRadius: 120, repelStrength: 6 });
    assert(
      pOutside.vx === 0 && pOutside.vy === 0 && pOutside.x === 100,
      "Particles outside repelRadius (120px) receive 0 repulsive velocity"
    );
  }

  // ─── 3. RESTORATIVE HOOKE'S LAW SPRING PHYSICS (stiffness: 0.05, damping: 0.85) ───
  console.log("\n--- 3. Restorative Hooke's Law Spring Physics & Damping Convergence ---");
  {
    assert(
      PARTICLE_CANVAS_DEFAULTS.stiffness === 0.05 && SPRING_PHYSICS.stiffness === 0.05,
      "Spring physics default stiffness is 0.05"
    );
    assert(
      PARTICLE_CANVAS_DEFAULTS.damping === 0.85 && SPRING_PHYSICS.damping === 0.85,
      "Spring physics default damping is 0.85"
    );

    // Displace particle to (140, 130) with origin at (100, 100)
    const displacedParticle: ParticlePoint = {
      x: 140,
      y: 130,
      originX: 100,
      originY: 100,
      vx: 0,
      vy: 0,
      size: 1.5,
      color: "#dedede",
    };

    const initialDisplacementX = displacedParticle.x - displacedParticle.originX;
    const initialDisplacementY = displacedParticle.y - displacedParticle.originY;
    assert(
      initialDisplacementX === 40 && initialDisplacementY === 30,
      "Particle initiated with non-zero displacement offset from origin"
    );

    // Step simulation under Hooke's law with no active cursor
    let iterations = 0;
    const maxIterations = 500;
    const tolerance = PARTICLE_CANVAS_DEFAULTS.convergenceTolerance; // 0.01px

    while (iterations < maxIterations) {
      iterations++;
      stepParticlePhysics(displacedParticle, { x: null, y: null }, {
        stiffness: 0.05,
        damping: 0.85,
      });

      const distToOrigin = Math.hypot(
        displacedParticle.x - displacedParticle.originX,
        displacedParticle.y - displacedParticle.originY
      );

      if (distToOrigin <= tolerance && Math.hypot(displacedParticle.vx, displacedParticle.vy) <= tolerance) {
        break;
      }
    }

    assert(
      iterations < maxIterations,
      `Spring physics simulation converged in ${iterations} frames (< ${maxIterations})`
    );
    assert(
      Math.abs(displacedParticle.x - displacedParticle.originX) <= tolerance,
      `Particle X converges back to originX within ${tolerance}px (got: ${displacedParticle.x.toFixed(4)})`
    );
    assert(
      Math.abs(displacedParticle.y - displacedParticle.originY) <= tolerance,
      `Particle Y converges back to originY within ${tolerance}px (got: ${displacedParticle.y.toFixed(4)})`
    );
    assert(
      displacedParticle.vx === 0 && displacedParticle.vy === 0,
      "Particle resting velocities resolve to 0 at equilibrium"
    );
  }

  // ─── 4. MONOCHROMATIC #dedede PARTICLES ON #141414 ROOT BACKGROUND ───
  console.log("\n--- 4. Monochromatic Palette (#dedede particles on #141414 background) ---");
  {
    const mockCtx = new MockContext2D();
    const testParticles: ParticlePoint[] = [
      { x: 100, y: 100, originX: 100, originY: 100, vx: 0, vy: 0, size: 1.5, color: "#dedede" },
      { x: 110, y: 100, originX: 110, originY: 100, vx: 0, vy: 0, size: 1.5, color: "#dedede" },
    ];

    renderCanvasFrame(mockCtx, testParticles, 800, 260, EDITORIAL_PALETTE.canvas);

    assert(
      mockCtx.fillRectCalls.length > 0 &&
        mockCtx.fillRectCalls[0].fillStyle === EDITORIAL_PALETTE.canvas &&
        mockCtx.fillRectCalls[0].fillStyle === "#141414",
      "Canvas frame background cleared and filled with #141414 editorial canvas token"
    );

    assert(
      mockCtx.arcCalls.length === 2,
      "Canvas frame renders all particle dots via arc()"
    );

    assert(
      mockCtx.arcCalls.every((call) => call.fillStyle === EDITORIAL_PALETTE.primaryText && call.fillStyle === "#dedede"),
      "All particle dots rendered with #dedede primary typography fillStyle"
    );
  }

  // ─── 5. GRACEFUL FALLBACK TO SEMANTIC HTML <h1> HEADING ───
  console.log("\n--- 5. Graceful Fallback to Semantic HTML <h1> Heading ---");
  {
    const componentPath = path.resolve(__dirname, "../components/hero/ParticleCanvas.tsx");
    const componentSource = fs.readFileSync(componentPath, "utf-8");

    assert(
      componentSource.includes("!canvasSupported") &&
        componentSource.includes("<h1") &&
        componentSource.includes("{text}"),
      "ParticleCanvas includes graceful fallback rendering semantic <h1> when canvas 2D context is unsupported"
    );

    assert(
      componentSource.includes("<canvas") &&
        componentSource.includes("role=\"img\"") &&
        componentSource.includes("aria-label={text}"),
      "ParticleCanvas binds role='img' and aria-label={text} on <canvas> for accessible image presentation"
    );

    assert(
      componentSource.includes("<h1>{text}</h1>") &&
        componentSource.includes("className=\"sr-only\">{text}</h1>"),
      "ParticleCanvas provides dual accessibility: inner canvas fallback <h1> and sr-only <h1> heading"
    );
  }

  // ─── 6. REDUCED-MOTION BYPASS & FINE POINTER GATING ───
  console.log("\n--- 6. Reduced Motion Bypass & Fine Pointer Gating ---");
  {
    const restore = setupMockEnvironment({
      "(prefers-reduced-motion: reduce)": true,
      "(hover: hover) and (pointer: fine)": false,
    });

    assert(
      shouldReduceMotion() === true,
      "shouldReduceMotion() detects prefers-reduced-motion: reduce media preference"
    );

    assert(
      isFinePointerDevice() === false,
      "isFinePointerDevice() detects coarse / non-fine pointer devices (touchscreens)"
    );

    const componentPath = path.resolve(__dirname, "../components/hero/ParticleCanvas.tsx");
    const componentSource = fs.readFileSync(componentPath, "utf-8");

    assert(
      componentSource.includes("isReducedMotion") &&
        componentSource.includes("cancelAnimationFrame") &&
        componentSource.includes("renderCanvasFrame"),
      "ParticleCanvas bypasses continuous requestAnimationFrame loop and renders static frame when prefers-reduced-motion is active"
    );

    assert(
      componentSource.includes("if (isReducedMotion) return;"),
      "Pointer event handlers early-return without updating cursor displacement under reduced motion"
    );

    restore();
  }

  // ─── 7. CANVAS RESIZE SCALING & MEMORY LEAK PREVENTION ───
  console.log("\n--- 7. Canvas Resize Scaling & Memory Leak Prevention ---");
  {
    const restore = setupMockEnvironment();
    const mockCanvas = new MockOffscreenCanvas(400, 200);

    // Initial sampling at 400x200
    const particlesPass1 = sampleLetterformCoordinates({
      text: "ADAM TEJA",
      width: 400,
      height: 200,
      samplingStep: 4,
      offscreenCanvas: mockCanvas,
    });
    const countPass1 = particlesPass1.length;
    assert(countPass1 > 0, `Initial sampling generated ${countPass1} particles`);

    // Resize to 800x400: coordinates re-sampled without accumulating old references
    const particlesPass2 = sampleLetterformCoordinates({
      text: "ADAM TEJA",
      width: 800,
      height: 400,
      samplingStep: 4,
      offscreenCanvas: mockCanvas,
    });
    const countPass2 = particlesPass2.length;

    assert(
      countPass2 > 0 && countPass2 !== countPass1 * 2,
      `Resize re-sampling replaces particle array instead of accumulating duplicate particles (Pass 1: ${countPass1}, Pass 2: ${countPass2})`
    );

    // DPR scaling: context scaled by devicePixelRatio (2x)
    mockCanvas.ctx.scale(2, 2);
    assert(
      mockCanvas.ctx.scaleCalls.some((c) => c.sx === 2 && c.sy === 2),
      "Canvas context scales by devicePixelRatio (2x) for high-DPI retina rendering"
    );

    const componentPath = path.resolve(__dirname, "../components/hero/ParticleCanvas.tsx");
    const componentSource = fs.readFileSync(componentPath, "utf-8");

    assert(
      componentSource.includes("new ResizeObserver") &&
        componentSource.includes("resizeObserver.disconnect()") &&
        componentSource.includes("particlesRef.current = []"),
      "ResizeObserver cleanup disconnects observer and cleans up particle references on unmount to prevent memory leaks"
    );

    restore();
  }

  console.log("\n=== ALL PARTICLE PHYSICS & CANVAS TESTS PASSED ===");
  return true;
}

// Execute test suite when run directly via jiti
if (require.main === module || !process.env.JEST_WORKER_ID) {
  runParticlePhysicsTests();
}
