"use client";

import React from "react";
import GhostPortrait from "./GhostPortrait";

export default function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-end overflow-hidden">

      {/* Background Lighting Orbs */}
      <div className="orb-solar -top-32 left-1/4 opacity-40" />
      <div className="orb-cool top-1/3 -right-20 opacity-30" />

      {/* Subtle Grid */}
      <div className="absolute inset-0 cyber-grid-bg radial-mask pointer-events-none opacity-30" />

      {/* ─── MASSIVE "PRADEA" TEXT — behind portrait, white-silver gradient with nav-style glitch ─── */}
      <div className="absolute inset-0 z-10 flex items-center justify-center overflow-hidden pointer-events-none select-none" style={{ paddingTop: "10%" }}>
        <h1
          className="hero-glitch font-display text-[30.5vw] sm:text-[32.5vw] leading-[0.8] tracking-[0.03em] text-center"
          data-text="PRADEA"
        >
          <span>PRADEA</span>
        </h1>
      </div>

      {/* ─── PORTRAIT: full background on top of text, anchored bottom ─── */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        <GhostPortrait />
      </div>

    </section>
  );
}
