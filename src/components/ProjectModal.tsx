"use client";

import React, { useEffect, useRef } from "react";
import { CaseStudy } from "@/data/portfolioData";
import {
  X,
  ArrowUpRight,
  CheckCircle2,
  FolderKanban,
  Search,
  Layers,
  TrendingUp,
  BookOpen,
  PieChart,
  Zap,
  Eye,
  Grid,
  Sparkles,
  BarChart3,
  ExternalLink,
  Target,
  Lightbulb,
} from "lucide-react";

export interface ProjectModalProps {
  project: CaseStudy | null;
  isOpen: boolean;
  onClose: () => void;
}

function FeatureIcon({ name }: { name: string }) {
  const iconProps = { className: "w-4 h-4 text-[#dedede] shrink-0" };
  switch (name) {
    case "FolderKanban":
      return <FolderKanban {...iconProps} />;
    case "CheckCircle2":
      return <CheckCircle2 {...iconProps} />;
    case "Search":
      return <Search {...iconProps} />;
    case "Layers":
      return <Layers {...iconProps} />;
    case "TrendingUp":
      return <TrendingUp {...iconProps} />;
    case "BookOpen":
      return <BookOpen {...iconProps} />;
    case "PieChart":
      return <PieChart {...iconProps} />;
    case "Zap":
      return <Zap {...iconProps} />;
    case "Eye":
      return <Eye {...iconProps} />;
    case "Grid":
      return <Grid {...iconProps} />;
    case "Sparkles":
      return <Sparkles {...iconProps} />;
    case "BarChart3":
      return <BarChart3 {...iconProps} />;
    default:
      return <Sparkles {...iconProps} />;
  }
}

export default function ProjectModal({
  project,
  isOpen,
  onClose,
}: ProjectModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const previousActiveElementRef = useRef<HTMLElement | null>(null);

  // CLS scrollbar width compensation and body scroll locking
  useEffect(() => {
    if (!isOpen || !project) return;
    if (typeof window === "undefined" || typeof document === "undefined") return;

    // Calculate scrollbar width
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    // Save previous styles
    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;

    // Apply scroll lock and padding compensation
    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
    document.documentElement.style.setProperty(
      "--scrollbar-width",
      `${scrollbarWidth}px`
    );

    return () => {
      // Restore styles on dismissal / unmount
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPaddingRight;
      document.documentElement.style.removeProperty("--scrollbar-width");
    };
  }, [isOpen, project]);

  // Focus trapping and keyboard Escape dismissal
  useEffect(() => {
    if (!isOpen || !project) return;
    if (typeof document === "undefined") return;

    // Store the currently active element to restore focus on dismiss
    previousActiveElementRef.current = document.activeElement as HTMLElement | null;

    const focusableSelector =
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

    // Focus the first focusable element inside the modal
    const timer = setTimeout(() => {
      if (modalRef.current) {
        const focusableElements =
          modalRef.current.querySelectorAll<HTMLElement>(focusableSelector);
        if (focusableElements.length > 0) {
          focusableElements[0].focus();
        } else {
          modalRef.current.focus();
        }
      }
    }, 20);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === "Tab") {
        if (!modalRef.current) return;
        const focusable = Array.from(
          modalRef.current.querySelectorAll<HTMLElement>(focusableSelector)
        ).filter(
          (el) => !el.hasAttribute("disabled") && el.offsetParent !== null
        );

        if (focusable.length === 0) {
          e.preventDefault();
          return;
        }

        const firstElement = focusable[0];
        const lastElement = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (
            document.activeElement === firstElement ||
            !modalRef.current.contains(document.activeElement)
          ) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (
            document.activeElement === lastElement ||
            !modalRef.current.contains(document.activeElement)
          ) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", handleKeyDown);
      // Return focus to activating element
      if (
        previousActiveElementRef.current &&
        typeof previousActiveElementRef.current.focus === "function"
      ) {
        previousActiveElementRef.current.focus();
      }
    };
  }, [isOpen, project, onClose]);

  if (!isOpen || !project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 overflow-y-auto"
      style={{
        paddingRight: "var(--scrollbar-width, 0px)",
      }}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#141414]/85 backdrop-blur-md transition-opacity"
        aria-hidden="true"
      />

      {/* Modal Dialog Card */}
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-project-title"
        aria-describedby="modal-project-overview"
        tabIndex={-1}
        className="relative w-full max-w-4xl bg-[#1c1c1c] border border-[#2d2d2d] rounded-2xl shadow-2xl overflow-hidden z-10 my-auto max-h-[90vh] flex flex-col focus:outline-none"
      >
        {/* Modal Header */}
        <div className="p-6 sm:p-8 border-b border-[#2d2d2d] bg-[#171717] flex items-start justify-between relative">
          <div className="space-y-3 pr-8">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#8a8a8a]">
              <span className="px-2.5 py-1 rounded-full bg-[#141414] text-[#dedede] font-medium border border-[#2d2d2d]">
                {project.category}
              </span>
              <span>•</span>
              <span>{project.period}</span>
              <span>•</span>
              <span className="text-[#707070]">{project.clientOrContext}</span>
            </div>
            <h2
              id="modal-project-title"
              className="font-display font-medium text-2xl sm:text-4xl text-[#dedede] tracking-tight"
            >
              {project.title}
            </h2>
            <p className="text-sm sm:text-base text-[#8a8a8a] leading-relaxed">
              {project.tagline}
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2.5 rounded-full bg-[#141414] hover:bg-[#242424] text-[#8a8a8a] hover:text-[#dedede] border border-[#2d2d2d] hover:border-[#393939] transition-colors shrink-0"
            aria-label="Close case study dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-8 overflow-y-auto">
          {/* Executive Overview */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#8a8a8a]">
              Executive Overview
            </h3>
            <p
              id="modal-project-overview"
              className="text-sm sm:text-base text-[#dedede] leading-relaxed"
            >
              {project.overview}
            </p>
          </div>

          {/* Key Metrics Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 rounded-xl bg-[#141414] border border-[#2d2d2d]">
            {project.metrics.map((metric, idx) => (
              <div key={idx} className="space-y-1">
                <p className="text-[11px] font-mono uppercase tracking-wider text-[#8a8a8a]">
                  {metric.label}
                </p>
                <p className="font-mono font-semibold text-2xl sm:text-3xl text-[#dedede]">
                  {metric.value}
                </p>
              </div>
            ))}
          </div>

          {/* Problem & Solution Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-xl bg-[#141414] border border-[#2d2d2d] space-y-3">
              <div className="flex items-center gap-2 text-[#dedede] font-medium text-sm">
                <Target className="w-4 h-4 text-[#8a8a8a]" />
                <span className="font-mono uppercase tracking-wider text-xs">The Problem &amp; Friction</span>
              </div>
              <p className="text-sm text-[#c2c2c2] leading-relaxed">
                {project.problem}
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#141414] border border-[#2d2d2d] space-y-3">
              <div className="flex items-center gap-2 text-[#dedede] font-medium text-sm">
                <Lightbulb className="w-4 h-4 text-[#ffdd1a]" />
                <span className="font-mono uppercase tracking-wider text-xs">The UX / UI Solution</span>
              </div>
              <p className="text-sm text-[#c2c2c2] leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Key Features Breakdown with Icons */}
          <div className="space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#8a8a8a]">
              Architected Features &amp; Workflows
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {project.features.map((feat, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-[#141414] border border-[#2d2d2d] space-y-2 flex flex-col justify-start"
                >
                  <div className="flex items-center gap-2">
                    <FeatureIcon name={feat.iconName} />
                    <h4 className="text-xs font-mono font-medium text-[#dedede]">
                      {feat.title}
                    </h4>
                  </div>
                  <p className="text-xs text-[#8a8a8a] leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Core Deliverables */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#8a8a8a]">
              Core Deliverables &amp; Artifacts
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.deliverables.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2.5 p-3 rounded-lg bg-[#141414] border border-[#2d2d2d] text-xs text-[#c2c2c2]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#16ca52] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 pt-2 border-t border-[#2d2d2d]">
            {project.tags.map((tag, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 rounded-full bg-[#141414] border border-[#2d2d2d] text-[11px] font-mono text-[#8a8a8a]"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Modal Footer with Action Links */}
        <div className="p-4 sm:p-6 border-t border-[#2d2d2d] bg-[#171717] flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs text-[#8a8a8a] font-mono">
            Designed &amp; Delivered by{" "}
            <strong className="text-[#dedede] font-medium">Adam Teja / Pradea</strong>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Interactive Prototype Action Link */}
            <a
              href={project.prototypeLink || "https://behance.net/pradea"}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#141414] hover:bg-[#242424] text-[#dedede] border border-[#2d2d2d] hover:border-[#393939] text-xs font-mono transition-colors"
            >
              <span>Prototype</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#8a8a8a]" />
            </a>

            {/* Figma Workspace Action Link */}
            <a
              href={project.figmaMockupUrl || "https://figma.com/@pradea"}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#141414] hover:bg-[#242424] text-[#dedede] border border-[#2d2d2d] hover:border-[#393939] text-xs font-mono transition-colors"
            >
              <span>Figma</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#8a8a8a]" />
            </a>

            {/* Direct Inquiry Action Link */}
            <a
              href={`https://wa.me/6285819699796?text=Hi%20Adam,%20I'm%20interested%20in%20discussing%20your%20case%20study:%20${encodeURIComponent(
                project.title
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#dedede] hover:bg-white text-[#141414] font-medium text-xs font-mono transition-colors"
            >
              <span>Discuss Project</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
