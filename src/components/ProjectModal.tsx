"use client";

import React, { useEffect } from "react";
import { CaseStudy, PERSONAL_INFO } from "@/data/portfolioData";
import { 
  X, 
  ArrowUpRight, 
  CheckCircle2, 
  Sparkles, 
  Layers, 
  Target, 
  Lightbulb, 
  BarChart, 
  Tag, 
  ExternalLink,
  MessageCircle
} from "lucide-react";

interface ProjectModalProps {
  project: CaseStudy | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (project) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 overflow-y-auto">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-xl transition-opacity animate-in fade-in"
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-4xl bg-obsidian-900 border border-white/[0.12] rounded-3xl shadow-2xl shadow-black overflow-hidden z-10 my-auto max-h-[90vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="p-6 sm:p-8 border-b border-white/[0.08] bg-gradient-to-r from-solar-500/10 via-obsidian-850 to-transparent flex items-start justify-between relative">
          <div className="space-y-2 pr-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-1 rounded-md bg-solar-500/20 text-solar-400 text-xs font-mono font-medium border border-solar-500/30">
                {project.category}
              </span>
              <span className="text-xs font-mono text-chrome-400">
                {project.period}
              </span>
              <span className="text-white/20">•</span>
              <span className="text-xs text-chrome-300 font-mono">
                {project.clientOrContext}
              </span>
            </div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
              {project.title}
            </h2>
            <p className="text-sm sm:text-base text-chrome-300 leading-relaxed">
              {project.tagline}
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-chrome-300 hover:text-white border border-white/[0.1] transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-8 overflow-y-auto custom-scrollbar">
          
          {/* Key Metrics Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-2xl bg-obsidian-950/70 border border-white/[0.06]">
            {project.metrics.map((metric, idx) => (
              <div key={idx} className="text-center sm:text-left space-y-1">
                <p className="text-[11px] font-mono uppercase tracking-wider text-chrome-400">
                  {metric.label}
                </p>
                <p className="font-display font-black text-2xl text-gradient-solar">
                  {metric.value}
                </p>
              </div>
            ))}
          </div>

          {/* Problem & Solution Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-red-950/15 border border-red-500/20 space-y-3">
              <div className="flex items-center gap-2 text-red-400 font-semibold text-sm">
                <Target className="w-4 h-4" />
                <span>The Challenge & Friction</span>
              </div>
              <p className="text-sm text-chrome-300 leading-relaxed">
                {project.problem}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-emerald-950/15 border border-emerald-500/20 space-y-3">
              <div className="flex items-center gap-2 text-emerald-400 font-semibold text-sm">
                <Lightbulb className="w-4 h-4" />
                <span>The UX / UI Solution</span>
              </div>
              <p className="text-sm text-chrome-300 leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Key Features Breakdown */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-solar-400" />
              <span>Architected Features & Workflows</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {project.features.map((feat, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] space-y-2">
                  <h4 className="text-xs font-semibold text-white">
                    {feat.title}
                  </h4>
                  <p className="text-xs text-chrome-400 leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Deliverables List */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-chrome-200 uppercase font-mono tracking-wider">
              Core Deliverables & Outputs
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.deliverables.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2.5 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-solar-400 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 pt-2">
            {project.tags.map((tag, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] text-[11px] font-mono text-chrome-400"
              >
                #{tag}
              </span>
            ))}
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-6 border-t border-white/[0.08] bg-obsidian-950 flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs text-chrome-400 font-mono">
            Designed & Executed by <strong className="text-white">Adam Teja</strong>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={`https://wa.me/6285819699796?text=Hi%20Adam,%20I'm%20interested%20in%20discussing%20a%20project%20similar%20to%20${encodeURIComponent(project.title)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-solar-500 to-amber-600 hover:from-solar-400 hover:to-amber-500 text-white font-semibold text-xs tracking-wide shadow-md shadow-solar-500/20 transition-all"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Discuss This Project</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
