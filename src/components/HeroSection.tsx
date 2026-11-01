"use client";

import React from "react";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-[90vh] sm:min-h-screen flex items-center justify-center pt-28 pb-20 sm:pt-36 sm:pb-28 lg:pt-40 lg:pb-32 px-5 sm:px-8 overflow-hidden bg-[#141414]"
    >
      {/* Subtle radial illumination to establish editorial depth without neon or orange tones */}
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.035),transparent_70%)] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center space-y-6 sm:space-y-8">
        {/* Eyebrow: Uppercase tracking badge */}
        <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-[#2d2d2d] bg-[#1c1c1c]/70 text-[11px] sm:text-xs font-mono uppercase tracking-[0.2em] text-[#8a8a8a] select-none shadow-sm">
          PRODUCT &amp; UI/UX DESIGN PARTNER
        </div>

        {/* Main headline: clamp(36px, 6.5vw, 72px) fluid Plus Jakarta Sans Medium */}
        <h1
          className="font-sans font-medium text-[clamp(36px,6.5vw,72px)] leading-[1.12] tracking-[-0.02em] text-[#dedede] max-w-4xl"
          style={{ fontSize: "clamp(36px, 6.5vw, 72px)" }}
        >
          Crafting high-conversion digital products &amp; scalable design systems with engineering precision.
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-lg md:text-xl text-[#8a8a8a] max-w-2xl font-normal leading-relaxed">
          6+ years crafting high-conversion SaaS &amp; Fintech systems. Based in Bogor, ID.
        </p>

        {/* Pill CTA buttons (rounded-full) */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 pt-2 w-full sm:w-auto">
          {/* Primary: Filled light pill */}
          <a
            href="#work"
            className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#dedede] text-[#141414] font-medium text-sm sm:text-base hover:bg-white transition-all duration-200 shadow-sm"
          >
            Explore Work
          </a>

          {/* Secondary: Outlined pill */}
          <a
            href="#contact"
            className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-full border border-[#2d2d2d] text-[#c2c2c2] font-medium text-sm sm:text-base hover:border-[#393939] hover:text-[#dedede] transition-all duration-200"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
}
