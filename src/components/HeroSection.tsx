"use client";

import React from "react";
import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { ArrowDownRight, MapPin } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { SITE_CONFIG } from "@/config/siteConfig";
import { useCursorGlow } from "@/hooks/useCursorGlow";
import {
  KINETIC_EASING,
  KINETIC_DURATIONS,
  usePrefersReducedMotion,
  getAccessibleVariants,
  TACTILE_SPRING_PHYSICS,
  SPRING_PILL_HOVER_SCALE,
  SPRING_PILL_TAP_SCALE,
} from "@/utils/motion";

export default function HeroSection() {
  const prefersReduced = usePrefersReducedMotion();

  // Attach cursor glow to portrait visual container
  const portraitRef = useCursorGlow<HTMLDivElement>({
    glowColor: "rgba(255, 221, 26, 0.06)",
    glowRadius: "350px",
  });

  // Staggered container reveal variants (staggerChildren: 0.05)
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
        ease: KINETIC_EASING, // [0.16, 1, 0.3, 1]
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
    <section id="hero" className="relative min-h-[90vh] sm:min-h-screen flex flex-col justify-between pt-28 sm:pt-36 lg:pt-40 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8 bg-[#141414] overflow-hidden">
      {/* Subtle radial illumination establishing editorial depth without neon or chromatic aberration */}
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.035),transparent_65%)] pointer-events-none"
        aria-hidden="true"
      />

      {/* Asymmetric Editorial Hero Grid (7:5 column split on desktop) */}
      <motion.div
        variants={accessibleContainerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center flex-1 my-auto"
      >
        {/* Left Column: Asymmetric Typography & Identity Content (7 cols) */}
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

          {/* Subtitle / Bio Narrative */}
          <motion.p
            variants={accessibleChildVariants}
            className="text-base sm:text-lg text-[#8a8a8a] max-w-2xl font-normal leading-relaxed"
          >
            {PERSONAL_INFO.bio}
          </motion.p>

          {/* Call-to-Action Controls with Tactile Spring Physics */}
          <motion.div
            variants={accessibleChildVariants}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 pt-2 w-full sm:w-auto"
          >
            {/* Primary CTA: Filled #dedede background and #141414 text */}
            <motion.a
              href="#work"
              whileHover={prefersReduced ? {} : { scale: SPRING_PILL_HOVER_SCALE }}
              whileTap={prefersReduced ? {} : { scale: SPRING_PILL_TAP_SCALE }}
              transition={TACTILE_SPRING_PHYSICS}
              aria-label="Explore Selected Works"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 min-h-[48px] rounded-full bg-[#dedede] text-[#141414] font-medium text-sm sm:text-base hover:bg-white transition-colors duration-200 shadow-sm"
            >
              <span>Explore Work</span>
              <ArrowDownRight className="w-4 h-4 text-[#141414]" aria-hidden="true" />
            </motion.a>

            {/* Secondary CTA: Transparent background, 1px #2d2d2d border, and #dedede text */}
            <motion.a
              href="#contact"
              whileHover={prefersReduced ? {} : { scale: SPRING_PILL_HOVER_SCALE }}
              whileTap={prefersReduced ? {} : { scale: SPRING_PILL_TAP_SCALE }}
              transition={TACTILE_SPRING_PHYSICS}
              aria-label="Get in Touch"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 min-h-[48px] rounded-full bg-transparent border border-[#2d2d2d] text-[#dedede] font-medium text-sm sm:text-base hover:border-[#393939] hover:bg-[#1c1c1c]/60 transition-colors duration-200"
            >
              <span>Get in Touch</span>
            </motion.a>
          </motion.div>
        </div>

        {/* Right Column: Framed Portrait Visual Container (5 cols) */}
        <motion.div
          variants={accessibleChildVariants}
          className="lg:col-span-5 w-full flex justify-center lg:justify-end"
        >
          <div
            ref={portraitRef}
            className="group relative w-full max-w-sm sm:max-w-md aspect-[4/5] rounded-2xl bg-[#1c1c1c] border border-[#2d2d2d] hover:border-[#393939] overflow-hidden transition-colors duration-300 shadow-editorial"
          >
            {/* Directional Pointer Glow */}
            <div
              className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl z-20"
              style={{
                background:
                  "radial-gradient(var(--glow-radius, 350px) circle at var(--mouse-x, 50%) var(--mouse-y, 50%), var(--glow-color, rgba(255, 221, 26, 0.06)), transparent 80%)",
              }}
              aria-hidden="true"
            />

            {/* Clean, Framed Portrait Image (Zero orange chromatic aberration, zero CRT scanlines, zero glitch filters) */}
            <Image
              src="/images/predea.png"
              alt="Adam Teja (Pradea) — Product & UI/UX Designer"
              fill
              priority
              sizes="(max-width: 768px) 90vw, (max-width: 1200px) 45vw, 480px"
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            />

            {/* Warm Neutral Gradient Overlay */}
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#1c1c1c] via-[#1c1c1c]/25 to-transparent pointer-events-none z-10"
              aria-hidden="true"
            />

            {/* Editorial Caption Stamp */}
            <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between text-[11px] font-mono text-[#8a8a8a] bg-[#141414]/85 backdrop-blur-md px-3.5 py-2.5 rounded-xl border border-[#2d2d2d]">
              <div className="flex items-center gap-2 text-[#dedede]">
                <span className="w-2 h-2 rounded-full bg-[#16ca52] animate-pulse" aria-hidden="true" />
                <span>{SITE_CONFIG.availability.badgeText}</span>
              </div>
              <span className="uppercase tracking-widest text-[#707070]">{SITE_CONFIG.monogram}</span>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Tabular Credibility Statistics Strip */}
      <motion.div
        variants={accessibleChildVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-7xl mx-auto mt-12 sm:mt-16 pt-8 border-t border-[#2d2d2d]"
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
                <p className="text-[11px] sm:text-xs text-[#707070] font-mono mt-2.5 leading-relaxed">
                  {stat.description}
                </p>
              )}
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
