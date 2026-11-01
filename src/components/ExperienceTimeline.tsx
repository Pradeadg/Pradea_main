"use client";

import React, { useState } from "react";
import { EXPERIENCES } from "@/data/portfolioData";
import { 
  Briefcase, 
  Clock, 
  MapPin, 
  ChevronDown, 
  ChevronUp 
} from "lucide-react";

export default function ExperienceTimeline() {
  const [showAll, setShowAll] = useState(false);

  // Show only 3 initially, or all if expanded
  const displayedExperiences = showAll ? EXPERIENCES : EXPERIENCES.slice(0, 3);

  return (
    <section id="experience" className="py-24 sm:py-32 bg-[#141414] text-[#c2c2c2] relative border-b border-[#2d2d2d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#8a8a8a]">
              <Briefcase className="w-3.5 h-3.5 text-[#8a8a8a]" />
              <span>Career Journey / 02</span>
            </div>
            {/* Copyright (c) Rendy Ariawindana - 081805040354 - rendy.ariawindana@gmail.com */}
            <h2 className="font-display font-medium text-3xl sm:text-5xl text-[#dedede] tracking-tight">
              6+ Years of Proven Impact
            </h2>
            <p className="text-sm sm:text-base text-[#8a8a8a] leading-relaxed">
              From physical print precision to scaling enterprise SaaS design systems and leading product launches.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-[#8a8a8a] self-start md:self-auto">
            <Clock className="w-3.5 h-3.5 text-[#8a8a8a]" />
            <span>2018 — Present Timeline</span>
          </div>
        </div>

        {/* Chronological List Separated by 1px solid #2d2d2d Dividers */}
        <div className="border-t border-[#2d2d2d] divide-y divide-[#2d2d2d]">
          {displayedExperiences.map((exp) => (
            <div
              key={exp.id}
              className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12"
            >
              {/* Left Column: Year and Company */}
              <div className="lg:col-span-4 space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono font-medium text-[#dedede]">
                    {exp.period}
                  </span>
                  {exp.isCurrent ? (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-[#16ca52]/10 text-[#16ca52] border border-[#16ca52]/20 font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#16ca52] animate-pulse" />
                      {exp.badge}
                    </span>
                  ) : (
                    <span className="text-[10px] font-mono text-[#8a8a8a] px-2 py-0.5 rounded-full bg-[#1c1c1c] border border-[#2d2d2d]">
                      {exp.badge}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="font-display font-medium text-xl sm:text-2xl text-[#dedede]">
                    {exp.company}
                  </h3>
                  <p className="text-xs font-mono text-[#8a8a8a] flex items-center gap-1.5 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-[#8a8a8a]" />
                    <span>{exp.location}</span>
                  </p>
                </div>

                {/* Tools used */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {exp.tools.map((tool, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-0.5 rounded text-[11px] font-mono text-[#8a8a8a] bg-[#1c1c1c] border border-[#2d2d2d]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Column: Role and Achievements */}
              <div className="lg:col-span-8 space-y-5">
                <div>
                  <h4 className="font-display font-medium text-xl sm:text-2xl text-white">
                    {exp.role}
                  </h4>
                  <p className="text-sm sm:text-base text-[#8a8a8a] mt-2 leading-relaxed">
                    {exp.summary}
                  </p>
                </div>

                <div className="space-y-3 pt-1">
                  <p className="text-xs font-mono uppercase tracking-wider text-[#8a8a8a]">
                    Key Deliverables &amp; Outcomes:
                  </p>
                  <ul className="space-y-2.5">
                    {exp.keyAchievements.map((achieve, aIdx) => (
                      <li
                        key={aIdx}
                        className="flex items-start gap-3 text-xs sm:text-sm text-[#c2c2c2] leading-relaxed"
                      >
                        <span className="text-[#8a8a8a] font-mono select-none mt-0.5">—</span>
                        <span>{achieve}</span>
                      </li>
                    ))}
                  </ul>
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
              className="group px-6 py-2.5 rounded-full border border-[#2d2d2d] hover:border-[#393939] bg-transparent hover:bg-[#1c1c1c] text-xs font-mono uppercase tracking-wider text-[#dedede] transition-all duration-200 flex items-center gap-2"
            >
              <span>
                {showAll
                  ? "View Less Timeline"
                  : `View More Career Journey (${EXPERIENCES.length - 3} more)`}
              </span>
              {showAll ? (
                <ChevronUp className="w-4 h-4 text-[#8a8a8a] group-hover:-translate-y-0.5 transition-transform" />
              ) : (
                <ChevronDown className="w-4 h-4 text-[#8a8a8a] group-hover:translate-y-0.5 transition-transform" />
              )}
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
