"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { EXPERIENCES } from "@/data/portfolioData";
import { PROFILE_EXPERIENCE } from "@/data/profile";
import { tokenizeAchievementText } from "@/utils/textFormatting";
import { 
  Briefcase, 
  Clock, 
  MapPin, 
  Calendar 
} from "lucide-react";

export default function ExperienceTimeline() {
  const shouldReduceMotion = useReducedMotion();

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
              {PROFILE_EXPERIENCE.yearsLabel} of Proven Impact
            </h2>
            <p className="text-sm sm:text-base text-[#8a8a8a] leading-relaxed">
              From physical print precision to scaling enterprise SaaS design systems and leading product launches.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-[#8a8a8a] self-start md:self-auto">
            <Clock className="w-3.5 h-3.5 text-[#8a8a8a]" />
            <span>{PROFILE_EXPERIENCE.careerPeriod} Timeline</span>
          </div>
        </div>

        {/* Vertical Hairline Timeline with Bento Cards */}
        <div className="relative">
          {/* Continuous vertical 1px hairline guide line connecting all items */}
          <div
            className="absolute left-4 sm:left-6 md:left-8 top-8 bottom-8 w-px bg-[#2d2d2d]"
            aria-hidden="true"
          />

          <div className="space-y-8 sm:space-y-10">
            {EXPERIENCES.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.65,
                  ease: [0.16, 1, 0.3, 1],
                  delay: shouldReduceMotion ? 0 : index * 0.08,
                }}
                className="relative pl-10 sm:pl-14 md:pl-16 group"
              >
                {/* Node marker anchored on the vertical hairline guide line */}
                <div
                  className="absolute left-4 sm:left-6 md:left-8 top-8 -translate-x-1/2 flex items-center justify-center z-10"
                  aria-hidden="true"
                >
                  {exp.isCurrent ? (
                    <div className="relative flex items-center justify-center">
                      <span className="absolute w-4 h-4 rounded-full bg-[#16ca52]/20 animate-ping" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#16ca52] ring-2 ring-[#141414]" />
                    </div>
                  ) : (
                    <div className="w-2 h-2 rounded-full bg-[#2d2d2d] group-hover:bg-[#8a8a8a] ring-2 ring-[#141414] transition-colors duration-200" />
                  )}
                </div>

                {/* Editorial Bento Card Frame */}
                <div className="bg-[#1c1c1c] border border-[#2d2d2d] hover:border-[#393939] rounded-2xl p-6 sm:p-8 transition-colors duration-200 shadow-sm">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
                    
                    {/* Left Column: Role Details, Organization, Metadata, and Tool Chips */}
                    <div className="lg:col-span-5 space-y-4">
                      {/* Badge and Period / Location */}
                      <div className="flex flex-wrap items-center gap-2">
                        {exp.isCurrent ? (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-[#16ca52]/10 text-[#16ca52] border border-[#16ca52]/30 font-medium">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#16ca52] animate-pulse" />
                            {exp.badge}
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-mono text-[#8a8a8a] bg-[#141414] border border-[#2d2d2d]">
                            {exp.badge}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#8a8a8a]">
                          <Calendar className="w-3.5 h-3.5 text-[#8a8a8a]" />
                          {exp.period}
                        </span>
                      </div>

                      {/* Role & Company Header */}
                      <div>
                        <h3 className="font-display font-medium text-xl sm:text-2xl text-[#dedede] tracking-tight">
                          {exp.role}
                        </h3>
                        <p className="text-base sm:text-lg font-medium text-[#c2c2c2] mt-0.5">
                          {exp.company}
                        </p>
                        <p className="text-xs font-mono text-[#8a8a8a] flex items-center gap-1.5 mt-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#8a8a8a]" />
                          <span>{exp.location}</span>
                        </p>
                      </div>

                      {/* Role Summary */}
                      <p className="text-sm sm:text-base text-[#8a8a8a] leading-relaxed">
                        {exp.summary}
                      </p>

                      {/* Tool Chips */}
                      <div className="pt-1">
                        <div className="flex flex-wrap gap-1.5">
                          {exp.tools.map((tool, tIdx) => (
                            <span
                              key={tIdx}
                              className="px-2.5 py-1 rounded-full text-xs font-mono bg-[#141414] border border-[#2d2d2d] text-[#8a8a8a]"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Right Column: Key Deliverables & Outcomes with Tokenized Metrics */}
                    <div className="lg:col-span-7 space-y-4 pt-4 lg:pt-0 lg:border-l lg:border-[#2d2d2d] lg:pl-8">
                      <p className="text-xs font-mono uppercase tracking-wider text-[#8a8a8a]">
                        Key Deliverables &amp; Outcomes:
                      </p>
                      <ul className="space-y-3">
                        {exp.keyAchievements.map((achieve, aIdx) => {
                          const tokens = tokenizeAchievementText(achieve);
                          return (
                            <li
                              key={aIdx}
                              className="flex items-start gap-3 text-xs sm:text-sm text-[#c2c2c2] leading-relaxed"
                            >
                              <span className="text-[#8a8a8a] font-mono select-none mt-0.5">—</span>
                              <span>
                                {tokens.map((token, tokIdx) =>
                                  token.isMetric ? (
                                    <span
                                      key={tokIdx}
                                      className="text-[#ffdd1a] font-medium"
                                    >
                                      {token.text}
                                    </span>
                                  ) : (
                                    <span key={tokIdx}>{token.text}</span>
                                  )
                                )}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>

                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
