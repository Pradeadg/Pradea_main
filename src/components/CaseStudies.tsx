"use client";

import React, { useState } from "react";
import { CASE_STUDIES, CaseStudy } from "@/data/portfolioData";
import ProjectModal from "./ProjectModal";
import { ArrowUpRight, FolderGit2 } from "lucide-react";

export default function CaseStudies() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeProject, setActiveProject] = useState<CaseStudy | null>(null);

  const categories = ["All", "Product Design", "Brand Identity", "Mobile UX", "Design System"];

  const filteredProjects = selectedCategory === "All"
    ? CASE_STUDIES
    : CASE_STUDIES.filter(p => p.category === selectedCategory);

  return (
    <section id="work" className="py-24 sm:py-32 bg-[#141414] text-[#c2c2c2] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#8a8a8a]">
              <FolderGit2 className="w-3.5 h-3.5 text-[#8a8a8a]" />
              <span>Selected Works / 01</span>
            </div>
            {/* Copyright (c) Rendy Ariawindana - 081805040354 - rendy.ariawindana@gmail.com */}
            <h2 className="font-display font-medium text-3xl sm:text-5xl text-[#dedede] tracking-tight">
              Featured Case Studies &amp; <br className="hidden sm:inline" />
              Digital Products
            </h2>
            <p className="text-sm sm:text-base text-[#8a8a8a] leading-relaxed">
              Selected digital products, SaaS workflows, and scalable design architecture.
            </p>
          </div>

          {/* Minimalist Text Filter Pills (rounded-full) */}
          <div className="flex flex-wrap items-center gap-2 self-start md:self-auto">
            {categories.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-1.5 rounded-full text-xs font-mono transition-all duration-200 ${
                    isSelected
                      ? "bg-[#dedede] text-[#141414] font-medium"
                      : "text-[#8a8a8a] hover:text-[#dedede] border border-[#2d2d2d] hover:border-[#393939] bg-transparent"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Editorial Project Rows separated by 1px hairline border in #2d2d2d */}
        <div className="border-t border-[#2d2d2d] divide-y divide-[#2d2d2d]">
          {filteredProjects.map((project, idx) => (
            <article
              key={project.id}
              onClick={() => setActiveProject(project)}
              className="group py-10 sm:py-14 cursor-pointer transition-colors duration-200"
            >
              {/* Split Info Row */}
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 mb-8">
                {/* Left: Project title (subtle hover translation) + category */}
                <div className="space-y-3 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-[#8a8a8a]">
                    <span className="text-[#dedede] font-medium">0{idx + 1}</span>
                    <span>/</span>
                    <span className="uppercase tracking-wider">{project.category}</span>
                    <span>•</span>
                    <span>{project.period}</span>
                    <span>•</span>
                    <span className="text-[#707070]">{project.clientOrContext}</span>
                  </div>

                  <h3 className="font-display font-medium text-2xl sm:text-3xl lg:text-4xl text-[#dedede] group-hover:text-white transition-transform duration-200 group-hover:translate-x-1.5 flex items-center gap-3">
                    <span>{project.title}</span>
                    <ArrowUpRight className="w-5 h-5 sm:w-6 sm:h-6 text-[#8a8a8a] group-hover:text-[#dedede] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                  </h3>

                  <p className="text-sm sm:text-base text-[#8a8a8a] leading-relaxed line-clamp-2">
                    {project.tagline}
                  </p>
                </div>

                {/* Right: Impact metrics & tags in #8a8a8a typography */}
                <div className="flex flex-col lg:items-end gap-4 shrink-0">
                  {/* Impact Metrics */}
                  <div className="flex flex-wrap items-center gap-6 lg:gap-8">
                    {project.metrics.map((m, mIdx) => (
                      <div key={mIdx} className="text-left lg:text-right">
                        <div className="font-mono font-semibold text-base sm:text-xl text-[#dedede]">
                          {m.value}
                        </div>
                        <div className="text-[11px] font-mono uppercase tracking-wider text-[#8a8a8a]">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Tags in #8a8a8a typography */}
                  <div className="flex flex-wrap gap-2 lg:justify-end">
                    {project.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-xs font-mono text-[#8a8a8a]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Clean 16:9 preview container with rounded-xl, subtle zoom on hover (scale-[1.02]), remove cyberpunk neon glow effects */}
              <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] lg:aspect-[16/9] rounded-xl overflow-hidden border border-[#2d2d2d] bg-[#1c1c1c]">
                <div className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-[1.02] flex flex-col justify-between p-6 sm:p-10">
                  {/* Subtle architectural background texture */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#242424]/40 via-[#1c1c1c] to-[#141414] pointer-events-none" />
                  
                  {/* Top of preview card */}
                  <div className="relative z-10 flex items-center justify-between text-xs font-mono text-[#8a8a8a]">
                    <span className="uppercase tracking-widest">{project.category}</span>
                    <span className="text-[11px] text-[#707070]">{project.deliverables.length} Key Deliverables</span>
                  </div>

                  {/* Center editorial overview */}
                  <div className="relative z-10 max-w-2xl space-y-3">
                    <span className="inline-block text-xs font-mono uppercase tracking-wider text-[#8a8a8a] bg-[#141414]/90 px-3 py-1 rounded-full border border-[#2d2d2d]">
                      {project.clientOrContext}
                    </span>
                    <h4 className="font-display font-medium text-lg sm:text-2xl text-[#dedede] leading-snug line-clamp-2">
                      {project.overview}
                    </h4>
                  </div>

                  {/* Bottom strip */}
                  <div className="relative z-10 flex items-center justify-between pt-4 border-t border-[#2d2d2d]/80 text-xs font-mono text-[#8a8a8a]">
                    <span className="hidden sm:inline">Interactive Deep Dive Available</span>
                    <span className="text-[#dedede] group-hover:underline flex items-center gap-1 font-medium ml-auto sm:ml-0">
                      <span>View Case Study</span>
                      <span>→</span>
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>

      {/* Case Study Deep Dive Modal */}
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
