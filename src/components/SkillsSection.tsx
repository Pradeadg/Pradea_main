"use client";

import React from "react";
import { SKILL_CATEGORIES, TOOL_STACK } from "@/data/portfolioData";
import { 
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
    <section 
      id="skills" 
      className="py-24 bg-surface-canvas text-text-body relative overflow-hidden border-b border-border-subtle"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-surface-card border border-border-subtle text-text-muted text-xs font-mono uppercase tracking-wider">
            <Cpu className="w-3.5 h-3.5 text-text-muted" />
            <span>Core Competencies &amp; Toolkit</span>
          </div>
          {/* Copyright (c) Rendy Ariawindana - 081805040354 - rendy.ariawindana@gmail.com */}
          <h2 className="font-display font-medium text-3xl sm:text-5xl text-text-primary tracking-tight">
            Crafted for Precision &amp; Scale
          </h2>
          <p className="text-sm sm:text-base text-text-muted leading-relaxed">
            Over 6 years of honed discipline in end-to-end product thinking, heuristic research, design systems, and visual creative direction.
          </p>
        </div>

        {/* ─── Core Competencies Cards (No Progress Bars) ─── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
          {SKILL_CATEGORIES.map((cat, idx) => (
            <div
              key={idx}
              className="p-7 sm:p-8 rounded-3xl bg-surface-card border border-border-subtle hover:border-border-strong transition-colors duration-300 flex flex-col justify-between"
            >
              <div className="space-y-6">
                
                {/* Category Header */}
                <div className="space-y-2 pb-5 border-b border-border-subtle">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display font-medium text-xl text-text-primary flex items-center gap-2.5">
                      {idx === 0 ? (
                        <Compass className="w-5 h-5 text-accent-gold" />
                      ) : (
                        <Palette className="w-5 h-5 text-text-muted" />
                      )}
                      <span>{cat.category}</span>
                    </h3>
                    <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-surface-hover text-text-muted border border-border-subtle">
                      {cat.skills.length} Specialties
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                {/* Modern Capability Badges Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {cat.skills.map((skill, sIdx) => (
                    <div
                      key={sIdx}
                      className="p-3 rounded-xl bg-surface-hover border border-border-subtle hover:border-border-strong transition-colors duration-200 flex items-center justify-between gap-2"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="w-1.5 h-1.5 rounded-full bg-border-strong shrink-0" />
                        <span className="text-xs font-medium text-text-primary truncate">
                          {skill.name}
                        </span>
                      </div>

                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-surface-card border border-border-subtle text-text-muted shrink-0">
                        {skill.highlight ? "Mastery" : "Advanced"}
                      </span>
                    </div>
                  ))}
                </div>

              </div>

              {/* Card Bottom Meta */}
              <div className="pt-6 mt-6 border-t border-border-subtle flex items-center justify-between text-xs font-mono text-text-muted">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-accent-green" />
                  <span>80+ Real Projects Validated</span>
                </span>
                <span className="text-accent-gold font-semibold">6+ Years Active</span>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* ─── Primary Tool Stack & Software: Edge-to-Edge FULL WIDTH Marquee ─── */}
      <div className="w-full mt-4 pt-10 border-t border-border-subtle select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Wrench className="w-4 h-4 text-text-muted" />
            <h3 className="text-xs font-mono uppercase tracking-[0.18em] text-text-primary font-bold">
              Primary Tool Stack &amp; Software
            </h3>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono text-text-muted">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-green animate-pulse" />
            <span>Daily Production Workflow Ready</span>
          </div>
        </div>

        {/* Full-width strip across the whole screen */}
        <div 
          tabIndex={0}
          role="region"
          aria-label="Primary tool stack and software marquee"
          className="relative w-full overflow-x-auto focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-border-strong py-3 bg-surface-card border-y border-border-subtle"
        >
          {/* Left/Right Gradient Fades */}
          <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-44 z-10 bg-gradient-to-r from-surface-canvas to-transparent pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-44 z-10 bg-gradient-to-l from-surface-canvas to-transparent pointer-events-none" />

          <div className="marquee-track flex items-center gap-4 whitespace-nowrap motion-reduce:animate-none motion-reduce:transform-none focus-within:[animation-play-state:paused]">
            {TOOL_MARQUEE.map((tool, idx) => (
              <div
                key={idx}
                tabIndex={0}
                className="inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-surface-hover hover:bg-surface-canvas border border-border-subtle hover:border-border-strong transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-border-strong"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-border-strong shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-text-primary tracking-wide">
                    {tool.name}
                  </p>
                  <p className="text-[10px] font-mono text-text-muted">
                    {tool.category}
                  </p>
                </div>
                <span className="ml-2 text-[9px] font-mono uppercase px-2 py-0.5 rounded bg-surface-card border border-border-subtle text-text-muted">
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
