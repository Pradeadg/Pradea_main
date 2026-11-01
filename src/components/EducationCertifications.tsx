"use client";

import React from "react";
import { EDUCATION_LIST } from "@/data/portfolioData";
import { GraduationCap, Award, BookOpen, CheckCircle2 } from "lucide-react";

export default function EducationCertifications() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-solar-500/10 border border-solar-500/20 text-solar-400 text-xs font-mono uppercase tracking-wider">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Continuous Learning &amp; Foundations</span>
          </div>
          {/* Copyright (c) Rendy Ariawindana - 081805040354 - rendy.ariawindana@gmail.com */}
          <h2 className="font-display font-bold text-2xl sm:text-4xl text-white tracking-tight">
            Education &amp;{" "}
            <span 
              className="text-gradient-split heading-glitch"
              data-text="Certifications"
            >
              Certifications
            </span>
          </h2>
          <p className="text-xs sm:text-sm text-chrome-400">
            Formalized bootcamp rigor and continuous modern UX heuristic certifications.
          </p>
        </div>

        {/* Education Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {EDUCATION_LIST.map((edu) => (
            <div
              key={edu.id}
              className="p-6 sm:p-7 rounded-3xl bg-obsidian-900/60 border border-white/[0.08] hover:border-solar-500/40 backdrop-blur-xl transition-all duration-300 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-solar-500/15 text-solar-400 border border-solar-500/30">
                    {edu.badge}
                  </span>
                  <span className="text-xs font-mono text-chrome-400">
                    {edu.period}
                  </span>
                </div>

                <div>
                  <h3 className="font-display font-bold text-lg text-white">
                    {edu.degree}
                  </h3>
                  <p className="text-xs text-solar-400 font-medium">
                    {edu.institution}
                  </p>
                </div>

                <div className="space-y-2 pt-2 border-t border-white/[0.06]">
                  <p className="text-[11px] font-mono text-chrome-400 uppercase tracking-wider">
                    Competencies:
                  </p>
                  <ul className="space-y-1.5">
                    {edu.skillsLearned.map((skill, sIdx) => (
                      <li key={sIdx} className="flex items-center gap-2 text-xs text-chrome-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-solar-400 shrink-0" />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.06] text-[11px] font-mono text-chrome-500">
                Verified Credential
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
