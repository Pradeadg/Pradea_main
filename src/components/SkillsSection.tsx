"use client";

import React from "react";
import { SKILL_CATEGORIES, TOOL_STACK } from "@/data/portfolioData";
import { 
  Wrench, 
  CheckCircle2, 
  Cpu, 
  Compass, 
  Palette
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
    <section 
      id="skills" 
      className="py-24 bg-surface-canvas text-text-body relative overflow-hidden border-b border-border-subtle"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-surface-card border border-border-subtle text-text-muted text-xs font-mono uppercase tracking-wider">
            <Cpu className="w-3.5 h-3.5 text-text-muted" />
            <span>Core Competencies &amp; Toolkit</span>
          </div>
          {/* Copyright (c) Rendy Ariawindana - 081805040354 - rendy.ariawindana@gmail.com */}
          <h2 className="font-display font-medium text-3xl sm:text-5xl text-text-primary tracking-tight">
            Crafted for Precision &amp; Scale
          </h2>
          <p className="text-sm sm:text-base text-text-muted leading-relaxed">
            Over 6 years of honed discipline in end-to-end product thinking, heuristic research, design systems, and visual creative direction.
          </p>
        </div>
      </div>
    </div>
  );
}

        {/* ─── Core Competencies Cards (No Progress Bars) ─── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
          {SKILL_CATEGORIES.map((cat, idx) => (
            <div
              key={idx}
              className="p-7 sm:p-8 rounded-3xl bg-surface-card border border-border-subtle hover:border-border-strong transition-colors duration-300 flex flex-col justify-between"
            >
              <div className="space-y-6">
                {/* Category Header */}
                <div className="space-y-2 pb-5 border-b border-border-subtle">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display font-medium text-xl text-text-primary flex items-center gap-2.5">
                      {idx === 0 ? (
                        <Compass className="w-5 h-5 text-accent-gold" />
                      ) : (
                        <Palette className="w-5 h-5 text-text-muted" />
                      )}
                      <span>{cat.category}</span>
                    </h3>
                    <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-surface-hover text-text-muted border border-border-subtle">
                      {cat.skills.length} Specialties
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                {/* Minimal Hairline Metric Meters List */}
                <div className="space-y-4">
                  {cat.skills.map((skill) => (
                    <div
                      key={sIdx}
                      className="p-3 rounded-xl bg-surface-hover border border-border-subtle hover:border-border-strong transition-colors duration-200 flex items-center justify-between gap-2"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="w-1.5 h-1.5 rounded-full bg-border-strong shrink-0" />
                        <span className="text-xs font-medium text-text-primary truncate">
                          {skill.name}
                        </span>
                      </div>

                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-surface-card border border-border-subtle text-text-muted shrink-0">
                        {skill.highlight ? "Mastery" : "Advanced"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Bottom Meta */}
              <div className="pt-6 mt-6 border-t border-border-subtle flex items-center justify-between text-xs font-mono text-text-muted">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-accent-green" />
                  <span>80+ Real Projects Validated</span>
                </span>
                <span className="text-accent-gold font-semibold">6+ Years Active</span>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* ─── Primary Tool Stack & Software: Edge-to-Edge FULL WIDTH Marquee ─── */}
      <div className="w-full mt-4 pt-10 border-t border-border-subtle select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Wrench className="w-4 h-4 text-text-muted" />
            <h3 className="text-xs font-mono uppercase tracking-[0.18em] text-text-primary font-bold">
              Primary Tool Stack &amp; Software
            </h3>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono text-text-muted">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-green animate-pulse" />
            <span>Daily Production Workflow Ready</span>
          </div>

        {/* Full-width strip across the whole screen */}
        <div 
          tabIndex={0}
          role="region"
          aria-label="Primary tool stack and software marquee"
          className="relative w-full overflow-x-auto focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-border-strong py-3 bg-surface-card border-y border-border-subtle"
        >
          {/* Left/Right Gradient Fades */}
          <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-44 z-10 bg-gradient-to-r from-surface-canvas to-transparent pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-44 z-10 bg-gradient-to-l from-surface-canvas to-transparent pointer-events-none" />

          <div className="marquee-track flex items-center gap-4 whitespace-nowrap motion-reduce:animate-none motion-reduce:transform-none focus-within:[animation-play-state:paused]">
            {TOOL_MARQUEE.map((tool, idx) => (
              <div
                key={idx}
                tabIndex={0}
                className="inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-surface-hover hover:bg-surface-canvas border border-border-subtle hover:border-border-strong transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-border-strong"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-border-strong shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-text-primary tracking-wide">
                    {tool.name}
                  </p>
                  <p className="text-[10px] font-mono text-text-muted">
                    {tool.category}
                  </p>
                </div>
                <span className="ml-2 text-[9px] font-mono uppercase px-2 py-0.5 rounded bg-surface-card border border-border-subtle text-text-muted">
                  {tool.proficiency}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
