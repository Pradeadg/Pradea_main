"use client";

import React from "react";

const ITEMS = [
  { label: "Figma", symbol: "✦" },
  { label: "Design Thinking", symbol: "◈" },
  { label: "Deep Learning", symbol: "✦" },
  { label: "LLM Integration", symbol: "◈" },
  { label: "Vibe Coding", symbol: "✦" },
  { label: "User Research", symbol: "◈" },
  { label: "Prototyping", symbol: "✦" },
  { label: "AI-Driven UX", symbol: "◈" },
  { label: "Design System", symbol: "✦" },
  { label: "Prompt Engineering", symbol: "◈" },
  { label: "Information Architecture", symbol: "✦" },
  { label: "Usability Testing", symbol: "◈" },
  { label: "Motion Design", symbol: "✦" },
  { label: "Generative AI", symbol: "◈" },
  { label: "FigJam", symbol: "✦" },
  { label: "Neural UX", symbol: "◈" },
  { label: "Interaction Design", symbol: "✦" },
  { label: "RAG Pipeline", symbol: "◈" },
  { label: "Design Ops", symbol: "✦" },
  { label: "Multimodal AI", symbol: "◈" },
];

// Duplicate for seamless infinite loop
const TRACK = [...ITEMS, ...ITEMS, ...ITEMS];

export default function MarqueeTicker() {
  return (
    <div className="relative w-full overflow-hidden bg-obsidian-900/60 border-y border-white/[0.07] py-3.5 select-none">

      {/* Left fade */}
      <div className="absolute left-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-r from-obsidian-950 to-transparent pointer-events-none" />
      {/* Right fade */}
      <div className="absolute right-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-l from-obsidian-950 to-transparent pointer-events-none" />

      <div className="marquee-track flex items-center gap-0 whitespace-nowrap">
        {TRACK.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-3 px-5">
            <span className="text-solar-500/70 text-[10px]">{item.symbol}</span>
            <span className="text-[11px] uppercase tracking-[0.2em] font-medium text-chrome-300/80 hover:text-white transition-colors duration-200">
              {item.label}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
