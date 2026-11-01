/**
 * Unit and Regression Tests for DesignPhilosophy (TASK-051, TASK-052, TASK-053, TASK-054)
 * Verifies Tier A 4 Core Design Pillars, Tier B 4-Stage UX Lifecycle, and Header Philosophy Quote.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DESIGN_PRINCIPLES, PERSONAL_INFO } from "../data/portfolioData.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function assert(condition: boolean, message: string) {
  if (!condition) {
    throw new Error(`[FAIL] ${message}`);
  }
  console.log(`[PASS] ${message}`);
}

export function runDesignPhilosophyTests() {
  console.log("=== Running DesignPhilosophy Verification Suite ===");

  // 1. Data Integrity: portfolioData.ts must remain pristine
  assert(
    Array.isArray(DESIGN_PRINCIPLES) && DESIGN_PRINCIPLES.length === 4,
    "portfolioData.ts exports exactly 4 DESIGN_PRINCIPLES"
  );

  const expectedPillars = [
    { num: "01", title: "Empathy-First Problem Solving" },
    { num: "02", title: "Atomic & Scalable Token Systems" },
    { num: "03", title: "Conversion-Oriented Aesthetics" },
    { num: "04", title: "Kinetic & Tactile Feedback" },
  ];

  expectedPillars.forEach((expected, i) => {
    assert(
      DESIGN_PRINCIPLES[i].num === expected.num,
      `DESIGN_PRINCIPLES[${i}] has number '${expected.num}'`
    );
    assert(
      DESIGN_PRINCIPLES[i].title === expected.title,
      `DESIGN_PRINCIPLES[${i}] has title '${expected.title}'`
    );
    assert(
      typeof DESIGN_PRINCIPLES[i].description === "string" &&
        DESIGN_PRINCIPLES[i].description.length > 20,
      `DESIGN_PRINCIPLES[${i}] has valid description`
    );
  });

  assert(
    typeof PERSONAL_INFO.philosophy === "string" &&
      PERSONAL_INFO.philosophy.includes("bridge the sweet spot"),
    "PERSONAL_INFO.philosophy is intact and non-empty"
  );

  // 2. Read DesignPhilosophy.tsx source file to verify implementation
  const componentPath = path.resolve(__dirname, "../components/DesignPhilosophy.tsx");
  assert(fs.existsSync(componentPath), "DesignPhilosophy.tsx exists");
  const source = fs.readFileSync(componentPath, "utf-8");

  // 3. TASK-052: Tier A 4 Core Design Pillars with oversized numerals
  assert(
    source.includes("grid-cols-1") &&
      source.includes("sm:grid-cols-2") &&
      source.includes("lg:grid-cols-4"),
    "Tier A grid implements responsive 4-col desktop, 2-col tablet, 1-col mobile layout"
  );

  assert(
    source.includes("text-[#393939]") &&
      (source.includes("group-hover:text-[#dedede]") || source.includes("hover:text-[#dedede]") ||
       source.includes("group-hover:text-[#ffdd1a]") || source.includes("hover:text-[#ffdd1a]")),
    "Oversized numerals (01-04) are styled in #393939 with hover elevating to #dedede or #ffdd1a"
  );

  assert(
    source.includes("DESIGN_PRINCIPLES.map"),
    "DesignPhilosophy maps over DESIGN_PRINCIPLES from portfolioData.ts"
  );

  // 4. TASK-053: Tier B 4-Stage End-to-End Product Design Lifecycle framework
  assert(
    source.includes("LIFECYCLE_STAGES") || source.includes("Compass"),
    "Presentation constants are encapsulated locally in DesignPhilosophy.tsx"
  );

  const stageKeywords = [
    "Discover & Heuristics",
    "Information Architecture",
    "High-Fidelity & Motion",
    "Validation & Handoff",
  ];
  stageKeywords.forEach((stage) => {
    assert(source.includes(stage), `Lifecycle stage '${stage}' is rendered`);
  });

  const workflowIcons = ["Compass", "Workflow", "Sparkles", "CheckCircle2"];
  workflowIcons.forEach((icon) => {
    assert(source.includes(icon), `Workflow icon '${icon}' is imported and used`);
  });

  assert(
    source.includes("bg-[#1c1c1c]") && source.includes("border-[#2d2d2d]"),
    "Tier B 4-stage lifecycle is rendered within a dedicated bento container with editorial borders"
  );

  // 5. TASK-054: Embed philosophy quotation header and badge
  assert(
    source.includes("PERSONAL_INFO.philosophy"),
    "Philosophy quote from PERSONAL_INFO.philosophy is rendered in header"
  );

  assert(
    source.includes("border-[#2d2d2d]") && source.includes("text-[#8a8a8a]"),
    "Editorial pill badge is styled with #2d2d2d border and #8a8a8a typography"
  );

  // 6. Editorial Design System Hygiene: No legacy glitch/neon artifacts
  assert(!source.includes("heading-glitch"), "Legacy heading-glitch styling has been removed");
  assert(!source.includes("text-gradient-split"), "Legacy text-gradient-split has been removed");
  assert(!source.includes("bg-obsidian-950"), "Legacy obsidian colors have been migrated to editorial tokens");

  console.log("=== All DesignPhilosophy Tests Passed Successfully! ===");
}

// Run when called directly
runDesignPhilosophyTests();
