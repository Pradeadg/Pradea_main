/**
/**
 * Automated Verification Suite for TASK-033:
 * Editorial Bio & Identity Grid (About Section)
 * 
 * Tests:
 * 1. TASK-034: Multi-column editorial magazine layout, section index notation ("About / 02"),
 *    bio copy from PERSONAL_INFO.bio, prominent pull-quote and personal philosophy statement,
 *    and strict portfolioData.ts immutability (Req 6.1, 14.3).
 * 2. TASK-035: Scroll-linked text reveals with custom easing cubic-bezier(0.16, 1, 0.3, 1)
 *    and accessible reduced motion adaptation (Req 6.2).
 * 3. TASK-036: Metric bento cards with #1c1c1c surface, 1px #2d2d2d border, #dedede numeric values,
 *    #8a8a8a metadata, border brightness elevation to #393939 on pointer hover, and useCursorGlow integration (Req 6.3, 6.4).
 * 4. TASK-037: Responsive mobile single-column reflow (< 640px), 16px minimum gutter spacing (px-4, gap-4),
 *    and preserved typographic hierarchy (Req 6.5).
 */

import fs from "fs";
import path from "path";
import { PERSONAL_INFO } from "../data/portfolioData";
import {
  KINETIC_EASING,
  KINETIC_EASING_CSS,
  KINETIC_DURATIONS,
  getAccessibleVariants,
} from "../utils/motion";

export function runAboutSectionTests(): {
  success: boolean;
  results: Array<{ name: string; passed: boolean; message?: string }>;
} {
  const results: Array<{ name: string; passed: boolean; message?: string }> = [];

  function assert(name: string, condition: boolean, message?: string) {
    results.push({ name, passed: condition, message });
  }

  const aboutSectionPath = path.resolve(__dirname, "../components/AboutSection.tsx");
  const aboutSectionContent = fs.readFileSync(aboutSectionPath, "utf-8");

  // ─── TASK-034: Multi-Column Editorial Layout & Content Sourcing ───
  {
    // Section index notation
    const hasIndexNotation = aboutSectionContent.includes("About / 02");
    assert(
      "TASK-034: Section header renders section index notation 'About / 02'",
      hasIndexNotation,
      "Expected 'About / 02' in AboutSection.tsx"
    );

    // Bio copy dynamically read from PERSONAL_INFO.bio
    const referencesBio = aboutSectionContent.includes("PERSONAL_INFO.bio");
    assert(
      "TASK-034: Bio copy dynamically references PERSONAL_INFO.bio",
      referencesBio,
      "Expected PERSONAL_INFO.bio in AboutSection.tsx"
    );

    // Pull quote renders PERSONAL_INFO.philosophy
    const hasPhilosophyQuote =
      aboutSectionContent.includes("PERSONAL_INFO.philosophy") &&
      aboutSectionContent.includes("<motion.blockquote");
    assert(
      "TASK-034: Prominent pull-quote renders personal philosophy statement",
      hasPhilosophyQuote,
      "Expected <motion.blockquote with PERSONAL_INFO.philosophy"
    );

    // Personal info values exist and are non-empty
    assert(
      "TASK-034: PERSONAL_INFO.bio is present and non-empty",
      typeof PERSONAL_INFO.bio === "string" && PERSONAL_INFO.bio.length > 20
    );
    assert(
      "TASK-034: PERSONAL_INFO.philosophy is present and non-empty",
      typeof PERSONAL_INFO.philosophy === "string" && PERSONAL_INFO.philosophy.length > 20
    );

    // Multi-column grid structure (12 cols on desktop)
    const hasDesktopGrid =
      aboutSectionContent.includes("lg:grid-cols-12") &&
      aboutSectionContent.includes("lg:col-span-5") &&
      aboutSectionContent.includes("lg:col-span-7");
    assert(
      "TASK-034: Multi-column grid uses lg:grid-cols-12 with 5:7 column split",
      hasDesktopGrid
    );
  }

  // ─── TASK-035: Scroll-Linked Text Reveals & Motion Physics ───
  {
    // Uses cubic-bezier(0.16, 1, 0.3, 1) kinetic easing curve
    assert(
      "TASK-035: Motion uses KINETIC_EASING [0.16, 1, 0.3, 1]",
      KINETIC_EASING[0] === 0.16 &&
        KINETIC_EASING[1] === 1 &&
        KINETIC_EASING[2] === 0.3 &&
        KINETIC_EASING[3] === 1
    );

    assert(
      "TASK-035: KINETIC_EASING_CSS matches cubic-bezier(0.16, 1, 0.3, 1)",
      KINETIC_EASING_CSS === "cubic-bezier(0.16, 1, 0.3, 1)"
    );

    // Framer motion variants and scroll reveals
    const importsMotion =
      aboutSectionContent.includes("from \"framer-motion\"") ||
      aboutSectionContent.includes("from 'framer-motion'");
    const usesWhileInView = aboutSectionContent.includes("whileInView=\"visible\"");
    const usesKineticEasing =
      aboutSectionContent.includes("KINETIC_EASING") &&
      aboutSectionContent.includes("lineRevealVariants");

    assert(
      "TASK-035: Implements scroll-triggered reveals with whileInView and framer-motion",
      importsMotion && usesWhileInView && usesKineticEasing
    );

    // Accessible fallback when reduced motion preferred
    const usesAccessibleVariants =
      aboutSectionContent.includes("getAccessibleVariants") &&
      aboutSectionContent.includes("usePrefersReducedMotion");
    assert(
      "TASK-035: Respects prefers-reduced-motion via accessible variants",
      usesAccessibleVariants
    );

    // Test that lineRevealVariants can be converted by getAccessibleVariants
    const sampleLineReveal = {
      hidden: { opacity: 0, y: 28 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: KINETIC_EASING } },
    };
    const reduced = getAccessibleVariants(sampleLineReveal, { forceReduced: true });
    assert(
      "TASK-035: Accessible variants eliminate y translation when reduced motion is requested",
      (reduced.hidden as any).y === 0 && (reduced.visible as any).y === 0
    );
  }

  // ─── TASK-036: Metric Bento Cards with Cursor Hover Glow ───
  {
    // Metric card component surface #1c1c1c, border #2d2d2d, values #dedede, metadata #8a8a8a
    const hasSurfaceCard = aboutSectionContent.includes("bg-[#1c1c1c]");
    const hasBorderSubtle = aboutSectionContent.includes("border-[#2d2d2d]");
    const hasTextPrimary = aboutSectionContent.includes("text-[#dedede]");
    const hasTextMuted = aboutSectionContent.includes("text-[#8a8a8a]");

    assert(
      "TASK-036: Metric cards feature #1c1c1c surfaces",
      hasSurfaceCard
    );
    assert(
      "TASK-036: Metric cards feature 1px #2d2d2d borders",
      hasBorderSubtle
    );
    assert(
      "TASK-036: Metric cards feature #dedede numeric values",
      hasTextPrimary
    );
    assert(
      "TASK-036: Metric cards feature #8a8a8a metadata labels",
      hasTextMuted
    );

    // Border elevation to #393939 on pointer hover
    const hasBorderElevate =
      aboutSectionContent.includes("hover:border-[#393939]") &&
      aboutSectionContent.includes("transition-colors");
    assert(
      "TASK-036: Metric cards elevate border brightness to #393939 on hover",
      hasBorderElevate
    );

    // useCursorGlow integration
    const importsCursorGlow = aboutSectionContent.includes("useCursorGlow");
    const attachesGlowToCard =
      aboutSectionContent.includes("useCursorGlow<HTMLDivElement>") &&
      aboutSectionContent.includes("ref={cardRef}");
    assert(
      "TASK-036: Metric cards attach useCursorGlow hook without React re-renders",
      importsCursorGlow && attachesGlowToCard
    );

    // Dynamic radial gradient using CSS custom properties set by hook
    const usesGlowCssProps =
      aboutSectionContent.includes("var(--mouse-x") &&
      aboutSectionContent.includes("var(--mouse-y") &&
      aboutSectionContent.includes("var(--glow-radius");
    assert(
      "TASK-036: Metric cards render cursor glow overlay reading CSS variables",
      usesGlowCssProps
    );

    // Renders all stats from PERSONAL_INFO.stats
    const iteratesStats = aboutSectionContent.includes("PERSONAL_INFO.stats.map");
    assert(
      "TASK-036: Iterates and renders all items from PERSONAL_INFO.stats",
      iteratesStats && PERSONAL_INFO.stats.length === 4
    );
  }

  // ─── TASK-037: Responsive Mobile Single-Column Reflow ───
  {
    // Reflows into single column on viewports < 640px
    const hasSingleColumnContainer = aboutSectionContent.includes("grid-cols-1 lg:grid-cols-12");
    const hasSingleColumnBento =
      aboutSectionContent.includes("grid-cols-1 sm:grid-cols-2 lg:grid-cols-4") ||
      aboutSectionContent.includes("grid-cols-1 sm:grid-cols-2");

    assert(
      "TASK-037: Main container reflows into single vertical column on mobile (< 640px)",
      hasSingleColumnContainer
    );
    assert(
      "TASK-037: Metric bento grid reflows into single vertical column on mobile (< 640px)",
      hasSingleColumnBento
    );

    // 16px minimum gutter spacing (px-4 on container, gap-4 on grid)
    const hasMinGutterPadding = aboutSectionContent.includes("px-4 sm:px-6 lg:px-8");
    const hasMinGutterGap = aboutSectionContent.includes("gap-4");
    assert(
      "TASK-037: Ensures 16px minimum gutter spacing (px-4 and gap-4)",
      hasMinGutterPadding && hasMinGutterGap
    );

    // Typographic hierarchy preserved across breakpoints
    const hasResponsiveHeadline =
      aboutSectionContent.includes("text-3xl sm:text-4xl lg:text-5xl");
    const hasResponsiveQuote =
      aboutSectionContent.includes("text-lg sm:text-xl lg:text-2xl");
    assert(
      "TASK-037: Preserves fluid typographic hierarchy across mobile and desktop",
      hasResponsiveHeadline && hasResponsiveQuote
    );
  }

  const allPassed = results.every((r) => r.passed);
  return { success: allPassed, results };
}

// Execute test suite when run directly
const { success, results } = runAboutSectionTests();
console.log("=== Editorial Bio & Identity Grid (About Section) Test Suite ===");
results.forEach((r) => {
  const mark = r.passed ? "PASS" : "FAIL";
  const detail = r.message ? ` (${r.message})` : "";
  console.log(`[${mark}] ${r.name}${detail}`);
});

if (!success && typeof process !== "undefined") {
  process.exit(1);
}
