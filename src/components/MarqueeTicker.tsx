"use client";

import React from "react";
import { TOOL_STACK, SKILL_CATEGORIES } from "@/data/portfolioData";

// Extract tools and capabilities from portfolioData to uphold single source of truth
const tools = TOOL_STACK.map((item) => item.name);
const capabilities = SKILL_CATEGORIES.flatMap((category) =>
  category.skills.map((skill) => skill.name)
);

// Interleave tools and capabilities for an editorial rhythmic cadence
const maxLength = Math.max(tools.length, capabilities.length);
const TICKER_ITEMS: string[] = [];
for (let i = 0; i < maxLength; i++) {
  if (i < tools.length) TICKER_ITEMS.push(tools[i]);
  if (i < capabilities.length) TICKER_ITEMS.push(capabilities[i]);
}

// Subtle editorial delimiters: geometric star (✦) and diamond (◈) styled in #ffdd1a or muted neutral #707070
const DELIMITERS = [
  { symbol: "✦", colorClass: "text-accent-gold text-[#ffdd1a]" },
  { symbol: "◈", colorClass: "text-[#707070]" },
];

export default function MarqueeTicker() {
  return (
    <div
      role="region"
      aria-label="Capabilities and master tools ticker"
      tabIndex={0}
      className="marquee-container relative w-full overflow-hidden motion-reduce:overflow-x-auto h-12 sm:h-14 motion-reduce:h-auto motion-reduce:py-3.5 bg-surface-card border-y border-border-subtle flex items-center select-none group focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-border-strong"
    >
      {/* Left editorial gradient fade blending smoothly into canvas #141414 */}
      <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 z-10 bg-gradient-to-r from-surface-canvas to-transparent pointer-events-none motion-reduce:hidden" />
      {/* Right editorial gradient fade blending smoothly into canvas #141414 */}
      <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 z-10 bg-gradient-to-l from-surface-canvas to-transparent pointer-events-none motion-reduce:hidden" />

      {/* Marquee Track: duplicated 3 times for zero-stutter infinite CSS translation */}
      <div className="marquee-track flex items-center gap-0 whitespace-nowrap motion-reduce:whitespace-normal motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:animate-none motion-reduce:transform-none group-hover:[animation-play-state:paused] hover:[animation-play-state:paused] focus-within:[animation-play-state:paused]">
        {/* Loop 1: Primary track */}
        {TICKER_ITEMS.map((item, i) => {
          const delimiter = DELIMITERS[i % DELIMITERS.length];
          return (
            <span key={`t1-${i}`} className="inline-flex items-center gap-3 px-5 sm:px-6">
              <span
                className={`${delimiter.colorClass} text-[10px] select-none`}
                aria-hidden="true"
              >
                {delimiter.symbol}
              </span>
              <span className="font-sans text-xs uppercase tracking-[0.25em] text-text-muted hover:text-text-primary transition-colors duration-200 whitespace-nowrap">
                {item}
              </span>
            </span>
          );
        })}

        {/* Loop 2: Seamless repeat (hidden when reduced motion is preferred) */}
        {TICKER_ITEMS.map((item, i) => {
          const delimiter = DELIMITERS[i % DELIMITERS.length];
          return (
            <span
              key={`t2-${i}`}
              className="inline-flex items-center gap-3 px-5 sm:px-6 motion-reduce:hidden"
              aria-hidden="true"
            >
              <span
                className={`${delimiter.colorClass} text-[10px] select-none`}
                aria-hidden="true"
              >
                {delimiter.symbol}
              </span>
              <span className="font-sans text-xs uppercase tracking-[0.25em] text-text-muted hover:text-text-primary transition-colors duration-200 whitespace-nowrap">
                {item}
              </span>
            </span>
          );
        })}

        {/* Loop 3: Seamless repeat (hidden when reduced motion is preferred) */}
        {TICKER_ITEMS.map((item, i) => {
          const delimiter = DELIMITERS[i % DELIMITERS.length];
          return (
            <span
              key={`t3-${i}`}
              className="inline-flex items-center gap-3 px-5 sm:px-6 motion-reduce:hidden"
              aria-hidden="true"
            >
              <span
                className={`${delimiter.colorClass} text-[10px] select-none`}
                aria-hidden="true"
              >
                {delimiter.symbol}
              </span>
              <span className="font-sans text-xs uppercase tracking-[0.25em] text-text-muted hover:text-text-primary transition-colors duration-200 whitespace-nowrap">
                {item}
              </span>
            </span>
          );
        })}
      </div>
    </div>
  );
}
