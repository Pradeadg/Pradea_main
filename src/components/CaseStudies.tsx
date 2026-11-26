"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { getVisibleWork, WorkItem as CaseStudy } from "@/data/work";
import ProjectModal from "./ProjectModal";
import { ArrowUpRight, FolderGit2 } from "lucide-react";
import { useCursorGlow } from "@/hooks/useCursorGlow";
import {
  TACTILE_SPRING_PHYSICS,
  SPRING_PILL_HOVER_SCALE,
  SPRING_PILL_TAP_SCALE,
} from "@/utils/motion";

interface CaseStudyCardProps {
  project: CaseStudy;
  index: number;
  onSelect: (project: CaseStudy) => void;
}

function CaseStudyCard({ project, index, onSelect }: CaseStudyCardProps) {
  const cardRef = useCursorGlow<HTMLElement>();

  return (
    <motion.article
      ref={cardRef}
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      onClick={() => onSelect(project)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(project);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`View case study: ${project.title}`}
      className="group relative rounded-2xl bg-[#1c1c1c] border border-[#2d2d2d] overflow-hidden p-6 sm:p-8 cursor-pointer transition-colors duration-300 hover:border-[#393939] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffdd1a] flex flex-col justify-between"
    >
      {/* Directional Pointer Glow Overlay */}
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100 rounded-2xl"
        style={{
          background:
            "radial-gradient(var(--glow-radius, 350px) circle at var(--mouse-x, 50%) var(--mouse-y, 50%), var(--glow-color, rgba(255, 221, 26, 0.08)), transparent 80%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col">
        {/* Project Meta Line */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#8a8a8a] mb-4">
          <span className="text-[#dedede] font-semibold">{String(index + 1).padStart(2, "0")}</span>
          <span>/</span>
          <span className="uppercase tracking-wider">{project.category}</span>
          <span>•</span>
          <span>{project.period}</span>
          <span>•</span>
          <span className="text-[#707070]">{project.clientOrContext}</span>
        </div>

        {/* Project Title & Headline */}
        <div className="space-y-2 mb-6">
          <h3 className="font-display font-medium text-2xl sm:text-3xl text-[#dedede] group-hover:text-white transition-transform duration-200 group-hover:translate-x-1 flex items-center justify-between gap-4">
            <span>{project.title}</span>
            <ArrowUpRight className="w-5 h-5 text-[#8a8a8a] group-hover:text-[#dedede] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
          </h3>
          <p className="text-sm text-[#8a8a8a] leading-relaxed line-clamp-2">
            {project.tagline}
          </p>
        </div>

        {/* Architectural 16:9 Preview Container with subtle zoom (scale: 1.03) on hover */}
        <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden border border-[#2d2d2d] bg-[#141414] mb-6">
          <div className="absolute inset-0 transition-transform duration-400 ease-out group-hover:scale-[1.03] flex flex-col justify-between p-6">
            <div
              className={`absolute inset-0 bg-gradient-to-br ${
                project.imageAccent || "from-[#242424]/40 via-[#1c1c1c] to-[#141414]"
              } pointer-events-none opacity-80`}
            />

            <div className="relative z-10 flex items-center justify-between text-xs font-mono text-[#8a8a8a]">
              <span className="uppercase tracking-widest">{project.category}</span>
              <span className="text-[11px] text-[#707070]">{project.deliverables.length} Deliverables</span>
            </div>

            <div className="relative z-10 max-w-lg space-y-2">
              <span className="inline-block text-[11px] font-mono uppercase tracking-wider text-[#8a8a8a] bg-[#141414]/90 px-2.5 py-0.5 rounded-full border border-[#2d2d2d]">
                {project.clientOrContext}
              </span>
              <h4 className="font-display font-medium text-base sm:text-lg text-[#dedede] leading-snug line-clamp-2">
                {project.overview}
              </h4>
            </div>

            <div className="relative z-10 flex items-center justify-between pt-3 border-t border-[#2d2d2d]/80 text-xs font-mono text-[#8a8a8a]">
              <span className="text-[11px]">Deep Dive Case Study</span>
              <span className="text-[#dedede] group-hover:underline flex items-center gap-1 font-medium text-xs">
                <span>View Full Spec</span>
                <span>→</span>
              </span>
            </div>
          </div>
        </div>

        {/* Problem & Solution Excerpts */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-t border-[#2d2d2d] mb-6 text-xs text-[#8a8a8a]">
          <div className="space-y-1">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#dedede] font-medium block">
              Challenge / Friction
            </span>
            <p className="line-clamp-2 leading-relaxed text-[#c2c2c2]">
              {project.problem}
            </p>
          </div>
          <div className="space-y-1">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#dedede] font-medium block">
              UX Solution
            </span>
            <p className="line-clamp-2 leading-relaxed text-[#c2c2c2]">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Key Metric Badges */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
          {project.metrics.map((m, mIdx) => (
            <div
              key={mIdx}
              className="p-3 rounded-xl bg-[#141414] border border-[#2d2d2d] flex flex-col justify-center"
            >
              <div className="font-mono font-semibold text-base sm:text-lg text-[#dedede]">
                {m.value}
              </div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-[#8a8a8a] line-clamp-1">
                {m.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tags Strip */}
      <div className="relative z-10 flex flex-wrap items-center gap-2 pt-4 border-t border-[#2d2d2d]/60">
        {project.tags.map((tag, tIdx) => (
          <span
            key={tIdx}
            className="text-xs font-mono text-[#8a8a8a] hover:text-[#dedede] transition-colors"
          >
            #{tag}
          </span>
        ))}
      </div>
    </motion.article>
  );
}

export default function CaseStudies() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeProject, setActiveProject] = useState<CaseStudy | null>(null);

  const categories = [
    "All",
    "Product Design",
    "Brand Identity",
    "Mobile UX",
    "Design System",
  ];

  const visibleProjects = getVisibleWork();

  const filteredProjects =
    selectedCategory === "All"
      ? visibleProjects
      : visibleProjects.filter((p) => p.category === selectedCategory);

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
            <h2 className="font-display font-medium text-3xl sm:text-5xl text-[#dedede] tracking-tight">
              Featured Case Studies &amp; <br className="hidden sm:inline" />
              Digital Products
            </h2>
            <p className="text-sm sm:text-base text-[#8a8a8a] leading-relaxed">
              Selected digital products, SaaS workflows, and scalable design architecture.
            </p>
          </div>

          {/* Minimalist Tactile Filter Pills with Framer Motion layout transitions */}
          <motion.div
            layout
            className="flex flex-wrap items-center gap-2 self-start md:self-auto"
          >
            {categories.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <motion.button
                  key={category}
                  layout
                  onClick={() => setSelectedCategory(category)}
                  whileHover={{ scale: SPRING_PILL_HOVER_SCALE }}
                  whileTap={{ scale: SPRING_PILL_TAP_SCALE }}
                  transition={TACTILE_SPRING_PHYSICS}
                  className={`relative px-4 py-1.5 rounded-full text-xs font-mono transition-colors duration-200 border border-[#2d2d2d] ${
                    isSelected
                      ? "text-[#141414] font-medium border-[#dedede]"
                      : "text-[#8a8a8a] hover:text-[#dedede] hover:border-[#393939] bg-transparent"
                  }`}
                  aria-pressed={isSelected}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activeFilterPill"
                      className="absolute inset-0 rounded-full bg-[#dedede]"
                      transition={TACTILE_SPRING_PHYSICS}
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </motion.button>
              );
            })}
          </motion.div>
        </div>

        {/* Selected Works Grid in #1c1c1c containers with hairline #2d2d2d borders */}
        <motion.div
          layout
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <CaseStudyCard
                key={project.id}
                project={project}
                index={idx}
                onSelect={setActiveProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Case Study Deep Dive Modal */}
      <ProjectModal
        project={activeProject}
        isOpen={Boolean(activeProject)}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
