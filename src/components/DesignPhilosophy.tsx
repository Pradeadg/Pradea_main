"use client";

import React from "react";
import { DESIGN_PRINCIPLES, PERSONAL_INFO } from "@/data/portfolioData";
import { Compass, Workflow, Sparkles, CheckCircle2 } from "lucide-react";

/**
 * Tier B: Operational 4-Stage UX Lifecycle Presentation Constants
 * Encapsulated locally to maintain data immutability of portfolioData.ts
 */
interface LifecycleStage {
  step: string;
  phase: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

const LIFECYCLE_STAGES: readonly LifecycleStage[] = [
  {
    step: "01",
    phase: "PHASE 01",
    title: "Discover & Heuristics",
    description: "User interviews, empathy mapping, competitor matrix, and quantitative baseline metrics.",
    icon: Compass,
  },
  {
    step: "02",
    phase: "PHASE 02",
    title: "Information Architecture",
    description: "User flows, low-fidelity wireframes, and rapid structural stress testing.",
    icon: Workflow,
  },
  {
    step: "03",
    phase: "PHASE 03",
    title: "High-Fidelity & Motion",
    description: "Component tokenization, WCAG AA color validation, kinetic micro-interactions in Figma.",
    icon: Sparkles,
  },
  {
    step: "04",
    phase: "PHASE 04",
    title: "Validation & Handoff",
    description: "Maze usability testing, heuristic iterations, and clean dev handoff with specs.",
    icon: CheckCircle2,
  },
];

export default function DesignPhilosophy() {
  return (
    <section 
      id="philosophy" 
      className="py-24 sm:py-32 bg-[#141414] text-[#c2c2c2] relative border-b border-[#2d2d2d]"
    >
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ─── SECTION HEADER: Editorial Pill Badge, Title & Philosophy Quote ─── */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1c1c1c] border border-[#2d2d2d] text-[#8a8a8a] text-xs font-mono uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5 text-[#8a8a8a]" />
            <span>Design Approach &amp; Process</span>
          </div>

          {/* Copyright (c) Rendy Ariawindana - 081805040354 - rendy.ariawindana@gmail.com */}
          <h2 className="font-display font-medium text-3xl sm:text-4xl lg:text-5xl text-[#dedede] tracking-tight">
            How I Solve Complex Friction
          </h2>

          <blockquote className="text-sm sm:text-base lg:text-lg text-[#c2c2c2] leading-relaxed italic max-w-2xl mx-auto pt-1 font-normal">
            &ldquo;{PERSONAL_INFO.philosophy}&rdquo;
          </blockquote>
        </div>

        {/* ─── TIER A: 4 Core Design Pillars with Oversized Numerals ─── */}
        <div className="mb-16 sm:mb-20">
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#8a8a8a]">
              <Sparkles className="w-3.5 h-3.5 text-[#8a8a8a]" />
              <span>Tier A • Core Design Pillars</span>
            </div>
            <span className="text-xs font-mono text-[#707070]">
              04 Foundational Principles
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {DESIGN_PRINCIPLES.map((principle) => (
              <div
                key={principle.num}
                className="group p-6 sm:p-7 rounded-2xl bg-[#1c1c1c] border border-[#2d2d2d] hover:border-[#393939] transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <span className="font-mono text-5xl sm:text-6xl font-bold tracking-tighter text-[#393939] group-hover:text-[#dedede] hover:text-[#ffdd1a] transition-colors duration-300 select-none block">
                    {principle.num}
                  </span>
                  <h3 className="font-display font-medium text-lg sm:text-xl text-[#dedede] tracking-tight group-hover:text-white transition-colors">
                    {principle.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#8a8a8a] leading-relaxed font-normal">
                    {principle.description}
                  </p>
                </div>

                <div className="pt-4 mt-6 border-t border-[#2d2d2d] text-[11px] font-mono text-[#8a8a8a] uppercase tracking-wider flex items-center justify-between">
                  <span>Core Pillar</span>
                  <Sparkles className="w-3.5 h-3.5 text-[#8a8a8a] group-hover:text-[#ffdd1a] transition-colors" />
                </div>
              </div>
            ))}
          </div>
        </div>

I'll read the conflict in the file so the merged lines match the current side exactly.        {/* ─── TIER B: 4-Stage End-to-End Product Design Lifecycle Framework ─── */}
        <div className="p-6 sm:p-8 lg:p-10 rounded-2xl bg-[#1c1c1c] border border-[#2d2d2d] shadow-2xl">
          {/* Bento Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-8 border-b border-[#2d2d2d] gap-4">
            <div className="space-y-1 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#8a8a8a]">
                <Workflow className="w-3.5 h-3.5 text-[#8a8a8a]" />
                <span>Tier B • Operational UX Lifecycle</span>
              </div>
              <h3 className="font-display font-medium text-xl sm:text-2xl text-[#dedede] tracking-tight">
                The End-to-End Product Design Lifecycle
              </h3>
              <p className="text-xs sm:text-sm text-[#8a8a8a] leading-relaxed">
                A repeatable framework ensuring zero ambiguity between research discovery and engineering release.
              </p>
            </div>
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#141414] border border-[#2d2d2d] text-xs font-mono text-[#16ca52] self-start sm:self-auto">
              <span className="w-1.5 h-1.5 rounded-full bg-[#16ca52] animate-pulse" />
              <span>Production Tested</span>
            </div>
          </div>

          {/* 4 Stages Bento Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {LIFECYCLE_STAGES.map((stage) => {
              const StageIcon = stage.icon;
              return (
                <div
                  key={stage.step}
                  className="group relative p-5 sm:p-6 rounded-xl bg-[#141414] border border-[#2d2d2d] hover:border-[#393939] transition-all duration-200 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-medium text-[#8a8a8a] group-hover:text-[#ffdd1a] transition-colors">
                        {stage.phase}
                      </span>
                      <div className="w-7 h-7 rounded-lg bg-[#1c1c1c] border border-[#2d2d2d] flex items-center justify-center text-[#8a8a8a] group-hover:text-[#dedede] group-hover:border-[#393939] transition-colors">
                        <StageIcon className="w-3.5 h-3.5" />
                      </div>
                    </div>
                    <h4 className="font-display font-medium text-sm sm:text-base text-[#dedede] group-hover:text-white transition-colors">
                      <span className="text-[#8a8a8a] mr-1.5">{stage.step}</span>
                      {stage.title}
                    </h4>
                    <p className="text-xs text-[#8a8a8a] leading-relaxed font-normal">
                      {stage.description}
                    </p>
                  </div>

                  <div className="pt-3 mt-4 border-t border-[#2d2d2d]/60 flex items-center justify-between text-[10px] font-mono text-[#707070]">
                    <span>Stage {stage.step} / 04</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2d2d2d] group-hover:bg-[#16ca52] transition-colors" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
