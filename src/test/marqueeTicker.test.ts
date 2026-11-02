/**
 * Unit and Regression Tests for MarqueeTicker (TASK-129, TASK-130, TASK-131, TASK-132, TASK-133)
 * Verifies Editorial Styling, Container & Edge Masks, Typography & Dividers,
 * Centralized Marquee Pause (Hover + Focus), and Accessible Reduced Motion.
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

  // 3. Sourcing tools and capabilities from portfolioData.ts (Single Source of Truth)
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

  // 4. TASK-130 / Req 2.1, 2.2, 2.4, 10.1, 10.3: Ticker container & edge masks
  assert(
    componentSrc.includes("bg-surface-card") && componentSrc.includes("border-y border-border-subtle"),
    "Ticker container styled with bg-surface-card (#1c1c1c) bounded by border-y border-border-subtle (#2d2d2d)"
  );
  assert(
    componentSrc.includes("from-surface-canvas to-transparent"),
    "Lateral edge masks blend smoothly into canvas #141414 via 'from-surface-canvas to-transparent'"
  );
  assert(
    componentSrc.includes("pointer-events-none"),
    "Lateral edge masks have pointer-events-none to prevent blocking ticker interaction"
  );

  // 5. TASK-131 / Req 2.5, 2.6, 10.2, 10.5: Ticker typography & geometric dividers
  assert(
    componentSrc.includes("text-xs uppercase tracking-[0.25em] text-text-muted"),
    "Item labels styled with uppercase tracking typography in text-text-muted (#8a8a8a)"
  );
  assert(
    componentSrc.includes("hover:text-text-primary"),
    "Item labels transition to text-text-primary (#dedede) on hover"
  );
  assert(
    componentSrc.includes("font-sans"),
    "Item labels use Plus Jakarta Sans typography via 'font-sans'"
  );
  assert(
    componentSrc.includes("✦") && componentSrc.includes("◈"),
    "Geometric dividers (✦, ◈) present in MarqueeTicker"
  );
  assert(
    componentSrc.includes("text-accent-gold") || componentSrc.includes("#ffdd1a"),
    "Geometric divider styled with text-accent-gold (#ffdd1a)"
  );
  assert(
    componentSrc.includes("#707070"),
    "Geometric divider styled with muted neutral #707070"
  );

  // 6. Responsive container height (56px desktop, 40px–52px mobile)
  // h-12 = 48px (within 40px-52px mobile), sm:h-14 = 56px (exact 56px desktop)
  assert(
    componentSrc.includes("h-12") && componentSrc.includes("sm:h-14"),
    "Responsive container height implemented (h-12 = 48px mobile, sm:h-14 = 56px desktop)"
  );

  // 7. Smooth continuous horizontal CSS X-axis translation
  assert(
    componentSrc.includes("marquee-track"),
    "Marquee track element uses 'marquee-track' class"
  );

  // Read globals.css to check CSS animation keyframes and centralized rules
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

  // 8. TASK-132 / Req 10.4, 10.6: Centralized marquee hover-pause and focus-pause rules
  assert(
    cssSrc.includes("@media (hover: hover) and (pointer: fine)"),
    "globals.css configures hover pause specifically for fine-pointer devices"
  );
  assert(
    cssSrc.includes("animation-play-state: paused"),
    "globals.css pauses marquee on hover"
  );
  assert(
    cssSrc.includes(".marquee-track:focus-within") ||
      cssSrc.includes(".marquee-container:focus-within") ||
      cssSrc.includes(".marquee-container:focus"),
    "globals.css binds marquee track to pause on focus-within / focus"
  );
  assert(
    componentSrc.includes("hover:[animation-play-state:paused]") ||
      componentSrc.includes("group-hover:[animation-play-state:paused]"),
    "MarqueeTicker applies hover pause utility classes"
  );
  assert(
    componentSrc.includes("focus-within:[animation-play-state:paused]"),
    "MarqueeTicker applies focus-within pause utility class"
  );

  // 9. TASK-132 / Req 10.4, 10.6: Reduced-motion overrides (WCAG 2.1 SC 2.2.2)
  assert(
    cssSrc.includes("@media (prefers-reduced-motion: reduce)"),
    "globals.css specifies prefers-reduced-motion: reduce override"
  );
  assert(
    cssSrc.includes("animation: none !important"),
    "globals.css suppresses continuous translation under reduced motion"
  );
  assert(
    cssSrc.includes("animation-play-state: paused !important"),
    "globals.css ensures animation-play-state is paused under reduced motion"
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

  // 10. Accessibility (a11y) container landmarks and focusability
  assert(
    componentSrc.includes('role="region"') && componentSrc.includes("aria-label="),
    "MarqueeTicker provides accessible region role and descriptive aria-label"
  );
  assert(
    componentSrc.includes("tabIndex={0}"),
    "MarqueeTicker is keyboard focusable via tabIndex={0} to allow keyboard users to pause"
  );

  console.log("=== All MarqueeTicker Tests Passed Successfully! ===");
}

// Run immediately when executed directly
runMarqueeTickerTests();
