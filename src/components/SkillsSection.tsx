"use client";

import React from "react";
import { SKILL_CATEGORIES, TOOL_STACK } from "@/data/portfolioData";
import { 
  Sparkles, 
  Wrench, 
  CheckCircle2, 
  Cpu, 
  Compass,
  Palette
} from "lucide-react";

export default function SkillsSection() {
  // Triple tool stack for seamless infinite marquee loop
  const TOOL_MARQUEE = [...TOOL_STACK, ...TOOL_STACK, ...TOOL_STACK];

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      
      {/* Background glow accents */}
      <div className="absolute top-1/3 -right-32 w-80 h-80 bg-solar-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 -left-32 w-80 h-80 bg-sky-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-solar-500/10 border border-solar-500/20 text-solar-400 text-xs font-mono uppercase tracking-wider">
            <Cpu className="w-3.5 h-3.5" />
            <span>Core Competencies &amp; Toolkit</span>
          </div>
          {/* Copyright (c) Rendy Ariawindana - 081805040354 - rendy.ariawindana@gmail.com */}
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
            Crafted for{" "}
            <span 
              className="text-gradient-split heading-glitch"
              data-text="Precision & Scale"
            >
              Precision &amp; Scale
            </span>
          </h2>
          <p className="text-sm sm:text-base text-chrome-400 leading-relaxed">
            Over 6 years of honed discipline in end-to-end product thinking, heuristic research, design systems, and visual creative direction.
          </p>
        </div>

        {/* ─── Core Competencies Cards (No Progress Bars) ─── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {SKILL_CATEGORIES.map((cat, idx) => (
            <div
              key={idx}
              className="p-7 sm:p-8 rounded-3xl bg-obsidian-900/60 border border-white/[0.08] backdrop-blur-xl hover:border-solar-500/30 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-6">
                
                {/* Category Header */}
                <div className="space-y-2 pb-5 border-b border-white/[0.08]">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display font-bold text-xl text-white flex items-center gap-2.5">
                      {idx === 0 ? (
                        <Compass className="w-5 h-5 text-solar-400" />
                      ) : (
                        <Palette className="w-5 h-5 text-sky-400" />
                      )}
                      <span>{cat.category}</span>
                    </h3>
                    <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-white/[0.05] text-chrome-300 border border-white/[0.08]">
                      {cat.skills.length} Specialties
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-chrome-400 leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                {/* Modern Capability Badges Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {cat.skills.map((skill, sIdx) => (
                    <div
                      key={sIdx}
                      className="group/skill p-3 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/[0.06] hover:border-solar-500/30 transition-all duration-200 flex items-center justify-between gap-2"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="w-1.5 h-1.5 rounded-full bg-solar-500 shrink-0" />
                        <span className="text-xs font-medium text-slate-200 group-hover/skill:text-white transition-colors truncate">
                          {skill.name}
                        </span>
                      </div>

                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.05] text-chrome-400 group-hover/skill:text-solar-400 shrink-0">
                        {skill.highlight ? "Mastery" : "Advanced"}
                      </span>
                    </div>
                  ))}
                </div>

              </div>

              {/* Card Bottom Meta */}
              <div className="pt-6 mt-6 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-chrome-400">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>80+ Real Projects Validated</span>
                </span>
                <span className="text-solar-400 font-semibold">6+ Years Active</span>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* ─── Primary Tool Stack & Software: Edge-to-Edge FULL WIDTH Marquee ─── */}
      <div className="w-full mt-4 pt-10 border-t border-white/[0.06] select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Wrench className="w-4 h-4 text-solar-400" />
            <h3 className="text-xs font-mono uppercase tracking-[0.18em] text-chrome-300 font-bold">
              Primary Tool Stack &amp; Software
            </h3>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono text-chrome-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>Daily Production Workflow Ready</span>
          </div>
        </div>

        {/* Full-width strip across the whole screen */}
        <div className="relative w-full overflow-hidden py-3 bg-obsidian-900/40 border-y border-white/[0.04]">
          {/* Left/Right Gradient Fades */}
          <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-44 z-10 bg-gradient-to-r from-obsidian-950 to-transparent pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-44 z-10 bg-gradient-to-l from-obsidian-950 to-transparent pointer-events-none" />

          <div className="marquee-track flex items-center gap-4 whitespace-nowrap">
            {TOOL_MARQUEE.map((tool, idx) => (
              <div
                key={idx}
                className="inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.07] hover:border-solar-500/40 transition-all duration-200"
              >
                <div className="w-2 h-2 rounded-full bg-solar-500 shrink-0" />
                <div>
                  <p className="text-xs font-bold text-white tracking-wide">
                    {tool.name}
                  </p>
                  <p className="text-[10px] font-mono text-chrome-500">
                    {tool.category}
                  </p>
                </div>
                <span className="ml-2 text-[9px] font-mono uppercase px-2 py-0.5 rounded bg-white/[0.05] text-solar-400">
                  {tool.proficiency}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
}
