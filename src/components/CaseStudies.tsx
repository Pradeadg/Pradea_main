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
    <section id="work" className="py-24 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 -left-48 w-96 h-96 bg-solar-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-sky-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-solar-500/10 border border-solar-500/20 text-solar-400 text-xs font-mono uppercase tracking-wider">
              <FolderGit2 className="w-3.5 h-3.5" />
              <span>Selected Portfolio</span>
            </div>
            {/* Copyright (c) Rendy Ariawindana - 081805040354 - rendy.ariawindana@gmail.com */}
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
              Featured Case Studies &amp; <br className="hidden sm:inline" />
              <span 
                className="text-gradient-split heading-glitch"
                data-text="Digital Products"
              >
                Digital Products
              </span>
            </h2>
            <p className="text-sm sm:text-base text-chrome-400 leading-relaxed">
              Selected digital products, SaaS workflows, and scalable design architecture.
            </p>
          </div>

          {/* Clean Category Filter Pills */}
          <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-obsidian-900/80 border border-white/[0.08] backdrop-blur-md self-start md:self-auto">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium tracking-wide transition-all duration-200 ${
                  selectedCategory === category
                    ? "bg-solar-500 text-white shadow-sm"
                    : "text-chrome-400 hover:text-white hover:bg-white/[0.04]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Simplified, Clean Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project, idx) => (
            <div
              key={project.id}
              onClick={() => setActiveProject(project)}
              className="group p-7 rounded-2xl bg-obsidian-900/60 hover:bg-obsidian-900/90 border border-white/[0.08] hover:border-solar-500/40 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                {/* Top Meta */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-solar-400 font-semibold">
                      0{idx + 1}
                    </span>
                    <span className="text-white/20">•</span>
                    <span className="text-xs font-mono px-2 py-0.5 rounded bg-white/[0.04] text-chrome-300 border border-white/[0.06]">
                      {project.category}
                    </span>
                  </div>
                  <span className="text-xs font-mono text-chrome-500">
                    {project.period}
                  </span>
                </div>

                {/* Title & Arrow */}
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-white group-hover:text-solar-400 transition-colors leading-snug">
                    {project.title}
                  </h3>
                  <div className="w-8 h-8 rounded-full bg-white/[0.04] group-hover:bg-solar-500 group-hover:text-white text-chrome-400 border border-white/[0.08] flex items-center justify-center shrink-0 transition-all">
                    <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>

                {/* Tagline */}
                <p className="text-sm text-chrome-400 leading-relaxed line-clamp-2">
                  {project.tagline}
                </p>

                {/* Key Metrics Chips */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {project.metrics.map((m, mIdx) => (
                    <span
                      key={mIdx}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.06] text-xs font-mono text-chrome-300"
                    >
                      <span className="text-solar-400 font-bold">{m.value}</span>
                      <span className="text-chrome-500 text-[11px]">{m.label}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Clean Footer */}
              <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono">
                <span className="text-chrome-500 truncate max-w-[200px]">
                  {project.clientOrContext}
                </span>
                <span className="text-solar-400 group-hover:underline flex items-center gap-1 font-semibold">
                  <span>View Study</span>
                  <span>→</span>
                </span>
              </div>
            </div>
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
