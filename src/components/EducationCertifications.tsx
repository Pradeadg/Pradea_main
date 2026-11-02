"use client";

import React from "react";
import { motion } from "framer-motion";
import { EDUCATION_LIST } from "@/data/portfolioData";


import { GraduationCap, CheckCircle2, Award, Calendar } from "lucide-react";
import { 
  SPRING_PILL_HOVER_SCALE, 
  SPRING_PILL_TAP_SCALE, 
  TACTILE_SPRING_PHYSICS,
  usePrefersReducedMotion 
} from "@/utils/motion";

export default function EducationCertifications() {
  const prefersReduced = usePrefersReducedMotion();

  return (


    <section 
      id="education" 
      className="py-24 sm:py-32 bg-[#141414] text-[#c2c2c2] relative border-b border-[#2d2d2d]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#8a8a8a]">
              <GraduationCap className="w-3.5 h-3.5 text-[#8a8a8a]" />
              <span>Academic &amp; Certifications / 04</span>
            </div>
            {/* Copyright (c) Rendy Ariawindana - 081805040354 - rendy.ariawindana@gmail.com */}
            <h2 className="font-display font-medium text-3xl sm:text-5xl text-[#dedede] tracking-tight">
              Verified Credentials &amp; <br className="hidden sm:inline" />
              Academic Background
            </h2>
            <p className="text-sm sm:text-base text-[#8a8a8a] leading-relaxed">
              Formalized bootcamp rigor, continuous UX heuristic certifications, and multimedia foundational education.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-[#8a8a8a] self-start md:self-auto">
            <Award className="w-3.5 h-3.5 text-[#8a8a8a]" />
            <span>Continuous Learning</span>
          </div>
        </div>

        {/* Editorial Bento Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {EDUCATION_LIST.map((edu, idx) => (
            <article
              key={edu.id}
              className="group relative flex flex-col justify-between p-6 sm:p-8 rounded-2xl bg-[#1c1c1c] border border-[#2d2d2d] hover:border-[#393939] hover:shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)] transition-all duration-300"
            >
              <div className="space-y-6">
                {/* Card Top Meta: Badge & Period */}
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-[#141414] border border-[#2d2d2d] text-[#dedede] font-medium">
                    {edu.badge}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-[#8a8a8a]">
                    <Calendar className="w-3.5 h-3.5 text-[#8a8a8a]" />
                    <span>{edu.period}</span>
                  </div>
                </div>

                {/* Credential Title & Awarding Institution */}
                <div className="space-y-1.5">
                  <h3 className="font-display font-medium text-xl sm:text-2xl text-[#dedede] tracking-tight group-hover:text-white transition-colors">
                    {edu.degree}
                  </h3>
                  <p className="text-xs sm:text-sm font-mono text-[#8a8a8a]">
                    {edu.institution}
                  </p>
                </div>

                {/* Mastered Competencies Chips */}
                <div className="space-y-3 pt-3 border-t border-[#2d2d2d]">
                  <p className="text-[11px] font-mono text-[#8a8a8a] uppercase tracking-wider">
                    Mastered Competencies
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {edu.skillsLearned.map((skill, sIdx) => (
                      <motion.span
                        key={sIdx}
                        whileHover={prefersReduced ? undefined : { scale: SPRING_PILL_HOVER_SCALE }}
                        whileTap={prefersReduced ? undefined : { scale: SPRING_PILL_TAP_SCALE }}
                        transition={TACTILE_SPRING_PHYSICS}
                        className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono bg-[#141414] border border-[#2d2d2d] hover:border-[#393939] text-[#8a8a8a] hover:text-[#dedede] transition-colors select-none cursor-default"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>





              {/* Card Footer: Verification Badge & Index */}
              <div className="pt-6 mt-6 border-t border-[#2d2d2d] flex items-center justify-between">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#16ca52]/10 border border-[#16ca52]/20 text-[11px] font-mono text-[#16ca52] font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#16ca52] shrink-0" />
                  <span>Verified Credential</span>
                </div>
                <span className="text-xs font-mono text-[#8a8a8a]">
                  0{idx + 1}
                </span>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
