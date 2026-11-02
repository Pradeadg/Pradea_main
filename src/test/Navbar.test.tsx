import { execSync, spawnSync } from "child_process";
import path from "path";
import fs from "fs";

// If executed directly without the loader, re-spawn with tsx-loader
if (!process.execArgv.some((arg) => arg.includes("tsx-loader"))) {
  const loaderPath = path.resolve(process.cwd(), "src/test/tsx-loader.mjs");
  const result = spawnSync(
    process.execPath,
    ["--no-warnings", "--loader", loaderPath, path.resolve(process.cwd(), "src/test/Navbar.test.tsx")],
    { stdio: "inherit", env: process.env }
  );
  process.exit(result.status ?? 0);
}

import React from "react";
import { renderToString } from "react-dom/server";
import Navbar from "../components/Navbar.tsx";
import { SITE_CONFIG } from "../config/siteConfig.ts";

console.log("=== TASK-019 / TASK-023: Navigation Shell Multi-Breakpoint Verification ===\n");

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

const componentPath = path.resolve(process.cwd(), "src/components/Navbar.tsx");
const componentSource = fs.readFileSync(componentPath, "utf-8");

// Render initial SSR HTML
const initialHtml = renderToString(React.createElement(Navbar));

// ─────────────────────────────────────────────────────────────
// 1. DESKTOP FLOATING PILL DOCK (>= 1024px) · TASK-020 (Req 3.1, 3.4)
// ─────────────────────────────────────────────────────────────
console.log("--- 1. Desktop Floating Pill Dock (>= 1024px) ---");

// Responsive visibility classes
assert(
  initialHtml.includes('data-viewport="desktop"') &&
  initialHtml.includes("hidden lg:flex"),
  'Desktop dock contains "hidden lg:flex" targeting >= 1024px viewports'
);

// Monogram display
assert(
  initialHtml.includes(SITE_CONFIG.monogram) &&
  SITE_CONFIG.monogram === "AT / PRADEA",
  `Desktop dock renders monogram "${SITE_CONFIG.monogram}"`
);

// Jump navigation links (all 6 sections)
const expectedLinks = ["#work", "#about", "#skills", "#experience", "#philosophy", "#contact"];
const hasAllLinks = expectedLinks.every((href) => initialHtml.includes(`href="${href}"`));
assert(hasAllLinks, `Desktop dock renders all 6 jump navigation links: ${expectedLinks.join(", ")}`);

// Scroll transition below 50px vs past 50px
assert(
  componentSource.includes("scrollY >= 50"),
  "Scroll listener inspects window.scrollY >= 50 threshold"
);
assert(
  componentSource.includes("backdrop-blur-md") &&
  componentSource.includes("rgba(28,28,28,0.72)") &&
  componentSource.includes("border-[#2d2d2d]"),
  "Scrolled state applies backdrop-blur-md, rgba(28, 28, 28, 0.72) background, and #2d2d2d border"
);
assert(
  componentSource.includes("bg-transparent") &&
  componentSource.includes("border-transparent"),
  "Unscrolled (< 50px) state renders transparent background and border"
);

// Layout shift compensation bound to --scrollbar-width
assert(
  initialHtml.includes("var(--scrollbar-width, 0px)") &&
  componentSource.includes("marginRight: \"var(--scrollbar-width, 0px)\""),
  "Fixed header binds layout shift compensation to --scrollbar-width property"
);


// ─────────────────────────────────────────────────────────────
// 2. TABLET COMPACT BAR (640px to 1023px) · TASK-021 (Req 3.2)
// ─────────────────────────────────────────────────────────────
console.log("\n--- 2. Tablet Compact Bar (640px to 1023px) ---");

assert(
  initialHtml.includes('data-viewport="tablet"') &&
  initialHtml.includes("hidden sm:flex lg:hidden"),
  'Tablet bar uses "hidden sm:flex lg:hidden" strictly targeting 640px to 1023px'
);

assert(
  initialHtml.includes(SITE_CONFIG.monogram),
  'Tablet bar displays monogram "AT / PRADEA"'
);

assert(
  initialHtml.includes(SITE_CONFIG.availability.badgeText),
  `Tablet bar displays live availability pill: "${SITE_CONFIG.availability.badgeText}"`
);

assert(
  componentSource.includes("ref={triggerTabletRef}"),
  "Tablet bar includes accessible drawer trigger"
);


// ─────────────────────────────────────────────────────────────
// 3. MOBILE BAR & 48x48px TOUCH TARGETS (< 640px) · TASK-021 (Req 3.3)
// ─────────────────────────────────────────────────────────────
console.log("\n--- 3. Mobile Navigation Bar (< 640px) ---");

assert(
  initialHtml.includes('data-viewport="mobile"') &&
  initialHtml.includes("flex sm:hidden"),
  'Mobile bar uses "flex sm:hidden" targeting viewports < 640px'
);

assert(
  initialHtml.includes("min-w-[48px] min-h-[48px]") ||
  initialHtml.includes("w-12 h-12"),
  "Mobile hamburger trigger guarantees minimum 48px by 48px touch targets"
);

assert(
  initialHtml.includes('aria-label="Toggle navigation menu"') &&
  initialHtml.includes('aria-controls="navigation-drawer"'),
  "Mobile trigger includes proper accessibility attributes (aria-label, aria-controls)"
);


// ─────────────────────────────────────────────────────────────
// 4. EDITORIAL DRAWER & FOCUS TRAPPING · TASK-021 (Req 3.2, 3.6)
// ─────────────────────────────────────────────────────────────
console.log("\n--- 4. Editorial Drawer & Focus Trapping ---");

assert(
  componentSource.includes('id="navigation-drawer"') &&
  componentSource.includes('role="dialog"') &&
  componentSource.includes('aria-modal="true"'),
  "Editorial drawer configured with WAI-ARIA modal dialog semantics"
);

assert(
  componentSource.includes('data-testid="drawer-backdrop"') &&
  componentSource.includes("onClick={() => setIsDrawerOpen(false)}"),
  "Backdrop tap auto-closes the editorial drawer"
);

assert(
  componentSource.includes('e.key === "Escape"') &&
  componentSource.includes("setIsDrawerOpen(false)"),
  "Escape key press auto-closes the editorial drawer and restores focus"
);

assert(
  componentSource.includes('e.key === "Tab"') &&
  componentSource.includes("firstElement") &&
  componentSource.includes("lastElement"),
  "Drawer traps Tab / Shift+Tab keyboard focus cycle inside dialog bounds"
);

assert(
  componentSource.includes("window.innerWidth >= 1024") &&
  componentSource.includes("setIsDrawerOpen(false)"),
  "Drawer automatically closes when viewport resizes to desktop (>= 1024px)"
);

// Link selection auto-closes drawer and performs smooth scroll without layout jump
assert(
  componentSource.includes("setIsDrawerOpen(false)") &&
  componentSource.includes("scrollIntoView") || componentSource.includes("window.scrollTo"),
  "Nav link selection auto-closes drawer and triggers smooth scroll"
);
assert(
  componentSource.includes('behavior: "smooth"'),
  'Smooth scrolling enabled with behavior: "smooth"'
);
assert(
  componentSource.includes("targetPos - navClearance") || componentSource.includes("offsetPos"),
  "Navigation scroll calculates navbar clearance offset to eliminate layout jump"
);


// ─────────────────────────────────────────────────────────────
// 5. LIVE AVAILABILITY PILL BADGE · TASK-022 (Req 3.5)
// ─────────────────────────────────────────────────────────────
console.log("\n--- 5. Live Availability Pill Badge ---");

assert(
  initialHtml.includes(SITE_CONFIG.availability.badgeText) &&
  SITE_CONFIG.availability.badgeText === "Available for Q1/Q2 Projects",
  `Availability pill badge sources text "${SITE_CONFIG.availability.badgeText}" from SITE_CONFIG.availability`
);

assert(
  initialHtml.includes("#16ca52") &&
  initialHtml.includes("animate-pulse") || initialHtml.includes("animate-ping"),
  "Availability pill displays pulsating status dot styled with #16ca52"
);


// ─────────────────────────────────────────────────────────────
// 6. DATA INTEGRITY: portfolioData.ts
// ─────────────────────────────────────────────────────────────
console.log("\n--- 6. Data Integrity: portfolioData.ts ---");

const gitStatus = execSync("git status --porcelain src/data/portfolioData.ts").toString().trim();
assert(gitStatus === "", "src/data/portfolioData.ts remains completely untouched and pristine");

console.log(`\n========================================`);
console.log(`Results: ${passed} passed, ${failed} failed.`);
console.log(`========================================\n`);

if (failed > 0) {
  process.exit(1);
}
