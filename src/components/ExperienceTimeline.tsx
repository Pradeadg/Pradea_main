"use client";

import React, { useState } from "react";
import { EXPERIENCES } from "@/data/portfolioData";
import { 
  Briefcase, 
  Calendar, 
  MapPin, 
  CheckCircle2, 
  Clock, 
  ChevronDown, 
  ChevronUp 
} from "lucide-react";

export default function ExperienceTimeline() {
  const [showAll, setShowAll] = useState(false);

  // Show only 3 initially, or all if expanded
  const displayedExperiences = showAll ? EXPERIENCES : EXPERIENCES.slice(0, 3);

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-obsidian-950/40">
      
      {/* Background glow orb */}
      <div className="absolute top-1/4 -left-32 w-80 h-80 bg-solar-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-solar-500/10 border border-solar-500/20 text-solar-400 text-xs font-mono uppercase tracking-wider">
              <Briefcase className="w-3.5 h-3.5" />
              <span>Career Journey</span>
            </div>
            {/* Copyright (c) Rendy Ariawindana - 081805040354 - rendy.ariawindana@gmail.com */}
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
              6+ Years of{" "}
              <span 
                className="text-gradient-split heading-glitch"
                data-text="Proven Impact"
              >
                Proven Impact
              </span>
            </h2>
            <p className="text-sm sm:text-base text-chrome-400 leading-relaxed">
              From physical print precision to scaling enterprise SaaS design systems and leading product launches.
            </p>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-2xl bg-obsidian-900 border border-white/[0.08] text-xs font-mono text-chrome-300">
            <Clock className="w-4 h-4 text-solar-400" />
            <span>2018 — Present Timeline</span>
          </div>
        </div>

        {/* Timeline Container with Vertical Spine */}
        <div className="relative pl-4 sm:pl-8 border-l border-white/[0.1] space-y-8 ml-2 sm:ml-4">
          {displayedExperiences.map((exp, idx) => (
            <div
              key={exp.id}
              className="relative group transition-all duration-300"
            >
              {/* Timeline Node Dot */}
              <div 
                className={`absolute -left-[21px] sm:-left-[37px] top-6 w-3 h-3 rounded-full border-2 transition-transform duration-300 group-hover:scale-125 ${
                  exp.isCurrent 
                    ? "bg-solar-500 border-solar-300 shadow-md shadow-solar-500/50" 
                    : "bg-obsidian-950 border-chrome-500 group-hover:border-solar-400"
                }`} 
              />

              {/* Card Body */}
              <div
                className={`p-6 sm:p-8 rounded-3xl border transition-all duration-300 backdrop-blur-xl relative overflow-hidden ${
                  exp.isCurrent
                    ? "bg-gradient-to-r from-solar-500/[0.08] via-obsidian-900/80 to-obsidian-900 border-solar-500/30 hover:border-solar-500/60 shadow-xl shadow-solar-500/5"
                    : "bg-obsidian-900/60 border-white/[0.08] hover:border-white/[0.2]"
                }`}
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                  
                  {/* Left Role Info */}
                  <div className="space-y-3 lg:max-w-md">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`text-xs font-mono px-2.5 py-0.5 rounded-full border font-semibold ${
                        exp.isCurrent
                          ? "bg-solar-500/20 text-solar-400 border-solar-500/40"
                          : "bg-white/[0.05] text-chrome-400 border-white/[0.08]"
                      }`}>
                        {exp.badge}
                      </span>
                      <span className="text-xs font-mono text-chrome-400 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {exp.period}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
                        {exp.role}
                      </h3>
                      <div className="flex items-center gap-2 text-sm text-solar-400 font-medium">
                        <span>{exp.company}</span>
                        <span className="text-white/20">•</span>
                        <span className="text-xs text-chrome-400 flex items-center gap-1 font-normal">
                          <MapPin className="w-3 h-3" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-chrome-300 leading-relaxed">
                      {exp.summary}
                    </p>

                    {/* Tools used */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {exp.tools.map((t, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2 py-0.5 rounded bg-white/[0.04] text-[11px] font-mono text-chrome-400 border border-white/[0.06]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right Achievements List */}
                  <div className="flex-1 lg:max-w-xl space-y-3 p-5 rounded-2xl bg-obsidian-950/60 border border-white/[0.06]">
                    <p className="text-xs font-mono uppercase tracking-wider text-chrome-400 font-semibold">
                      Key Deliverables &amp; Outcomes:
                    </p>
                    <ul className="space-y-2.5">
                      {exp.keyAchievements.map((achieve, aIdx) => (
                        <li key={aIdx} className="flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
                          <CheckCircle2 className="w-4 h-4 text-solar-400 shrink-0 mt-0.5" />
                          <span>{achieve}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More / View Less Toggle Button */}
        {EXPERIENCES.length > 3 && (
          <div className="mt-12 flex justify-center">
            <button
              onClick={() => setShowAll(!showAll)}
              className="group px-6 py-3 rounded-2xl bg-obsidian-900 hover:bg-obsidian-850 border border-white/[0.1] hover:border-solar-500/40 text-xs font-mono uppercase tracking-wider text-chrome-300 hover:text-white transition-all duration-200 flex items-center gap-2 shadow-lg"
            >
              <span>{showAll ? "View Less Timeline" : `View More Career Journey (${EXPERIENCES.length - 3} more)`}</span>
              {showAll ? (
                <ChevronUp className="w-4 h-4 text-solar-400 group-hover:-translate-y-0.5 transition-transform" />
              ) : (
                <ChevronDown className="w-4 h-4 text-solar-400 group-hover:translate-y-0.5 transition-transform" />
              )}
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
