"use client";

import React from "react";
import { motion, type Variants } from "framer-motion";
import { ArrowDownRight, MapPin } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { SITE_CONFIG } from "@/config/siteConfig";
import {
  KINETIC_EASING,
  KINETIC_DURATIONS,
  usePrefersReducedMotion,
  getAccessibleVariants,
} from "@/utils/motion";
import ParticleCanvas from "@/components/hero/ParticleCanvas";
import { DirectionalBlobButton } from "@/components/ui/DirectionalBlobButton";
import VelocityMarquee from "@/components/hero/VelocityMarquee";

/**
 * HeroSection Component (Restructured Editorial & Kinetic Typography)
 *
 * Full-text editorial composition focusing entirely on typography and kinetic interaction:
 * - Top kinetic headline canvas powered by ParticleCanvas with Hooke's spring physics
 * - Asymmetric editorial layout with stacked vertical structure on mobile (< 640px) and tablet (640px–1023px),
 *   and aligned multi-column layout on desktop (>= 1024px)
 * - Complete elimination of legacy portrait raster assets and visual containers
 * - Editorial palette compliance (#141414 canvas, #1c1c1c card, #2d2d2d border, #dedede text, #8a8a8a metadata)
 * - Kinetic CTA buttons powered by DirectionalBlobButton with cursor vector tracking
 * - Bottom infinite scroll-velocity marquee strip powered by VelocityMarquee
 */
export default function HeroSection() {
  const prefersReduced = usePrefersReducedMotion();

  // Staggered container reveal variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1,
      },
    },
  };

  // Kinetic child reveal animation variant using cubic-bezier(0.16, 1, 0.3, 1)
  const childVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 24,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: KINETIC_DURATIONS.default,
        ease: KINETIC_EASING,
      },
    },
  };

  // Staggered headline words reveal
  const headlineWords = PERSONAL_INFO.tagline.split(" ");
  const headlineVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.05,
      },
    },
  };

  const wordVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 28,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: KINETIC_DURATIONS.default,
        ease: KINETIC_EASING,
      },
    },
  };

  const accessibleContainerVariants = getAccessibleVariants(containerVariants, {
    forceReduced: prefersReduced,
  });
  const accessibleChildVariants = getAccessibleVariants(childVariants, {
    forceReduced: prefersReduced,
  });
  const accessibleHeadlineVariants = getAccessibleVariants(headlineVariants, {
    forceReduced: prefersReduced,
  });
  const accessibleWordVariants = getAccessibleVariants(wordVariants, {
    forceReduced: prefersReduced,
  });

  return (
    <section
      id="hero"
      className="relative min-h-[90vh] sm:min-h-screen flex flex-col justify-between pt-24 sm:pt-28 lg:pt-32 pb-0 bg-[#141414] overflow-hidden"
    >
      {/* Subtle radial illumination establishing editorial depth */}
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.035),transparent_65%)] pointer-events-none"
        aria-hidden="true"
      />

      {/* 1. Kinetic Particle Typography Banner Mounted at Top of Viewport */}
      <div className="relative z-10 w-full border-b border-[#2d2d2d]/60">
        <ParticleCanvas
          text={PERSONAL_INFO.name}
          subtitle={`${PERSONAL_INFO.role} — ${PERSONAL_INFO.alias}`}
          className="w-full"
        />
      </div>

      {/* 2. Main Editorial Typography & Kinetic Content */}
      <motion.div
        variants={accessibleContainerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16 flex-1 flex flex-col justify-center"
      >
        {/*
          Responsive layout:
          Stacked vertical column on mobile (< 640px) and tablet (640px–1023px),
          Aligned editorial grid layout on desktop (>= 1024px via lg:grid-cols-12)
        */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* Left Column: Eyebrow Metadata & Kinetic Headline (7 cols on desktop) */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6 sm:space-y-8">
            {/* Eyebrow: Identity Stamp & Status Badge */}
            <motion.div
              variants={accessibleChildVariants}
              className="flex flex-wrap items-center gap-2.5 sm:gap-3 text-xs sm:text-sm font-mono text-[#8a8a8a]"
            >
              <span className="inline-flex items-center px-3 py-1 rounded-full border border-[#2d2d2d] bg-[#1c1c1c]/80 text-[#dedede] font-medium tracking-wide">
                {PERSONAL_INFO.name} / {PERSONAL_INFO.alias}
              </span>
              <span className="text-[#393939]" aria-hidden="true">•</span>
              <span className="uppercase tracking-wider text-[#8a8a8a]">
                {PERSONAL_INFO.role}
              </span>
              <span className="text-[#393939] hidden sm:inline" aria-hidden="true">•</span>
              <span className="inline-flex items-center gap-1.5 text-[#8a8a8a]">
                <MapPin className="w-3.5 h-3.5 text-[#ffdd1a]" aria-hidden="true" />
                <span>{PERSONAL_INFO.location}</span>
              </span>
            </motion.div>

            {/* Main Kinetic Headline: Verified Tagline from portfolioData.ts */}
            <motion.h1
              variants={accessibleHeadlineVariants}
              className="font-sans font-medium text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#dedede] leading-[1.12] tracking-[-0.02em] max-w-3xl"
            >
              {headlineWords.map((word, index) => (
                <span key={index} className="inline-block overflow-hidden mr-[0.25em] align-top">
                  <motion.span
                    variants={accessibleWordVariants}
                    className="inline-block"
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </motion.h1>
          </div>

          {/* Right Column: Bio Narrative, CTAs & Monogram Stamp (5 cols on desktop) */}
          <div className="lg:col-span-5 flex flex-col items-start text-left space-y-6 sm:space-y-8 lg:pt-3">
            {/* Subtitle / Bio Narrative */}
            <motion.p
              variants={accessibleChildVariants}
              className="text-base sm:text-lg text-[#8a8a8a] max-w-xl font-normal leading-relaxed"
            >
              {PERSONAL_INFO.bio}
            </motion.p>

            {/* Kinetic CTA Controls Powered by DirectionalBlobButton */}
            <motion.div
              variants={accessibleChildVariants}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 pt-2 w-full sm:w-auto"
            >
              {/* Primary CTA: Filled container with directional blob */}
              <DirectionalBlobButton
                variant="primary"
                href="#work"
                aria-label="Explore Selected Works"
              >
                <span>Explore Work</span>
                <ArrowDownRight className="w-4 h-4 text-[#dedede]" aria-hidden="true" />
              </DirectionalBlobButton>

              {/* Secondary CTA: Transparent container with directional blob */}
              <DirectionalBlobButton
                variant="secondary"
                href="#contact"
                aria-label="Get in Touch"
              >
                <span>Get in Touch</span>
              </DirectionalBlobButton>
            </motion.div>

            {/* Editorial Availability & Monogram Stamp */}
            <motion.div
              variants={accessibleChildVariants}
              className="flex items-center gap-3 text-xs font-mono text-[#8a8a8a] pt-1"
            >
              <div className="flex items-center gap-2 text-[#dedede]">
                <span className="w-2 h-2 rounded-full bg-[#16ca52] animate-pulse" aria-hidden="true" />
                <span>{SITE_CONFIG.availability.badgeText}</span>
              </div>
              <span className="text-[#393939]" aria-hidden="true">•</span>
              <span className="uppercase tracking-widest text-[#707070]">{SITE_CONFIG.monogram}</span>
            </motion.div>
          </div>
        </div>

        {/* 3. Tabular Credibility Statistics Strip */}
        <motion.div
          variants={accessibleChildVariants}
          className="w-full mt-10 sm:mt-14 pt-8 border-t border-[#2d2d2d]"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 rounded-xl border border-[#2d2d2d] bg-[#1c1c1c]/40 divide-y sm:divide-y-0 sm:divide-x divide-[#2d2d2d] overflow-hidden">
            {PERSONAL_INFO.stats.map((stat, idx) => (
              <div
                key={idx}
                className={`group relative p-5 sm:p-6 lg:p-7 flex flex-col justify-between hover:bg-[#1c1c1c]/80 transition-colors duration-200 ${
                  idx % 2 === 1 ? "max-sm:border-l border-[#2d2d2d]" : ""
                }`}
              >
                <div>
                  <span className="text-2xl sm:text-3xl lg:text-4xl font-mono font-medium text-[#dedede] tracking-tight group-hover:text-white transition-colors duration-200">
                    {stat.value}
                  </span>
                  <h4 className="text-xs sm:text-sm font-mono uppercase tracking-wider text-[#8a8a8a] mt-2">
                    {stat.label}
                  </h4>
                </div>
                {stat.description && (
                  <p className="text-[11px] sm:text-xs text-[#8a8a8a] font-mono mt-2.5 leading-relaxed">
                    {stat.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* 4. Infinite Scroll-Velocity Marquee Strip Mounted at Bottom */}
      <div className="w-full mt-auto">
        <VelocityMarquee />
      </div>
    </section>
  );
}
