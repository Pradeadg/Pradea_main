"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../motion/useReducedMotion";

export default function ParticleText({
  text = "Precision",
}: {
  text?: string;
}) {
  const wrap = useRef<HTMLSpanElement>(null),
    canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false),
    reduced = useReducedMotion();
  useEffect(() => {
    const el = wrap.current,
      canvas = canvasRef.current;
    if (!el || !canvas || reduced) {
      setReady(false);
      return;
    }
    const context = canvas.getContext("2d");
    if (!context) return;
    let disposed = false,
      frame = 0,
      visible = false;
    let particles: {
      x: number;
      y: number;
      ox: number;
      oy: number;
      vx: number;
      vy: number;
    }[] = [];
    let pointer = { x: -1000, y: -1000 },
      color = "",
      width = 0,
      height = 0;
    const render = () => {
      frame = 0;
      if (disposed || !visible || document.hidden) return;
      context.clearRect(0, 0, width, height);
      context.fillStyle = color;
      let moving = false;
      for (const p of particles) {
        const dx = p.x - pointer.x,
          dy = p.y - pointer.y,
          distance = Math.hypot(dx, dy);
        if (distance < 80 && distance > 0.1) {
          moving = true;
          const force = (1 - distance / 80) * 2.1;
          p.vx += (dx / distance) * force;
          p.vy += (dy / distance) * force;
        }
        p.vx = (p.vx + (p.ox - p.x) * 0.055) * 0.81;
        p.vy = (p.vy + (p.oy - p.y) * 0.055) * 0.81;
        p.x += p.vx;
        p.y += p.vy;
        if (
          Math.abs(p.vx) +
            Math.abs(p.vy) +
            Math.abs(p.ox - p.x) +
            Math.abs(p.oy - p.y) >
          0.08
        )
          moving = true;
        context.fillRect(p.x, p.y, 1.7, 1.7);
      }
      if (moving) frame = requestAnimationFrame(render);
    };
    const start = () => {
      if (!frame && visible && !document.hidden && particles.length)
        frame = requestAnimationFrame(render);
    };
    const sample = () => {
      if (disposed) return;
      const style = getComputedStyle(el),
        size = parseFloat(style.fontSize);
      width = Math.ceil(el.getBoundingClientRect().width) + 64;
      height = Math.ceil(size * 1.45) + 64;
      const dpr = Math.min(devicePixelRatio, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      const offscreen = document.createElement("canvas");
      offscreen.width = width;
      offscreen.height = height;
      const ctx = offscreen.getContext("2d");
      if (!ctx) return;
      ctx.font = `${style.fontWeight} ${size}px ${style.fontFamily}`;
      ctx.textBaseline = "top";
      ctx.fillStyle = "white";
      if ("letterSpacing" in ctx) ctx.letterSpacing = style.letterSpacing;
      ctx.fillText(text, 32, 32);
      const pixels = ctx.getImageData(0, 0, width, height).data;
      particles = [];
      const step = Math.max(2, Math.sqrt((width * size) / 1800));
      for (let y = 0; y < height; y += step)
        for (let x = 0; x < width; x += step) {
          if (pixels[(Math.floor(y) * width + Math.floor(x)) * 4 + 3] > 100)
            particles.push({ x, y, ox: x, oy: y, vx: 0, vy: 0 });
        }
      color = getComputedStyle(document.documentElement)
        .getPropertyValue("--color-yellow-9")
        .trim();
      setReady(particles.length > 0);
      start();
    };
    const move = (event: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer = { x: event.clientX - r.left, y: event.clientY - r.top };
      start();
    };
    const leave = () => {
      pointer = { x: -1000, y: -1000 };
      start();
    };
    const observer = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      if (visible) start();
      else {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    });
    const resize = new ResizeObserver(sample);
    resize.observe(el);
    observer.observe(el);
    const visibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(frame);
        frame = 0;
      } else start();
    };
    document.fonts.ready.then(sample).catch(() => setReady(false));
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", leave);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      resize.disconnect();
      observer.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [text, reduced]);
  return (
    <span ref={wrap} className={`particleText ${ready ? "particleReady" : ""}`}>
      <span className="sourceText">{text}</span>
      <canvas ref={canvasRef} aria-hidden="true" />
    </span>
  );
}
