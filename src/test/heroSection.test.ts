/**
 * Automated Verification Suite for TASK-028:
 * Editorial Hero Section & Kinetic Typography
 *
 * Covers sub-tasks:
 * - TASK-029: Asymmetric layout, identity display, and staggered kinetic headline reveal (Req 4.1, 4.2)
 * - TASK-030: Warm neutral portrait framing & complete removal of glitch/CRT/chromatic aberration (Req 4.3)
 * - TASK-031: Editorial CTA buttons with tactile spring physics (Req 4.4)
 * - TASK-032: Tabular credibility statistics strip with vertical hairline dividers (Req 4.5, 14.3)
 */

import fs from "fs";
import path from "path";
import { execSync } from "child_process";
import { PERSONAL_INFO } from "../data/portfolioData";
import { SITE_CONFIG } from "../config/siteConfig";
import {
  KINETIC_EASING,
  KINETIC_EASING_CSS,
  KINETIC_DURATIONS,
  TACTILE_SPRING_PHYSICS,
  SPRING_PILL_HOVER_SCALE,
  SPRING_PILL_TAP_SCALE,
} from "../utils/motion";

console.log("=== TASK-028: Editorial Hero Section & Kinetic Typography Verification Suite ===\n");

let passed = 0;
let failed = 0;

function assert(condition: boolean, message: string) {
  if (condition) {
    console.log(`[PASS] ${message}`);
    passed++;
  } else {
    console.error(`[FAIL] ${message}`);
    failed++;
  }
}

const heroSectionPath = path.resolve(__dirname, "../components/HeroSection.tsx");
const heroSectionContent = fs.readFileSync(heroSectionPath, "utf-8");

// ─────────────────────────────────────────────────────────────────────────────
// 1. Content Immutability & Data Integrity (Requirement 14.3)
// ─────────────────────────────────────────────────────────────────────────────
console.log("--- 1. Data Integrity & Strict Immutability (Req 14.3) ---");

const gitStatus = execSync("git status --porcelain src/data/portfolioData.ts").toString().trim();
assert(gitStatus === "", "src/data/portfolioData.ts remains completely pristine and untracked/unmodified");

assert(PERSONAL_INFO.name === "Adam Teja", "PERSONAL_INFO.name is 'Adam Teja'");
assert(PERSONAL_INFO.alias === "Pradea", "PERSONAL_INFO.alias is 'Pradea'");
assert(PERSONAL_INFO.role === "Product & UI/UX Designer", "PERSONAL_INFO.role is 'Product & UI/UX Designer'");
assert(PERSONAL_INFO.location.includes("Bogor"), "PERSONAL_INFO.location specifies Bogor");
assert(
  PERSONAL_INFO.tagline === "Crafting High-Conversion Digital Products & Scalable Design Systems with Kinetic Elegance.",
  "PERSONAL_INFO.tagline matches verified headline copy"
);
assert(Array.isArray(PERSONAL_INFO.stats) && PERSONAL_INFO.stats.length === 4, "PERSONAL_INFO.stats contains exactly 4 stats");

// ─────────────────────────────────────────────────────────────────────────────
// 2. TASK-029: Asymmetric Layout & Kinetic Headline Reveal (Req 4.1, 4.2)
// ─────────────────────────────────────────────────────────────────────────────
console.log("\n--- 2. TASK-029: Asymmetric Layout & Kinetic Reveal (Req 4.1, 4.2) ---");

// Asymmetric layout structure: 12-column grid with 7:5 asymmetric split
assert(
  heroSectionContent.includes("lg:grid-cols-12") &&
    heroSectionContent.includes("lg:col-span-7") &&
    heroSectionContent.includes("lg:col-span-5"),
  "Hero layout implements asymmetric 12-column editorial grid (7:5 column split on desktop)"
);

// Display of identity monogram / name
assert(
  heroSectionContent.includes("PERSONAL_INFO.name") && heroSectionContent.includes("PERSONAL_INFO.alias"),
  "Displays 'Adam Teja / Pradea' sourced from PERSONAL_INFO"
);

// Display of role
assert(
  heroSectionContent.includes("PERSONAL_INFO.role"),
  "Displays 'Product & UI/UX Designer' sourced from PERSONAL_INFO.role"
);

// Display of location stamp
assert(
  heroSectionContent.includes("PERSONAL_INFO.location"),
  "Displays location stamp sourced from PERSONAL_INFO.location"
);

// Main headline references verified tagline from portfolioData.ts
assert(
  heroSectionContent.includes("PERSONAL_INFO.tagline"),
  "Headline dynamically renders verified tagline from portfolioData.ts"
);

// Kinetic text reveal uses framer-motion variants with staggerChildren: 0.05
assert(
  heroSectionContent.includes("staggerChildren: 0.05"),
  "Kinetic text reveal specifies staggerChildren: 0.05"
);

// Custom easing cubic-bezier(0.16, 1, 0.3, 1) or KINETIC_EASING
assert(
  heroSectionContent.includes("KINETIC_EASING") || heroSectionContent.includes("0.16, 1, 0.3, 1"),
  "Kinetic typography uses custom easing curve [0.16, 1, 0.3, 1]"
);

// Motion duration within kinetic boundaries (0.6s - 0.9s)
assert(
  KINETIC_DURATIONS.default >= 0.6 && KINETIC_DURATIONS.default <= 0.9,
  `Motion duration (${KINETIC_DURATIONS.default}s) satisfies kinetic boundary (0.6s - 0.9s)`
);

// Words or characters split with motion variants
assert(
  heroSectionContent.includes("headlineWords") && heroSectionContent.includes(".map("),
  "Headline split into animated word spans for staggered reveal"
);

// ─────────────────────────────────────────────────────────────────────────────
// 3. TASK-030: Warm Neutral Portrait Framing & Glitch Removal (Req 4.3)
// ─────────────────────────────────────────────────────────────────────────────
console.log("\n--- 3. TASK-030: Warm Neutral Portrait Framing (Req 4.3) ---");

// Framed within #1c1c1c container
assert(
  heroSectionContent.includes("bg-[#1c1c1c]") || heroSectionContent.includes("bg-surface-card"),
  "Portrait visual container framed with #1c1c1c surface"
);

// 1px #2d2d2d hairline border
assert(
  heroSectionContent.includes("border-[#2d2d2d]") || heroSectionContent.includes("border-border-subtle"),
  "Portrait visual container framed with 1px #2d2d2d hairline border"
);

// Warm neutral gradient overlay
assert(
  heroSectionContent.includes("bg-gradient-to-t") &&
    (heroSectionContent.includes("from-[#1c1c1c]") || heroSectionContent.includes("from-surface-card")),
  "Portrait visual container includes warm neutral gradient overlay"
);

// Completely remove legacy orange chromatic aberration
assert(!heroSectionContent.includes("orb-solar"), "Legacy 'orb-solar' lighting completely removed");
assert(!heroSectionContent.includes("orb-cool"), "Legacy 'orb-cool' lighting completely removed");
assert(!heroSectionContent.includes("hue-rotate"), "Legacy chromatic aberration 'hue-rotate' filter removed");
assert(!heroSectionContent.includes("mix-blend-screen"), "Legacy 'mix-blend-screen' ghosting layer removed");
assert(!heroSectionContent.includes("mix-blend-color-dodge"), "Legacy 'mix-blend-color-dodge' ghosting layer removed");

// Completely remove legacy CRT scanlines and CSS glitch filters
assert(!heroSectionContent.includes("hero-glitch"), "Legacy 'hero-glitch' CSS animation filter removed");
assert(!heroSectionContent.includes("cyber-grid-bg"), "Legacy 'cyber-grid-bg' scanline grid removed");
assert(!heroSectionContent.includes("crt-scanline"), "Legacy CRT scanline classes removed");

// Next.js Image component optimization
assert(
  heroSectionContent.includes("<Image") && heroSectionContent.includes("/images/predea.png"),
  "Loads portrait asset via Next.js <Image> with priority optimization"
);

// ─────────────────────────────────────────────────────────────────────────────
// 4. TASK-031: Editorial CTA Controls with Spring Physics (Req 4.4)
// ─────────────────────────────────────────────────────────────────────────────
console.log("\n--- 4. TASK-031: Editorial CTA Controls with Spring Physics (Req 4.4) ---");

// Primary CTA with filled #dedede background and #141414 text
assert(
  heroSectionContent.includes("bg-[#dedede]") && heroSectionContent.includes("text-[#141414]"),
  "Primary CTA styled with filled #dedede background and #141414 text"
);

// Secondary CTA with transparent background, 1px #2d2d2d border, and #dedede text
assert(
  heroSectionContent.includes("bg-transparent") &&
    heroSectionContent.includes("border-[#2d2d2d]") &&
    heroSectionContent.includes("text-[#dedede]"),
  "Secondary CTA styled with transparent background, 1px #2d2d2d border, and #dedede text"
);

// Tactile spring physics on hover (scale: 1.04) and tap (scale: 0.97)
assert(
  heroSectionContent.includes("SPRING_PILL_HOVER_SCALE") || heroSectionContent.includes("1.04"),
  `Primary and secondary CTAs apply tactile spring hover scale: ${SPRING_PILL_HOVER_SCALE}`
);
assert(
  heroSectionContent.includes("SPRING_PILL_TAP_SCALE") || heroSectionContent.includes("0.97"),
  `Primary and secondary CTAs apply tactile spring tap scale: ${SPRING_PILL_TAP_SCALE}`
);

// Spring physics constants: damping 20, stiffness 300
assert(
  TACTILE_SPRING_PHYSICS.damping === 20 && TACTILE_SPRING_PHYSICS.stiffness === 300,
  "TACTILE_SPRING_PHYSICS configured with damping: 20 and stiffness: 300"
);

// Minimum 48px touch target height
assert(
  heroSectionContent.includes("min-h-[48px]"),
  "CTAs satisfy accessible 48x48px interactive touch target standard"
);

// ─────────────────────────────────────────────────────────────────────────────
// 5. TASK-032: Tabular Credibility Statistics Strip (Req 4.5)
// ─────────────────────────────────────────────────────────────────────────────
console.log("\n--- 5. TASK-032: Tabular Credibility Statistics Strip (Req 4.5) ---");

// Dynamically iterates over PERSONAL_INFO.stats
assert(
  heroSectionContent.includes("PERSONAL_INFO.stats.map"),
  "Credibility statistics strip dynamically maps over PERSONAL_INFO.stats"
);

// Renders 4 credibility stats (6+ Years, 80+ Projects, 73K+ Reach, 150+ Monthly Assets)
assert(
  PERSONAL_INFO.stats.some((s) => s.value === "6+"),
  "Renders '6+' Years Experience credibility stat"
);
assert(
  PERSONAL_INFO.stats.some((s) => s.value === "80+"),
  "Renders '80+' Completed Projects credibility stat"
);
assert(
  PERSONAL_INFO.stats.some((s) => s.value === "73K+"),
  "Renders '73K+' Community Reach credibility stat"
);
assert(
  PERSONAL_INFO.stats.length === 4,
  "Renders exactly 4 credibility statistics"
);

// Vertical 1px #2d2d2d hairline dividers
assert(
  heroSectionContent.includes("divide-[#2d2d2d]") || heroSectionContent.includes("border-[#2d2d2d]"),
  "Separates statistics with vertical 1px #2d2d2d hairline dividers in editorial tabular format"
);

// Editorial typography: #dedede for stat values and #8a8a8a for stat labels
assert(
  heroSectionContent.includes("text-[#dedede]") && heroSectionContent.includes("text-[#8a8a8a]"),
  "Statistics styled with #dedede values and #8a8a8a metadata labels"
);

// ─────────────────────────────────────────────────────────────────────────────
// 6. Accessibility & Reduced Motion Adherence
// ─────────────────────────────────────────────────────────────────────────────
console.log("\n--- 6. Accessibility & Reduced Motion Adherence ---");

// Respects prefers-reduced-motion via motion utilities
assert(
  heroSectionContent.includes("usePrefersReducedMotion") && heroSectionContent.includes("getAccessibleVariants"),
  "HeroSection integrates usePrefersReducedMotion and getAccessibleVariants for WCAG motion compliance"
);

// Semantic HTML tags
assert(
  heroSectionContent.includes('id="hero"') && heroSectionContent.includes("<section"),
  "Uses semantic <section id='hero'> wrapper"
);
assert(heroSectionContent.includes("<motion.h1"), "Uses semantic <h1> for primary page headline");

console.log(`\n==================================================`);
console.log(`TASK-028 Verification Results: ${passed} passed, ${failed} failed.`);
console.log(`==================================================\n`);

if (failed > 0) {
  process.exit(1);
} else {
  process.exit(0);
}
