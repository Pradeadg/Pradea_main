"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import {
  ParticlePoint,
  ParticleCanvasProps,
  PARTICLE_CANVAS_DEFAULTS,
  CursorState,
  sampleLetterformCoordinates,
  stepParticlePhysics,
  renderCanvasFrame,
} from "./particleEngine";
import { usePrefersReducedMotion } from "../../utils/motion";
import { PERSONAL_INFO } from "../../data/portfolioData";

export * from "./particleEngine";

/**
 * Interactive ParticleCanvas Component
 * Renders interactive headline typography using Canvas 2D and Spring Physics.
 * Includes graceful semantic <h1> fallback and reduced-motion bypass.
 */
export default function ParticleCanvas({
  text = PERSONAL_INFO.name,
  subtitle,
  className = "",
  repelRadius = PARTICLE_CANVAS_DEFAULTS.repelRadius,
  stiffness = PARTICLE_CANVAS_DEFAULTS.stiffness,
  damping = PARTICLE_CANVAS_DEFAULTS.damping,
  repelStrength = PARTICLE_CANVAS_DEFAULTS.repelStrength,
  particleColor = PARTICLE_CANVAS_DEFAULTS.particleColor,
  backgroundColor = PARTICLE_CANVAS_DEFAULTS.backgroundColor,
  particleSize = PARTICLE_CANVAS_DEFAULTS.particleSize,
  samplingStep = PARTICLE_CANVAS_DEFAULTS.samplingStep,
  fontFamily = PARTICLE_CANVAS_DEFAULTS.fontFamily,
  fontWeight = PARTICLE_CANVAS_DEFAULTS.fontWeight,
  fontSize,
  forceReducedMotion,
  onParticlesSampled,
}: ParticleCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<ParticlePoint[]>([]);
  const cursorRef = useRef<CursorState>({ x: null, y: null });
  const rafIdRef = useRef<number | null>(null);

  const [canvasSupported, setCanvasSupported] = useState<boolean>(true);
  const prefersReduced = usePrefersReducedMotion();
  const isReducedMotion = forceReducedMotion ?? prefersReduced;

  // Pointer event handlers with coordinate normalization
  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLCanvasElement>) => {
      if (isReducedMotion) return;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      cursorRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    },
    [isReducedMotion]
  );

  const handlePointerLeave = useCallback(() => {
    cursorRef.current = { x: null, y: null };
  }, []);

  // Main setup effect: canvas context test, font readiness, and ResizeObserver
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    // Check 2D context availability for graceful fallback
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      setCanvasSupported(false);
      return;
    }
    setCanvasSupported(true);

    let isDisposed = false;

    const resampleAndRender = () => {
      if (isDisposed) return;
      const rect = container.getBoundingClientRect();
      const width = Math.floor(rect.width);
      const height = Math.floor(rect.height) || 260;

      if (width <= 0 || height <= 0) return;

      const dpr = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      const renderCtx = canvas.getContext("2d");
      if (renderCtx) {
        renderCtx.setTransform(1, 0, 0, 1, 0, 0);
        renderCtx.scale(dpr, dpr);
      }

      // Freshly sample coordinates (replaces old particles, preventing duplicate accumulation)
      const newParticles = sampleLetterformCoordinates({
        text,
        width,
        height,
        samplingStep,
        particleSize,
        particleColor,
        fontFamily,
        fontWeight,
        fontSize,
      });

      particlesRef.current = newParticles;

      if (onParticlesSampled) {
        onParticlesSampled(newParticles.length);
      }

      // If reduced motion is active, draw static frame immediately
      if (isReducedMotion && renderCtx) {
        renderCanvasFrame(renderCtx, newParticles, width, height, backgroundColor);
      }
    };

    // Await document.fonts.ready before initial sampling
    if (typeof document !== "undefined" && (document as any).fonts?.ready) {
      (document as any).fonts.ready
        .then(() => {
          if (!isDisposed) resampleAndRender();
        })
        .catch(() => {
          if (!isDisposed) resampleAndRender();
        });
    } else {
      resampleAndRender();
    }

    // ResizeObserver with DPR scaling
    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => {
        resampleAndRender();
      });
      resizeObserver.observe(container);
    }

    return () => {
      isDisposed = true;
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
      particlesRef.current = [];
    };
  }, [
    text,
    samplingStep,
    particleSize,
    particleColor,
    fontFamily,
    fontWeight,
    fontSize,
    backgroundColor,
    isReducedMotion,
    onParticlesSampled,
  ]);

  // Animation Loop effect
  useEffect(() => {
    if (!canvasSupported) return;

    // Bypass interactive loop completely when prefers-reduced-motion is active
    if (isReducedMotion) {
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      const canvas = canvasRef.current;
      if (canvas) {
        const rect = canvas.getBoundingClientRect();
        const ctx = canvas.getContext("2d");
        if (ctx && rect.width > 0 && rect.height > 0) {
          renderCanvasFrame(ctx, particlesRef.current, rect.width, rect.height, backgroundColor);
        }
      }
      return;
    }

    let running = true;

    const renderLoop = () => {
      if (!running) return;

      const canvas = canvasRef.current;
      if (canvas) {
        const rect = canvas.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const ctx = canvas.getContext("2d");

        if (ctx && width > 0 && height > 0) {
          const particles = particlesRef.current;
          const cursor = cursorRef.current;

          for (let i = 0; i < particles.length; i++) {
            stepParticlePhysics(particles[i], cursor, {
              stiffness,
              damping,
              repelRadius,
              repelStrength,
            });
          }

          renderCanvasFrame(ctx, particles, width, height, backgroundColor);
        }
      }

      rafIdRef.current = requestAnimationFrame(renderLoop);
    };

    rafIdRef.current = requestAnimationFrame(renderLoop);

    return () => {
      running = false;
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };
  }, [
    canvasSupported,
    isReducedMotion,
    stiffness,
    damping,
    repelRadius,
    repelStrength,
    backgroundColor,
  ]);

  // Graceful semantic HTML <h1> fallback when Canvas 2D is unavailable or unsupported
  if (!canvasSupported) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center p-6 bg-[#141414] ${className}`}
      >
        <h1 className="font-sans font-medium text-4xl sm:text-6xl lg:text-7xl text-[#dedede] tracking-[-0.02em] leading-tight text-center">
          {text}
        </h1>
        {subtitle && (
          <p className="mt-4 text-[#8a8a8a] text-center font-mono text-sm sm:text-base">
            {subtitle}
          </p>
        )}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-[220px] sm:h-[280px] lg:h-[340px] flex items-center justify-center overflow-hidden bg-[#141414] ${className}`}
    >
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={text}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="w-full h-full block cursor-crosshair touch-none"
      >
        {/* Semantic fallback inside canvas element for HTML5 accessibility */}
        <h1>{text}</h1>
        {subtitle && <p>{subtitle}</p>}
      </canvas>

      {/* Accessible visually-hidden headline for screen reader navigation */}
      <h1 className="sr-only">{text}</h1>
    </div>
  );
}
