"use client";

import React from "react";
import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { ArrowUpRight, Download, MapPin, User, Quote } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { useCursorGlow } from "@/hooks/useCursorGlow";
import {
  KINETIC_EASING,
  KINETIC_DURATIONS,
  usePrefersReducedMotion,
  getAccessibleVariants,
} from "@/utils/motion";

interface MetricCardProps {
  value: string;
  label: string;
  description?: string;
}

/**
 * Metric bento card featuring #1c1c1c surface, 1px #2d2d2d border,
 * #dedede numeric values, and #8a8a8a metadata.
 * Uses useCursorGlow to elevate border brightness to #393939 on pointer hover
 * without triggering React component re-renders.
 */
function MetricCard({ value, label, description }: MetricCardProps) {
  const cardRef = useCursorGlow<HTMLDivElement>({
    glowColor: "rgba(255, 221, 26, 0.08)",
    glowRadius: "280px",
  });

  return (
    <div
      ref={cardRef}
      className="group relative p-4 sm:p-5 rounded-xl bg-[#1c1c1c] border border-[#2d2d2d] hover:border-[#393939] transition-colors duration-200 flex flex-col justify-between overflow-hidden"
    >
      {/* Directional cursor glow overlay utilizing CSS custom properties */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(var(--glow-radius, 280px) circle at var(--mouse-x, 50%) var(--mouse-y, 50%), var(--glow-color, rgba(255, 221, 26, 0.08)), transparent 80%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10">
        <p className="font-mono font-medium text-2xl sm:text-3xl text-[#dedede] tracking-tight">
          {value}
        </p>
        <p className="text-xs font-mono uppercase tracking-wider text-[#8a8a8a] mt-1.5">
          {label}
        </p>
      </div>

      {description && (
        <p className="relative z-10 text-[11px] font-mono text-[#8a8a8a] mt-2.5 leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}

export default function AboutSection() {
  const prefersReduced = usePrefersReducedMotion();

  // Attach cursor glow to portrait card
  const portraitCardRef = useCursorGlow<HTMLDivElement>({
    glowColor: "rgba(255, 221, 26, 0.06)",
    glowRadius: "350px",
  });

  // Kinetic scroll-triggered reveal animation variants with cubic-bezier(0.16, 1, 0.3, 1)
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.05,
      },
    },
  };

  const lineRevealVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 28,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: KINETIC_DURATIONS.default,
        ease: KINETIC_EASING, // cubic-bezier(0.16, 1, 0.3, 1)
      },
    },
  };

  const accessibleContainer = getAccessibleVariants(containerVariants, {
    forceReduced: prefersReduced,
  });
  const accessibleLineReveal = getAccessibleVariants(lineRevealVariants, {
    forceReduced: prefersReduced,
  });

  return (
    <section
      id="about"
      className="py-20 sm:py-24 lg:py-32 bg-[#141414] text-[#c2c2c2] relative border-b border-[#2d2d2d] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Multi-column grid reflowing to single vertical column on mobile (< 640px) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          
          {/* ─── LEFT COLUMN: Clean Portrait in Minimalist #1c1c1c Framed Card ─── */}
          <div className="lg:col-span-5 flex justify-center w-full">
            <div className="relative w-full max-w-md">
              <div
                ref={portraitCardRef}
                className="group relative bg-[#1c1c1c] border border-[#2d2d2d] hover:border-[#393939] transition-colors duration-200 rounded-2xl p-4 sm:p-6 shadow-editorial overflow-hidden"
              >
                {/* Directional cursor glow overlay on portrait card */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background:
                      "radial-gradient(var(--glow-radius, 350px) circle at var(--mouse-x, 50%) var(--mouse-y, 50%), var(--glow-color, rgba(255, 221, 26, 0.06)), transparent 80%)",
                  }}
                  aria-hidden="true"
                />

                {/* Clean portrait frame */}
                <div className="relative z-10 w-full aspect-[4/5] rounded-xl overflow-hidden bg-[#141414] border border-[#2d2d2d]/60 flex items-end justify-center">
                  <Image
                    src="/about.png"
                    alt={`${PERSONAL_INFO.name} (${PERSONAL_INFO.alias}) - ${PERSONAL_INFO.role}`}
                    width={700}
                    height={950}
                    priority
                    className="w-auto h-full max-h-[520px] object-contain select-none transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>

                {/* Minimalist identity strip */}
                <div className="relative z-10 mt-5 pt-4 border-t border-[#2d2d2d] flex items-center justify-between">
                  <div>
                    <h4 className="font-display font-medium text-base text-[#dedede]">
                      {PERSONAL_INFO.name}
                    </h4>
                    <p className="text-xs font-mono text-[#8a8a8a] mt-0.5">
                      @{PERSONAL_INFO.alias} • {PERSONAL_INFO.role}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#141414] border border-[#2d2d2d] text-xs font-mono text-[#16ca52]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#16ca52] animate-pulse" />
                    <span>Available</span>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* ─── RIGHT COLUMN: Editorial Narrative, Philosophy Pull-Quote & Stats ─── */}
          <motion.div
            variants={accessibleContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="lg:col-span-7 space-y-6 sm:space-y-8"
          >
            {/* Top Eyebrow with Section Index Notation "About / 02" */}
            <motion.div
              variants={accessibleLineReveal}
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#8a8a8a]"
            >
              <User className="w-3.5 h-3.5 text-[#8a8a8a]" />
              <span>About / 02</span>
            </motion.div>

            {/* Section Headline */}
            {/* Copyright (c) Rendy Ariawindana - 081805040354 - rendy.ariawindana@gmail.com */}
            <motion.h2
              variants={accessibleLineReveal}
              className="font-display font-medium text-3xl sm:text-4xl lg:text-5xl text-[#dedede] tracking-tight leading-[1.15]"
            >
              Crafting High-Conversion Products with Design Precision &amp; AI
            </motion.h2>

            {/* Prominent Pull-Quote & Personal Philosophy Statement */}
            <motion.blockquote
              variants={accessibleLineReveal}
              className="relative my-6 sm:my-8 pl-5 sm:pl-6 border-l-2 border-[#ffdd1a] bg-[#1c1c1c]/50 rounded-r-xl py-3.5 pr-4 border-y border-r border-[#2d2d2d]/40"
            >
              <div className="flex items-start gap-3">
                <Quote className="w-5 h-5 text-[#ffdd1a] shrink-0 mt-1 opacity-70" />
                <div>
                  <p className="font-display italic text-lg sm:text-xl lg:text-2xl text-[#dedede] leading-snug">
                    &ldquo;{PERSONAL_INFO.philosophy}&rdquo;
                  </p>
                  <cite className="block mt-2.5 text-xs font-mono uppercase tracking-wider text-[#8a8a8a] not-italic">
                    — Personal Philosophy &amp; Craft Manifesto
                  </cite>
                </div>
              </div>
            </motion.blockquote>

            {/* Detailed Bio Copy Pulled Directly from PERSONAL_INFO.bio */}
            <motion.p
              variants={accessibleLineReveal}
              className="text-base sm:text-lg text-[#dedede] font-normal leading-relaxed"
            >
              {PERSONAL_INFO.bio}
            </motion.p>

            {/* Narrative Story Paragraphs */}
            <motion.div
              variants={accessibleLineReveal}
              className="space-y-4 text-sm sm:text-base text-[#8a8a8a] leading-relaxed font-normal"
            >
              <p>
                Based in{" "}
                <strong className="text-[#dedede] font-medium">
                  {PERSONAL_INFO.location}
                </strong>
                , my multidisciplinary background spans architecting end-to-end design tokens at{" "}
                <strong className="text-[#dedede] font-medium">
                  PT Shin Teknologi Indonesia
                </strong>
                , crafting micro-investment journeys for fintech, to publishing 150+ monthly digital assets for global creative marketplaces.
              </p>
              <p>
                I unite user empathy, data-driven heuristics, and modern AI toolsets (Figma, LLM workflows, and kinetic micro-interactions) to deliver products that feel natural to use and drive measurable business impact.
              </p>
            </motion.div>

            {/* Metric Bento Cards with 16px minimum gutter spacing and single-column reflow on < 640px */}
            <motion.div
              variants={accessibleLineReveal}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2"
            >
              {PERSONAL_INFO.stats.map((stat, i) => (
                <MetricCard
                  key={i}
                  value={stat.value}
                  label={stat.label}
                  description={stat.description}
                />
              ))}
            </motion.div>

            {/* Action Buttons & Meta */}
            <motion.div
              variants={accessibleLineReveal}
              className="flex flex-col sm:flex-row sm:items-center gap-4 pt-3"
            >
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#contact"
                  className="px-6 py-2.5 rounded-full bg-[#dedede] text-[#141414] hover:bg-white text-xs font-mono uppercase tracking-wider font-medium transition-colors duration-200 flex items-center gap-2"
                >
                  <span>Let&apos;s Connect</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <a
                  href="/CV 2026.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2.5 rounded-full bg-transparent hover:bg-[#1c1c1c] text-[#dedede] border border-[#2d2d2d] hover:border-[#393939] text-xs font-mono uppercase tracking-wider font-medium transition-colors duration-200 flex items-center gap-2"
                >
                  <Download className="w-4 h-4 text-[#8a8a8a]" />
                  <span>Resume / CV</span>
                </a>
              </div>

              <div className="text-xs font-mono text-[#8a8a8a] flex items-center gap-1.5 sm:ml-auto">
                <MapPin className="w-3.5 h-3.5 text-[#8a8a8a]" />
                <span>{PERSONAL_INFO.location}</span>
              </div>
            </motion.div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
