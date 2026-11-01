"use client";

import React from "react";
import { EDUCATION_LIST } from "@/data/portfolioData";
import { GraduationCap, Award, BookOpen, CheckCircle2, ArrowUpRight } from "lucide-react";

// Official accreditation and institutional verification endpoints
const CREDENTIAL_VERIFICATION_URLS: Record<string, string> = {
  "edu-dicoding": "https://www.dicoding.com",
  "edu-rakamin": "https://www.rakamin.com",
  "edu-amaliah": "https://smkamaliah1.sch.id",
};

export default function EducationCertifications() {
  return (
    <section id="education" className="py-24 sm:py-32 bg-surface-canvas text-text-primary relative border-b border-border-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-surface-hover border border-border-subtle text-text-muted text-xs font-mono uppercase tracking-wider">
            <GraduationCap className="w-3.5 h-3.5 text-text-muted" />
            <span>Continuous Learning &amp; Foundations</span>
          </div>
          {/* Copyright (c) Rendy Ariawindana - 081805040354 - rendy.ariawindana@gmail.com */}
          <h2 className="font-display font-medium text-3xl sm:text-5xl text-[#dedede] tracking-tight">
            Education &amp; Certifications
          </h2>
          <p className="text-sm sm:text-base text-text-muted leading-relaxed">
            Formalized bootcamp rigor and continuous modern UX heuristic certifications.
          </p>
        </div>

        {/* Education & Accreditation Cards Grid: 1 col on mobile (<640px), 2 cols on tablet (640px-1024px), 3 cols on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {EDUCATION_LIST.map((edu) => (
            <div
              key={edu.id}
              className="p-6 sm:p-7 rounded-2xl bg-surface-card border border-border-subtle hover:border-border-strong transition-colors duration-200 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                {/* Header Metadata Chips */}
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono bg-surface-hover border border-border-subtle text-text-muted">
                    <Award className="w-3 h-3 text-text-muted shrink-0" />
                    <span>{edu.badge}</span>
                  </span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-mono bg-surface-hover border border-border-subtle text-text-muted">
                    {edu.period}
                  </span>
                </div>

                {/* Degree & Institution */}
                <div className="space-y-2">
                  <h3 className="font-display font-medium text-xl text-text-primary tracking-tight">
                    {edu.degree}
                  </h3>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono bg-surface-hover border border-border-subtle text-text-muted w-fit">
                    <BookOpen className="w-3 h-3 text-text-muted shrink-0" />
                    <span>{edu.institution}</span>
                  </div>
                </div>

                {/* Competencies */}
                <div className="space-y-2 pt-3 border-t border-border-subtle">
                  <p className="text-[11px] font-mono text-text-muted uppercase tracking-wider">
                    Competencies:
                  </p>
                  <ul className="space-y-1.5">
                    {edu.skillsLearned.map((skill, sIdx) => (
                      <li key={sIdx} className="flex items-center gap-2 text-xs text-text-body">
                        <CheckCircle2 className="w-3.5 h-3.5 text-text-muted shrink-0" />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Credential Verification Link & Action Icon */}
              <div className="pt-4 border-t border-border-subtle flex items-center justify-between text-xs font-mono">
                <span className="inline-flex items-center gap-1.5 text-text-muted">
                  <CheckCircle2 className="w-3.5 h-3.5 text-accent-green" />
                  <span>Verified Credential</span>
                </span>
                <a
                  href={CREDENTIAL_VERIFICATION_URLS[edu.id] || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link inline-flex items-center gap-1 text-xs font-mono text-[#8a8a8a] hover:text-[#dedede] focus:text-[#dedede] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-gold rounded px-1.5 py-0.5 transition-colors"
                  aria-label={`Verify credential for ${edu.degree} at ${edu.institution}`}
                >
                  <span>Verify</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#8a8a8a] group-hover/link:text-[#dedede] group-focus/link:text-[#dedede] group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-all" />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
