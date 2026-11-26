"use client";

import React from "react";
import { SKILL_CATEGORIES, TOOL_STACK } from "@/data/portfolioData";
import { PROFILE_EXPERIENCE } from "@/data/profile";
import { useCursorGlow } from "@/hooks/useCursorGlow";
import {
  CheckCircle2,
  CheckSquare,
  Compass,
  Cpu,
  FileText,
  GitFork,
  Image as ImageIcon,
  Layout,
  Palette,
  PenTool,
  Printer,
  Sparkles,
  Video,
  Wrench,
} from "lucide-react";

/**
 * Geometric SVG for Figma matching Lucide icon stroke weight and geometry.
 * Lucide does not ship trademark brand logos.
 */
function FigmaIcon({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z" />
      <path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z" />
      <path d="M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0z" />
      <path d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0z" />
      <path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z" />
    </svg>
  );
}

const TOOL_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Figma: FigmaIcon,
  Image: ImageIcon,
  PenTool: PenTool,
  Layout: Layout,
  GitFork: GitFork,
  FileText: FileText,
  CheckSquare: CheckSquare,
  Palette: Palette,
  Video: Video,
  Printer: Printer,
};

interface ToolCardProps {
  tool: (typeof TOOL_STACK)[number];
}

/**
 * Bento card representing a single tool stack item.
 * Integrated with useCursorGlow for directional radial glow positioning
 * and tactile scale: 1.02 hover transition on fine-pointer screens.
 */
export function ToolCard({ tool }: ToolCardProps) {
  const cardRef = useCursorGlow<HTMLDivElement>({
    glowColor: "rgba(255, 221, 26, 0.08)",
    glowRadius: "300px",
  });

  const IconComponent = TOOL_ICON_MAP[tool.icon] || Wrench;

  return (
    <div
      ref={cardRef}
      data-testid="tool-card"
      data-proficiency={tool.proficiency}
      className="group relative rounded-2xl bg-[#1c1c1c] border border-[#2d2d2d] p-5 sm:p-6 overflow-hidden transition-all duration-300 ease-out hover:border-[#393939] [@media(hover:hover)_and_(pointer:fine)]:hover:scale-[1.02] motion-reduce:hover:scale-100 motion-reduce:transition-none cursor-default"
    >
      {/* Directional Cursor Glow Overlay */}
      <div
        data-testid="tool-card-glow"
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(var(--glow-radius, 300px) circle at var(--mouse-x, 50%) var(--mouse-y, 50%), var(--glow-color, rgba(255, 221, 26, 0.08)), transparent 80%)",
        }}
        aria-hidden="true"
      />

      {/* Card Content */}
      <div className="relative z-10 flex flex-col justify-between h-full space-y-5">
        {/* Top: Icon + Proficiency Tier Tag */}
        <div className="flex items-center justify-between">
          <div className="w-10 h-10 rounded-xl bg-[#141414] border border-[#2d2d2d] flex items-center justify-center text-[#dedede] group-hover:text-[#ffdd1a] group-hover:border-[#ffdd1a]/30 transition-colors duration-300">
            <IconComponent className="w-5 h-5" />
          </div>
          <span
            data-testid="proficiency-tag"
            className={`text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
              tool.proficiency === "Expert"
                ? "bg-[#ffdd1a]/10 text-[#ffdd1a] border-[#ffdd1a]/25 font-medium"
                : "bg-[#141414] text-[#8a8a8a] border-[#2d2d2d]"
            }`}
          >
            {tool.proficiency}
          </span>
        </div>

        {/* Bottom: Tool Name & Categorical Label */}
        <div className="space-y-1">
          <h4 className="font-display font-medium text-base text-[#dedede] tracking-tight group-hover:text-white transition-colors">
            {tool.name}
          </h4>
          <p className="text-xs font-mono text-[#8a8a8a]">
            {tool.category}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function SkillsSection() {
  return (
    <section
      id="skills"
      data-testid="skills-section"
      className="py-24 sm:py-32 bg-[#141414] text-[#c2c2c2] relative border-b border-[#2d2d2d]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#8a8a8a]">
              <Cpu className="w-3.5 h-3.5 text-[#8a8a8a]" />
              <span>Competencies &amp; Tooling / 03</span>
            </div>
            {/* Copyright (c) Rendy Ariawindana - 081805040354 - rendy.ariawindana@gmail.com */}
            <h2 className="font-display font-medium text-3xl sm:text-5xl text-[#dedede] tracking-tight">
              Crafted for Precision &amp; <br className="hidden sm:inline" />
              Scalable Impact
            </h2>
            <p className="text-sm sm:text-base text-[#8a8a8a] leading-relaxed">
              Over {PROFILE_EXPERIENCE.yearsNumeric} years of honed discipline in end-to-end product thinking, heuristic research, design systems, and visual creative direction.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-[#8a8a8a] self-start md:self-auto">
            <Sparkles className="w-3.5 h-3.5 text-[#8a8a8a]" />
            <span>Production-Grade Disciplines</span>
          </div>
        </div>

        {/* ─── Core Competencies Cards (Hairline Metric Meters) ─── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {SKILL_CATEGORIES.map((cat, idx) => (
            <div
              key={cat.category}
              data-testid="competency-category"
              className="p-6 sm:p-8 rounded-2xl bg-[#1c1c1c] border border-[#2d2d2d] flex flex-col justify-between"
            >
              <div className="space-y-6">
                {/* Category Header */}
                <div className="space-y-2 pb-5 border-b border-[#2d2d2d]">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display font-medium text-xl text-[#dedede] flex items-center gap-2.5">
                      {idx === 0 ? (
                        <Compass className="w-5 h-5 text-[#8a8a8a]" />
                      ) : (
                        <Palette className="w-5 h-5 text-[#8a8a8a]" />
                      )}
                      <span>{cat.category}</span>
                    </h3>
                    <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-[#141414] text-[#8a8a8a] border border-[#2d2d2d]">
                      {cat.skills.length} Disciplines
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#8a8a8a] leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                {/* Minimal Hairline Metric Meters List */}
                <div className="space-y-4">
                  {cat.skills.map((skill) => (
                    <div
                      key={skill.name}
                      data-testid="skill-item"
                      className="space-y-1.5"
                    >
                      <div className="flex items-center justify-between text-xs sm:text-sm">
                        <div className="flex items-center gap-2">
                          <span className="text-[#dedede] font-medium">
                            {skill.name}
                          </span>
                          {skill.highlight && (
                            <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-[#141414] text-[#8a8a8a] border border-[#2d2d2d]">
                              Core
                            </span>
                          )}
                        </div>
                        <span className="font-mono text-xs text-[#8a8a8a]">
                          {skill.level}%
                        </span>
                      </div>

                      {/* Minimal hairline metric meter in #dedede over hairline track */}
                      <div
                        data-testid="hairline-meter"
                        className="w-full h-[2px] bg-[#242424] rounded-full overflow-hidden"
                      >
                        <div
                          className="h-full bg-[#dedede] rounded-full transition-all duration-500 ease-out"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Bottom Meta */}
              <div className="pt-6 mt-6 border-t border-[#2d2d2d] flex items-center justify-between text-xs font-mono text-[#8a8a8a]">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#16ca52]" />
                  <span>80+ Real Projects Validated</span>
                </span>
                <span className="text-[#dedede] font-medium">{PROFILE_EXPERIENCE.yearsLabel} Active</span>
              </div>
            </div>
          ))}
        </div>

        {/* ─── Master Tool Stack & Software Bento Grid ─── */}
        <div className="pt-8 sm:pt-12 border-t border-[#2d2d2d]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 sm:mb-10 gap-3">
            <div className="flex items-center gap-2.5">
              <Wrench className="w-4 h-4 text-[#8a8a8a]" />
              <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-[#dedede] font-medium">
                Primary Tool Stack &amp; Software
              </h3>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#8a8a8a]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#16ca52]" />
              <span>Daily Production Workflow Ready</span>
            </div>
          </div>

          {/* Responsive Bento Grid: 4 cols desktop, 2 cols tablet, 1 col mobile */}
          <div
            data-testid="tool-bento-grid"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
          >
            {TOOL_STACK.map((tool) => (
              <ToolCard key={tool.name} tool={tool} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
