"use client";

import React from "react";
import { DESIGN_PRINCIPLES, PERSONAL_INFO } from "@/data/portfolioData";
import { Compass, Workflow } from "lucide-react";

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
    <section 
      id="philosophy" 
      className="py-24 sm:py-32 bg-[#141414] text-[#c2c2c2] relative border-b border-[#2d2d2d]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 sm:mb-20 gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#8a8a8a]">
              <Compass className="w-3.5 h-3.5 text-[#8a8a8a]" />
              <span>Design Approach &amp; Process</span>
            </div>
            {/* Copyright (c) Rendy Ariawindana - 081805040354 - rendy.ariawindana@gmail.com */}
            <h2 className="font-display font-medium text-3xl sm:text-5xl text-[#dedede] tracking-tight">
              How I Solve Complex Friction
            </h2>
            <p className="text-sm sm:text-base text-[#8a8a8a] leading-relaxed">
              &ldquo;{PERSONAL_INFO.philosophy}&rdquo;
            </p>
          </div>
        </div>

        {/* ─── SECTION A: Core Pillars (mapped directly from DESIGN_PRINCIPLES) ─── */}
        <div className="mb-20 sm:mb-24">
          <div className="flex items-center justify-between pb-4 mb-2 border-b border-[#2d2d2d]">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#8a8a8a]">
              Core Principles / 01–04
            </h3>
            <span className="text-xs font-mono text-[#8a8a8a]">
              4 Pillars
            </span>
          </div>

          <div className="border-t border-b border-[#2d2d2d] divide-y divide-[#2d2d2d]">
            {DESIGN_PRINCIPLES.map((principle) => (
              <div
                key={principle.num}
                className="py-8 sm:py-10 grid grid-cols-1 md:grid-cols-12 gap-2 sm:gap-4 md:gap-8 items-start"
              >
                {/* Monospace Number in #8a8a8a */}
                <div className="md:col-span-2">
                  <span className="font-mono text-sm sm:text-base text-[#8a8a8a]">
                    {principle.num}
                  </span>
                </div>

                {/* Title in #dedede */}
                <div className="md:col-span-4">
                  <h4 className="font-display font-medium text-lg sm:text-xl text-[#dedede]">
                    {principle.title}
                  </h4>
                </div>

                {/* Description in #c2c2c2 */}
                <div className="md:col-span-6">
                  <p className="text-sm sm:text-base text-[#c2c2c2] leading-relaxed">
                    {principle.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ─── SECTION B: 4-Stage UX Lifecycle (Editorial Numbered Rows) ─── */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-2 border-b border-[#2d2d2d] gap-4">
            <div className="space-y-1">
              <h3 className="font-display font-medium text-xl sm:text-2xl text-[#dedede] flex items-center gap-2">
                <Workflow className="w-5 h-5 text-[#8a8a8a]" />
                <span>The End-to-End Product Design Lifecycle</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#8a8a8a]">
                A repeatable framework ensuring zero ambiguity between research discovery and engineering release.
              </p>
            </div>
            <span className="text-xs font-mono text-[#16ca52] bg-[#16ca52]/10 px-3 py-1 rounded-full border border-[#16ca52]/20 self-start sm:self-auto flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#16ca52] animate-pulse" />
              <span>Production Tested</span>
            </span>
          </div>

          <div className="divide-y divide-[#2d2d2d] border-b border-[#2d2d2d]">
            {steps.map((s, idx) => (
              <div
                key={s.step || idx}
                className="group py-6 sm:py-8 px-4 sm:px-6 -mx-4 sm:-mx-6 transition-colors duration-200 hover:bg-[#1c1c1c] rounded-lg grid grid-cols-1 md:grid-cols-12 gap-2 sm:gap-4 md:gap-8 items-start"
              >
                {/* Step indicator in monospace typography #8a8a8a */}
                <div className="md:col-span-2 flex items-center gap-2">
                  <span className="font-mono text-sm sm:text-base text-[#8a8a8a] group-hover:text-[#dedede] transition-colors">
                    {s.step}
                  </span>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#707070] group-hover:text-[#8a8a8a] transition-colors">
                    Phase
                  </span>
                </div>

                {/* Title in #dedede */}
                <div className="md:col-span-4">
                  <h4 className="font-display font-medium text-base sm:text-lg text-[#dedede] group-hover:text-white transition-colors">
                    {s.title}
                  </h4>
                </div>

                {/* Description with hover contrast elevation to #dedede */}
                <div className="md:col-span-6">
                  <p className="text-sm sm:text-base text-[#8a8a8a] group-hover:text-[#dedede] transition-colors leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
