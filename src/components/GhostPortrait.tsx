"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";

export default function GhostPortrait() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-full select-none"
    >
      {/* Ghost Layer 1: Warm Orange Kinetic Trail */}
      <div
        className="absolute inset-0 opacity-55 mix-blend-screen filter blur-[4px] transition-transform duration-500 ease-out pointer-events-none"
        style={{
          transform: `translate(${mousePos.x * -30 - 12}px, ${mousePos.y * -30 + 6}px) scale(1.03)`,
        }}
      >
        <Image
          src="/images/predea.png"
          alt=""
          fill
          priority
          sizes="(max-width: 768px) 90vw, 600px"
          className="object-contain object-bottom brightness-110 hue-rotate-[-8deg]"
          aria-hidden="true"
        />
      </div>

      {/* Ghost Layer 2: Cool Silver/Cyan Double Exposure Trail */}
      <div
        className="absolute inset-0 opacity-45 mix-blend-color-dodge filter blur-[5px] transition-transform duration-700 ease-out pointer-events-none"
        style={{
          transform: `translate(${mousePos.x * 20 + 14}px, ${mousePos.y * 20 - 8}px) scale(0.97)`,
        }}
      >
        <Image
          src="/images/predea.png"
          alt=""
          fill
          sizes="(max-width: 768px) 90vw, 600px"
          className="object-contain object-bottom saturate-150 contrast-125"
          aria-hidden="true"
        />
      </div>

      {/* Main Sharp Portrait */}
      <div
        className="relative w-full h-full transition-transform duration-200 ease-out"
        style={{
          transform: `translate(${mousePos.x * 8}px, ${mousePos.y * 8}px)`,
        }}
      >
        <Image
          src="/images/predea.png"
          alt="Adam Teja (Pradea) — Product & UI/UX Designer Expert"
          fill
          priority
          sizes="(max-width: 768px) 90vw, 600px"
          className="object-contain object-bottom"
        />
      </div>
    </div>
  );
}
