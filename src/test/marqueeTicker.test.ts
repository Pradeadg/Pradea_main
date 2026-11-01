/**
 * Unit and Regression Tests for MarqueeTicker (TASK-024, TASK-025, TASK-026, TASK-027)
 * Verifies Editorial Typography, Subtle Delimiters, Responsive Heights,
 * Continuous Translation, Pause-on-Hover Physics, and Reduced-Motion Overrides.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
// @ts-ignore TS5097: Node native runner requires .ts extension for ESM resolution
import { TOOL_STACK, SKILL_CATEGORIES } from "../data/portfolioData.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function assert(condition: boolean, message: string) {
  if (!condition) {
    throw new Error(`[FAIL] ${message}`);
  }
  console.log(`[PASS] ${message}`);
}

export function runMarqueeTickerTests() {
  console.log("=== Running MarqueeTicker Verification Suite ===");

  // 1. Data Integrity: portfolioData.ts must remain pristine
  assert(Array.isArray(TOOL_STACK) && TOOL_STACK.length > 0, "TOOL_STACK exists and has items");
  assert(
    Array.isArray(SKILL_CATEGORIES) && SKILL_CATEGORIES.length > 0,
    "SKILL_CATEGORIES exists and has items"
  );

  // 2. Read MarqueeTicker.tsx source file
  const componentPath = path.resolve(__dirname, "../components/MarqueeTicker.tsx");
  assert(fs.existsSync(componentPath), "MarqueeTicker.tsx exists");
  const componentSrc = fs.readFileSync(componentPath, "utf8");

  // 3. TASK-025 / Req 5.1: Sourcing tools and capabilities from portfolioData.ts
  assert(
    componentSrc.includes("TOOL_STACK") && componentSrc.includes("SKILL_CATEGORIES"),
    "MarqueeTicker imports TOOL_STACK and SKILL_CATEGORIES from portfolioData"
  );
  assert(
    !componentSrc.includes('"Deep Learning"') &&
      !componentSrc.includes('"LLM Integration"') &&
      !componentSrc.includes('"Vibe Coding"') &&
      !componentSrc.includes('"Neural UX"'),
    "Legacy ungrounded AI buzzwords removed from MarqueeTicker"
  );

  // 4. TASK-025 / Req 5.1: Plus Jakarta Sans uppercase tracking-widest typography
  assert(
    componentSrc.includes("text-xs uppercase tracking-[0.25em] text-text-muted"),
    "Item labels formatted with 'text-xs uppercase tracking-[0.25em] text-text-muted'"
  );
  assert(
    componentSrc.includes("font-sans"),
    "Item labels use Plus Jakarta Sans typography via 'font-sans'"
  );

  // 5. TASK-025 / Req 5.4: Geometric dot or asterisk separators styled in #ffdd1a or #2d2d2d
  assert(
    (componentSrc.includes("✦") || componentSrc.includes("*")) &&
      (componentSrc.includes("•") || componentSrc.includes("●")),
    "Geometric asterisk (✦/*) and dot (•/●) separators present"
  );
  assert(
    componentSrc.includes("#ffdd1a") && componentSrc.includes("#2d2d2d"),
    "Delimiters explicitly styled in editorial accent-gold (#ffdd1a) and hairline border (#2d2d2d)"
  );
  assert(
    componentSrc.includes("text-accent-gold") && componentSrc.includes("text-border-subtle"),
    "Delimiters use design system tokens text-accent-gold and text-border-subtle"
  );

  // 6. TASK-026 / Req 5.2 & 5.5: Responsive container height (56px desktop, 40px–52px mobile)
  // h-12 = 48px (within 40px-52px), sm:h-14 = 56px (exact 56px desktop)
  assert(
    componentSrc.includes("h-12") && componentSrc.includes("sm:h-14"),
    "Responsive container height implemented (h-12 = 48px mobile [40px-52px range], sm:h-14 = 56px desktop)"
  );

  // 7. TASK-026 / Req 5.2: Smooth continuous horizontal CSS X-axis translation
  assert(
    componentSrc.includes("marquee-track"),
    "Marquee track element uses 'marquee-track' class"
  );

  // Read globals.css to check CSS animation keyframes
  const cssPath = path.resolve(__dirname, "../app/globals.css");
  assert(fs.existsSync(cssPath), "globals.css exists");
  const cssSrc = fs.readFileSync(cssPath, "utf8");

  assert(
    cssSrc.includes("@keyframes marquee-scroll"),
    "globals.css defines marquee-scroll animation"
  );
  assert(
    cssSrc.includes("translate3d") || cssSrc.includes("translateX"),
    "globals.css implements GPU-accelerated horizontal translation"
  );
  assert(
    cssSrc.includes("will-change: transform"),
    "globals.css declares will-change: transform for 60fps compositor performance"
  );

  // 8. TASK-026 / Req 5.3: Pause on pointer hover for fine-pointer devices
  assert(
    cssSrc.includes("@media (hover: hover) and (pointer: fine)"),
    "globals.css configures hover pause specifically for fine-pointer devices"
  );
  assert(
    cssSrc.includes("animation-play-state: paused"),
    "globals.css pauses marquee on hover"
  );
  assert(
    componentSrc.includes("hover:[animation-play-state:paused]") ||
      componentSrc.includes("group-hover:[animation-play-state:paused]"),
    "MarqueeTicker applies hover pause utility classes"
  );

  // 9. TASK-027 / Req 2.5: Reduced-motion override
  assert(
    cssSrc.includes("@media (prefers-reduced-motion: reduce)"),
    "globals.css specifies prefers-reduced-motion: reduce override"
  );
  assert(
    cssSrc.includes("animation: none !important"),
    "globals.css suppresses continuous translation under reduced motion"
  );
  assert(
    componentSrc.includes("motion-reduce:animate-none") &&
      componentSrc.includes("motion-reduce:transform-none"),
    "MarqueeTicker suppresses animation with Tailwind motion-reduce variants"
  );
  assert(
    componentSrc.includes("motion-reduce:overflow-x-auto") ||
      componentSrc.includes("motion-reduce:flex-wrap"),
    "MarqueeTicker provides static wrapped or horizontal scrollable layout under reduced motion"
  );
  assert(
    componentSrc.includes("motion-reduce:hidden"),
    "MarqueeTicker hides duplicated loop tracks under reduced motion to prevent redundant repetitions"
  );

  console.log("=== All MarqueeTicker Tests Passed Successfully! ===");
}

// Run immediately when executed directly
runMarqueeTickerTests();
