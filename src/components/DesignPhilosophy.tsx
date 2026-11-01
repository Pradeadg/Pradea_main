"use client";

import React from "react";
import { DESIGN_PRINCIPLES, PERSONAL_INFO } from "@/data/portfolioData";
import { Compass, Lightbulb, Workflow, Sparkles, Check, ArrowRight } from "lucide-react";

export default function DesignPhilosophy() {
  const steps = [
    {
      step: "01",
      title: "Discover & Heuristics",
      desc: "User interviews, empathy mapping, competitor matrix, and quantitative baseline metrics."
    },
    {
      step: "02",
      title: "Information Architecture",
      desc: "User flows, low-fidelity wireframes, and rapid structural stress testing."
    },
    {
      step: "03",
      title: "High-Fidelity & Motion",
      desc: "Component tokenization, WCAG AA color validation, kinetic micro-interactions in Figma."
    },
    {
      step: "04",
      title: "Validation & Handoff",
      desc: "Maze usability testing, heuristic iterations, and clean dev handoff with specs."
    }
  ];

  return (
    <section id="philosophy" className="py-28 relative overflow-hidden bg-obsidian-950/70 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-solar-500/10 border border-solar-500/20 text-solar-400 text-xs font-mono uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5" />
            <span>Design Approach &amp; Process</span>
          </div>
          {/* Copyright (c) Rendy Ariawindana - 081805040354 - rendy.ariawindana@gmail.com */}
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
            How I Solve{" "}
            <span 
              className="text-gradient-split heading-glitch"
              data-text="Complex Friction"
            >
              Complex Friction
            </span>
          </h2>
          <p className="text-sm sm:text-base text-chrome-400 leading-relaxed">
            &ldquo;{PERSONAL_INFO.philosophy}&rdquo;
          </p>
        </div>

        {/* 4 Core Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {DESIGN_PRINCIPLES.map((principle, idx) => (
            <div
              key={idx}
              className="p-6 rounded-3xl bg-obsidian-900/60 border border-white/[0.08] hover:border-solar-500/40 backdrop-blur-xl transition-all duration-300 space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <span className="font-display font-black text-3xl text-gradient-solar">
                  {principle.num}
                </span>
                <h3 className="font-display font-bold text-lg text-white">
                  {principle.title}
                </h3>
                <p className="text-xs sm:text-sm text-chrome-300 leading-relaxed">
                  {principle.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.06] text-[10px] font-mono text-solar-400 uppercase tracking-wider flex items-center gap-1">
                <span>Core Pillar</span>
                <Sparkles className="w-3 h-3" />
              </div>
            </div>
          ))}
        </div>

        {/* 4-Stage UX Lifecycle */}
        <div className="p-8 sm:p-10 rounded-3xl bg-obsidian-900/70 border border-white/[0.08] backdrop-blur-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-8 border-b border-white/[0.08] gap-4">
            <div className="space-y-1">
              <h3 className="font-display font-bold text-xl text-white flex items-center gap-2">
                <Workflow className="w-5 h-5 text-solar-400" />
                <span>The End-to-End Product Design Lifecycle</span>
              </h3>
              <p className="text-xs sm:text-sm text-chrome-400">
                A repeatable framework ensuring zero ambiguity between research discovery and engineering release.
              </p>
            </div>
            <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20 self-start sm:self-auto">
              Production Tested
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s, idx) => (
              <div key={idx} className="relative p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-solar-400">
                    PHASE {s.step}
                  </span>
                  <div className="w-2 h-2 rounded-full bg-solar-500/40" />
                </div>
                <h4 className="font-semibold text-sm text-white">
                  {s.title}
                </h4>
                <p className="text-xs text-chrome-400 leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
