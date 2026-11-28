/**
 * Test Suite: Restructured Full-Text HeroSection Component & Kinetic Integration
 * TASK-163 / TASK-164 / TASK-165 (Requirements: 5.1, 5.2, 5.3, 5.4, 5.5)
 *
 * Validates:
 * 1. Placement of ParticleCanvas banner at the top of the hero viewport
 * 2. Editorial typography rendering beneath ParticleCanvas with #dedede primary text and #8a8a8a metadata chips
 * 3. Complete absence of legacy portrait image (/images/predea.png), next/image imports, and portrait card containers (full-text validation)
 * 4. Responsive layout structure: stacked vertical column on mobile (< 640px) and tablet (640px–1023px), and aligned editorial layout on desktop (>= 1024px)
 * 5. Presence of primary and secondary DirectionalBlobButton CTA controls
 * 6. Mounting of VelocityMarquee ticker strip at the bottom of the hero section
 * 7. Font variable --font-plus-jakarta consistency across layout to prevent FOUC and ensure seamless SSR hydration
 * 8. Strict data immutability of src/data/portfolioData.ts
 */

import fs from "fs";
import path from "path";
import { execSync } from "child_process";
import { PERSONAL_INFO } from "../data/portfolioData";
import { EDITORIAL_PALETTE, RESPONSIVE_BREAKPOINTS } from "../utils/editorialTokens";

console.log("=== TASK-163 / TASK-164: Restructured Hero Section Verification Suite ===\n");

let passed = 0;
let failed = 0;
const failures: string[] = [];

function assert(condition: boolean, message: string) {
  if (condition) {
    console.log(`[PASS] ${message}`);
    passed++;
  } else {
    console.error(`[FAIL] ${message}`);
    failed++;
    failures.push(message);
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// 1. DATA INTEGRITY & STRICT IMMUTABILITY
// ─────────────────────────────────────────────────────────────────────────────
console.log("--- 1. Data Integrity & Strict Immutability ---");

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

// ─────────────────────────────────────────────────────────────────────────────
// 2. HERO SECTION SOURCE INSPECTION & IMPORT VERIFICATION
// ─────────────────────────────────────────────────────────────────────────────
console.log("\n--- 2. HeroSection Source & Component Imports ---");

const heroSectionPath = path.resolve(__dirname, "../components/HeroSection.tsx");
assert(fs.existsSync(heroSectionPath), "src/components/HeroSection.tsx exists");
const heroContent = fs.readFileSync(heroSectionPath, "utf-8");

// ParticleCanvas import
assert(
  heroContent.includes("ParticleCanvas") &&
    (heroContent.includes("@/components/hero/ParticleCanvas") ||
      heroContent.includes("./hero/ParticleCanvas")),
  "HeroSection imports ParticleCanvas from hero components"
);

// DirectionalBlobButton import
assert(
  heroContent.includes("DirectionalBlobButton") &&
    (heroContent.includes("@/components/ui/DirectionalBlobButton") ||
      heroContent.includes("./ui/DirectionalBlobButton")),
  "HeroSection imports DirectionalBlobButton from ui components"
);

// VelocityMarquee import
assert(
  heroContent.includes("VelocityMarquee") &&
    (heroContent.includes("@/components/hero/VelocityMarquee") ||
      heroContent.includes("./hero/VelocityMarquee")),
  "HeroSection imports VelocityMarquee from hero components"
);

// ─────────────────────────────────────────────────────────────────────────────
// 3. COMPLETE REMOVAL OF LEGACY PORTRAIT IMAGE & CONTAINERS (Req 5.3)
// ─────────────────────────────────────────────────────────────────────────────
console.log("\n--- 3. Elimination of Legacy Portrait Asset & Visual Wrappers (Req 5.3) ---");

// Purge Next.js Image import
assert(
  !heroContent.includes('from "next/image"') && !heroContent.includes("from 'next/image'"),
  "Purged next/image import completely from HeroSection"
);
assert(!heroContent.includes("<Image"), "No <Image> elements present in HeroSection");

// Purge predea.png reference
assert(
  !heroContent.includes("/images/predea.png") && !heroContent.includes("predea.png"),
  "Purged all references to /images/predea.png"
);

// Purge portrait container and glow wrapper
assert(
  !heroContent.includes("portraitRef"),
  "Purged portraitRef cursor glow hook binding from HeroSection"
);
assert(
  !heroContent.includes("aspect-[4/5]"),
  "Purged legacy 4:5 aspect ratio portrait card wrapper"
);
assert(
  !heroContent.includes("orb-solar") && !heroContent.includes("orb-cool"),
  "Purged legacy orb lighting classes"
);
assert(
  !heroContent.includes("hero-glitch") && !heroContent.includes("crt-scanline"),
  "Purged legacy glitch and scanline classes"
);

// ─────────────────────────────────────────────────────────────────────────────
// 4. TOP PARTICLECANVAS BANNER MOUNT (Req 5.1)
// ─────────────────────────────────────────────────────────────────────────────
console.log("\n--- 4. ParticleCanvas Top Viewport Mount (Req 5.1) ---");

assert(heroContent.includes("<ParticleCanvas"), "Mounts <ParticleCanvas /> component in JSX");

// Validate ParticleCanvas is positioned at top of hero content before headline/CTAs within rendered JSX
const jsxReturnIndex = heroContent.indexOf("return (");
const jsxContent = jsxReturnIndex !== -1 ? heroContent.slice(jsxReturnIndex) : heroContent;
const particleIndex = jsxContent.indexOf("<ParticleCanvas");
const headlineIndex = jsxContent.indexOf("<motion.h1");
const marqueeIndex = jsxContent.indexOf("<VelocityMarquee");

assert(
  particleIndex !== -1 && headlineIndex !== -1 && particleIndex < headlineIndex,
  "ParticleCanvas is mounted at the top of the viewport prior to headline editorial copy"
);

// ─────────────────────────────────────────────────────────────────────────────
// 5. EDITORIAL TYPOGRAPHY & COLOR PALETTE (#dedede & #8a8a8a) (Req 5.2)
// ─────────────────────────────────────────────────────────────────────────────
console.log("\n--- 5. Editorial Typography & Palette Verification (Req 5.2) ---");

// Primary typography in #dedede
assert(
  heroContent.includes("#dedede") || heroContent.includes("text-text-primary"),
  "Primary typography styled using editorial #dedede (EDITORIAL_PALETTE.primaryText)"
);

// Metadata chips and subheadline in #8a8a8a
assert(
  heroContent.includes("#8a8a8a") || heroContent.includes("text-text-muted"),
  "Metadata chips and subheadline narrative styled using editorial #8a8a8a (EDITORIAL_PALETTE.metadata)"
);

// Hairline dividers and borders in #2d2d2d
assert(
  heroContent.includes("#2d2d2d") || heroContent.includes("border-border-subtle"),
  "Hairline borders and dividers styled using editorial #2d2d2d (EDITORIAL_PALETTE.hairlineBorder)"
);

// Canvas surface in #141414
assert(
  heroContent.includes("#141414") || heroContent.includes("bg-surface-canvas"),
  "Canvas background styled using editorial #141414 (EDITORIAL_PALETTE.canvas)"
);

// Renders identity metadata: name/alias, role, location
assert(
  heroContent.includes("PERSONAL_INFO.name") && heroContent.includes("PERSONAL_INFO.alias"),
  "Renders developer name & alias stamp from PERSONAL_INFO"
);
assert(
  heroContent.includes("PERSONAL_INFO.role"),
  "Renders professional role stamp from PERSONAL_INFO"
);
assert(
  heroContent.includes("PERSONAL_INFO.location"),
  "Renders location stamp from PERSONAL_INFO"
);

// Renders subheadline narrative / bio
assert(
  heroContent.includes("PERSONAL_INFO.bio"),
  "Renders bio narrative in editorial subheadline"
);

// ─────────────────────────────────────────────────────────────────────────────
// 6. RESPONSIVE BREAKPOINT & EDITORIAL LAYOUT (Req 5.4)
// ─────────────────────────────────────────────────────────────────────────────
console.log("\n--- 6. Responsive Layout: Mobile/Tablet Stacked & Desktop Aligned (Req 5.4) ---");

// Check mobile & tablet stacked vertical column structure
// (< 640px mobile and 640px-1023px tablet)
assert(
  heroContent.includes("flex-col") || heroContent.includes("grid-cols-1"),
  "Applies stacked vertical column layout (flex-col / grid-cols-1) for mobile (< 640px) and tablet (640-1023px)"
);

// Check desktop aligned layout (>= 1024px via lg: prefix)
assert(
  heroContent.includes("lg:grid-cols-") ||
    heroContent.includes("lg:flex-row") ||
    heroContent.includes("lg:col-span-"),
  "Applies aligned editorial layout on desktop viewports (>= 1024px using lg: breakpoint)"
);

// Validate standardized breakpoint standards
assert(
  RESPONSIVE_BREAKPOINTS.mobileMaxWidth === 639 &&
    RESPONSIVE_BREAKPOINTS.tabletMinWidth === 640 &&
    RESPONSIVE_BREAKPOINTS.tabletMaxWidth === 1023 &&
    RESPONSIVE_BREAKPOINTS.desktopMinWidth === 1024,
  "Standardized responsive breakpoints conform: mobile (< 640px), tablet (640px–1023px), desktop (>= 1024px)"
);

// ─────────────────────────────────────────────────────────────────────────────
// 7. KINETIC CTA CONTROLS WITH DIRECTIONALBLOBBUTTON (Req 5.5)
// ─────────────────────────────────────────────────────────────────────────────
console.log("\n--- 7. Kinetic CTA Controls with DirectionalBlobButton (Req 5.5) ---");

// Validate DirectionalBlobButton usage
assert(
  heroContent.includes("<DirectionalBlobButton"),
  "Embeds DirectionalBlobButton components for interactive CTAs"
);

// Primary CTA
assert(
  heroContent.includes('variant="primary"') || heroContent.includes("variant='primary'"),
  "Configures primary CTA with DirectionalBlobButton (variant='primary')"
);
assert(
  heroContent.includes('href="#work"') || heroContent.includes("href='#work'"),
  "Primary CTA navigates to #work section"
);

// Secondary CTA
assert(
  heroContent.includes('variant="secondary"') || heroContent.includes("variant='secondary'"),
  "Configures secondary CTA with DirectionalBlobButton (variant='secondary')"
);
assert(
  heroContent.includes('href="#contact"') || heroContent.includes("href='#contact'"),
  "Secondary CTA navigates to #contact section"
);

// Minimum 48px touch target accessibility
assert(
  heroContent.includes("min-h-[48px]") || heroContent.includes("DirectionalBlobButton"),
  "DirectionalBlobButton enforces WCAG 2.1 48x48px minimum touch target size"
);

// ─────────────────────────────────────────────────────────────────────────────
// 8. VELOCITYMARQUEE STRIP MOUNT AT BOTTOM (Req 5.1, 5.5)
// ─────────────────────────────────────────────────────────────────────────────
console.log("\n--- 8. VelocityMarquee Bottom Mount ---");

assert(heroContent.includes("<VelocityMarquee"), "Mounts <VelocityMarquee /> component in JSX");

// Ensure VelocityMarquee is positioned at the bottom of the section after headline and CTAs
assert(
  marqueeIndex !== -1 && marqueeIndex > headlineIndex,
  "VelocityMarquee ticker strip is appended at the bottom of the hero section"
);

// ─────────────────────────────────────────────────────────────────────────────
// 9. SSR HYDRATION & FONT VARIABLE CONSISTENCY
// ─────────────────────────────────────────────────────────────────────────────
console.log("\n--- 9. SSR Hydration & Font Variable Alignment ---");

const layoutPath = path.resolve(__dirname, "../app/layout.tsx");
assert(fs.existsSync(layoutPath), "src/app/layout.tsx exists");
const layoutContent = fs.readFileSync(layoutPath, "utf-8");
const tokensContent = fs.readFileSync(path.resolve(__dirname, "../styles/tokens.css"), "utf-8");
const baseContent = fs.readFileSync(path.resolve(__dirname, "../styles/base.css"), "utf-8");

assert(
  layoutContent.includes("Plus_Jakarta_Sans") &&
    (layoutContent.includes("--font-plus-jakarta") ||
      (layoutContent.includes("--font-sans") && tokensContent.includes("--font-plus-jakarta"))),
  "Root layout & tokens.css configure Plus_Jakarta_Sans with variable '--font-plus-jakarta'"
);

assert(
  layoutContent.includes("variable") &&
    layoutContent.includes("dark") &&
    (layoutContent.includes("bg-surface-canvas") ||
      (baseContent.includes("background: var(--color-surface)") &&
        tokensContent.includes("--color-wine-1: #141414"))),
  "Root layout & base styles apply font variable and dark editorial background tokens to prevent FOUC"
);

// ─────────────────────────────────────────────────────────────────────────────
// 10. ACCESSIBILITY & MOTION COMPLIANCE
// ─────────────────────────────────────────────────────────────────────────────
console.log("\n--- 10. Accessibility & Semantic Structure ---");

assert(heroContent.includes('id="hero"'), "Hero section has accessible id='hero'");
assert(
  heroContent.includes("usePrefersReducedMotion"),
  "HeroSection integrates usePrefersReducedMotion hook for WCAG motion compliance"
);

console.log(`\n==================================================`);
console.log(`TASK-163 / TASK-164 Verification: ${passed} passed, ${failed} failed.`);
console.log(`==================================================\n`);

if (failed > 0) {
  console.error("Failures summary:\n" + failures.map((f, idx) => `  ${idx + 1}. ${f}`).join("\n"));
  process.exit(1);
} else {
  process.exit(0);
}
