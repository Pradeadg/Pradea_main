/**
 * Particle Physics & Typography Coordinate Sampling Engine
 * Indra Editorial Design System
 */

import { EDITORIAL_PALETTE } from "../../utils/editorialTokens";
import { SPRING_PHYSICS, calculateRepulsionVector } from "../../utils/motion";

/**
 * ParticlePoint Data Model
 * Represents a single particle sampled from letterform coordinates
 * with current coordinates, resting anchor, velocities, and visual styling.
 */
export interface ParticlePoint {
  x: number;
  y: number;
  originX: number;
  originY: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
}

/**
 * ParticleCanvasProps
 * Configuration and customization options for the typography particle canvas.
 */
export interface ParticleCanvasProps {
  /** Headline text to sample into particles. Defaults to PERSONAL_INFO.name */
  text?: string;
  /** Subtitle or secondary tagline text for accessibility fallback */
  subtitle?: string;
  /** Additional container CSS class names */
  className?: string;
  /** Repulsion radius in pixels (default: 120px) */
  repelRadius?: number;
  /** Restorative spring stiffness constant (default: 0.05) */
  stiffness?: number;
  /** Spring velocity damping factor (default: 0.85) */
  damping?: number;
  /** Repulsion velocity force multiplier (default: 6) */
  repelStrength?: number;
  /** Monochromatic particle color (default: #dedede) */
  particleColor?: string;
  /** Root canvas background fill color (default: #141414) */
  backgroundColor?: string;
  /** Particle dot radius in pixels (default: 1.5) */
  particleSize?: number;
  /** Pixel sampling stride across width/height (default: 4) */
  samplingStep?: number;
  /** Font family for letterform typography (default: Plus_Jakarta_Sans) */
  fontFamily?: string;
  /** Font weight for typography rendering (default: 700) */
  fontWeight?: number | string;
  /** Explicit font size in pixels (calculated responsively if omitted) */
  fontSize?: number;
  /** Override to bypass interactive loop and render static particles (testing/accessibility) */
  forceReducedMotion?: boolean;
  /** Callback fired when particle coordinate sampling completes */
  onParticlesSampled?: (count: number) => void;
}

export interface CursorState {
  x: number | null;
  y: number | null;
}

export interface PhysicsConfig {
  stiffness?: number;
  damping?: number;
  repelRadius?: number;
  repelStrength?: number;
}

export interface SampleLetterformOptions {
  text: string;
  width: number;
  height: number;
  samplingStep?: number;
  particleSize?: number;
  particleColor?: string;
  fontFamily?: string;
  fontWeight?: number | string;
  fontSize?: number;
  offscreenCanvas?: any;
}

export const PARTICLE_CANVAS_DEFAULTS = {
  stiffness: SPRING_PHYSICS.stiffness, // 0.05
  damping: SPRING_PHYSICS.damping, // 0.85
  repelRadius: SPRING_PHYSICS.repelRadius, // 120
  repelStrength: 6,
  particleColor: EDITORIAL_PALETTE.primaryText, // #dedede
  backgroundColor: EDITORIAL_PALETTE.canvas, // #141414
  particleSize: 1.5,
  samplingStep: 4,
  fontFamily: 'var(--font-plus-jakarta), "Plus Jakarta Sans", sans-serif',
  fontWeight: 700,
  convergenceTolerance: 0.01,
} as const;

/**
 * Samples letterform coordinates from typography rendered onto an offscreen canvas.
 * Extracts non-transparent pixel positions as ParticlePoint anchors.
 */
export function sampleLetterformCoordinates(
  options: SampleLetterformOptions
): ParticlePoint[] {
  const {
    text,
    width,
    height,
    samplingStep = PARTICLE_CANVAS_DEFAULTS.samplingStep,
    particleSize = PARTICLE_CANVAS_DEFAULTS.particleSize,
    particleColor = PARTICLE_CANVAS_DEFAULTS.particleColor,
    fontFamily = PARTICLE_CANVAS_DEFAULTS.fontFamily,
    fontWeight = PARTICLE_CANVAS_DEFAULTS.fontWeight,
    fontSize: customFontSize,
    offscreenCanvas: customCanvas,
  } = options;

  if (!text || width <= 0 || height <= 0) {
    return [];
  }

  // Allocate or reuse offscreen canvas
  let canvas: any;
  if (customCanvas) {
    canvas = customCanvas;
    canvas.width = width;
    canvas.height = height;
  } else if (typeof OffscreenCanvas !== "undefined") {
    canvas = new OffscreenCanvas(width, height);
  } else if (typeof document !== "undefined" && typeof document.createElement === "function") {
    canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
  } else {
    return [];
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return [];
  }

  if (typeof ctx.clearRect === "function") {
    ctx.clearRect(0, 0, width, height);
  }

  // Calculate responsive font size to fill the canvas bounds cleanly
  const approxCharWidthRatio = 0.58;
  const calculatedFontSize = Math.min(
    Math.max(Math.floor(width / (text.length * approxCharWidthRatio)), 28),
    Math.min(Math.floor(height * 0.55), 110)
  );
  const resolvedFontSize = customFontSize || calculatedFontSize;

  ctx.font = `${fontWeight} ${resolvedFontSize}px ${fontFamily}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#ffffff";

  if (typeof ctx.fillText === "function") {
    ctx.fillText(text, width / 2, height / 2);
  }

  let imageData: any;
  try {
    imageData = ctx.getImageData(0, 0, width, height);
  } catch {
    return [];
  }

  if (!imageData || !imageData.data) {
    return [];
  }

  const data = imageData.data;
  const particles: ParticlePoint[] = [];

  for (let y = 0; y < height; y += samplingStep) {
    for (let x = 0; x < width; x += samplingStep) {
      const index = (y * width + x) * 4;
      const alpha = data[index + 3];
      if (alpha > 128) {
        particles.push({
          x,
          y,
          originX: x,
          originY: y,
          vx: 0,
          vy: 0,
          size: particleSize,
          color: particleColor,
        });
      }
    }
  }

  return particles;
}

/**
 * Computes a single discrete physics update step for a particle:
 * 1. Proximity repulsion: particles within repelRadius accelerate away along normalized angle vectors
 * 2. Restorative Hooke's spring force: F = -k * (pos - origin)
 * 3. Velocity damping and convergence tolerance clamping
 */
export function stepParticlePhysics(
  p: ParticlePoint,
  cursor: CursorState,
  config: PhysicsConfig = {}
): void {
  const stiffness = config.stiffness ?? PARTICLE_CANVAS_DEFAULTS.stiffness;
  const damping = config.damping ?? PARTICLE_CANVAS_DEFAULTS.damping;
  const repelRadius = config.repelRadius ?? PARTICLE_CANVAS_DEFAULTS.repelRadius;
  const repelStrength = config.repelStrength ?? PARTICLE_CANVAS_DEFAULTS.repelStrength;

  let repVx = 0;
  let repVy = 0;

  if (cursor.x !== null && cursor.y !== null) {
    const rep = calculateRepulsionVector(p.x, p.y, cursor.x, cursor.y, repelRadius);
    if (rep.force > 0) {
      repVx = rep.vx * repelStrength;
      repVy = rep.vy * repelStrength;
    }
  }

  // Hooke's law restorative force: F = -k * (x - origin)
  const forceX = -stiffness * (p.x - p.originX);
  const forceY = -stiffness * (p.y - p.originY);

  // Velocity update under damping
  p.vx = (p.vx + forceX + repVx) * damping;
  p.vy = (p.vy + forceY + repVy) * damping;

  // Integrate position
  p.x += p.vx;
  p.y += p.vy;

  // Rest state convergence clamping
  if (
    Math.abs(p.x - p.originX) < PARTICLE_CANVAS_DEFAULTS.convergenceTolerance &&
    Math.abs(p.y - p.originY) < PARTICLE_CANVAS_DEFAULTS.convergenceTolerance &&
    Math.abs(p.vx) < PARTICLE_CANVAS_DEFAULTS.convergenceTolerance &&
    Math.abs(p.vy) < PARTICLE_CANVAS_DEFAULTS.convergenceTolerance &&
    repVx === 0 &&
    repVy === 0
  ) {
    p.x = p.originX;
    p.y = p.originY;
    p.vx = 0;
    p.vy = 0;
  }
}

/**
 * Renders a full canvas frame:
 * Monochromatic #dedede particles drawn over #141414 background.
 */
export function renderCanvasFrame(
  ctx: CanvasRenderingContext2D | any,
  particles: ParticlePoint[],
  width: number,
  height: number,
  backgroundColor: string = PARTICLE_CANVAS_DEFAULTS.backgroundColor
): void {
  if (!ctx || width <= 0 || height <= 0) return;

  // Clear and paint monochromatic background (#141414)
  ctx.fillStyle = backgroundColor;
  ctx.fillRect(0, 0, width, height);

  // Render particles (#dedede)
  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  }
}
