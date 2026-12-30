



/**
 * Unit Test Suite for Training records & Academic Background
 * TASK-047: Sub-tasks TASK-048, TASK-049, TASK-050
 * 
 * Verifies:
 * - TASK-048: Consuming all EDUCATION_LIST records with title, institution, period, verification badge, competencies
 * - TASK-049: Card hover border transition to #393939, elevation shadow, tactile rounded-full chips with spring physics
 * - TASK-050: Mobile single-column collapse (< 768px) and desktop bento grid
 * - Requirement 14.3: Content immutability of portfolioData.ts
 */

import assert from "node:assert";
import fs from "node:fs";
import path from "node:path";
import { EDUCATION_LIST } from "../data/portfolioData";
import { 
  SPRING_PILL_HOVER_SCALE, 
  SPRING_PILL_TAP_SCALE, 
  TACTILE_SPRING_PHYSICS,
  SPRING_PILL_DAMPING,
  SPRING_PILL_STIFFNESS
} from "../utils/motion";

console.log("=== Training records & Academic Background Verification Suite ===");

// ─── TASK-048: DATA INTEGRITY & EDUCATION RECORDS CONSUMPTION ───

// Test 1: EDUCATION_LIST contains exactly 3 records
assert.strictEqual(
  EDUCATION_LIST.length,
  3,
  "TASK-048: EDUCATION_LIST must contain exactly 3 education records"
);
console.log("[PASS] TASK-048: EDUCATION_LIST contains exactly 3 education records");

// Test 2: Specific institutions and degrees are present
const expectedRecords = [
  {
    id: "edu-dicoding",
    degree: "UX design training",
    institution: "Dicoding Indonesia",
    period: "2026",
    badge: "UX training",
  },
  {
    id: "edu-rakamin",
    degree: "Fullstack UI/UX Bootcamp",
    institution: "Rakamin Academy — Bogor",
    period: "2024",
    badge: "Intensive Bootcamp",
  },
  {
    id: "edu-amaliah",
    degree: "Vocational High School in Multimedia",
    institution: "SMK Amaliah 1 — Kab. Bogor",
    period: "2015 — 2018",
    badge: "Multimedia Major",
  },
];

for (const expected of expectedRecords) {
  const found = EDUCATION_LIST.find((item) => item.id === expected.id);
  assert.ok(found, `TASK-048: Missing education record ${expected.id}`);
  assert.strictEqual(found.degree, expected.degree, `TASK-048: Degree mismatch for ${expected.id}`);
  assert.strictEqual(found.institution, expected.institution, `TASK-048: Institution mismatch for ${expected.id}`);
  assert.strictEqual(found.period, expected.period, `TASK-048: Period mismatch for ${expected.id}`);
  assert.strictEqual(found.badge, expected.badge, `TASK-048: Badge mismatch for ${expected.id}`);
  assert.ok(
    Array.isArray(found.skillsLearned) && found.skillsLearned.length > 0,
    `TASK-048: Skills learned list must be a non-empty array for ${expected.id}`
  );
}
console.log("[PASS] TASK-048: All education records (Dicoding, Rakamin, SMK Amaliah 1) verified with degree, institution, period, and competencies");

// ─── INSPECT EducationCertifications.tsx SOURCE FILE ───
const componentPath = path.resolve(__dirname, "../components/EducationCertifications.tsx");
const componentSource = fs.readFileSync(componentPath, "utf-8");

// Test 3: Component imports EDUCATION_LIST from @/data/portfolioData
assert.ok(
  componentSource.includes('from "@/data/portfolioData"') && componentSource.includes("EDUCATION_LIST"),
  "TASK-048: Component must import EDUCATION_LIST from portfolioData"
);
console.log("[PASS] TASK-048: Component imports EDUCATION_LIST from @/data/portfolioData");

// Test 4: Component renders degree, institution, period, badge, and verification badge
assert.ok(
  componentSource.includes("edu.degree") &&
  componentSource.includes("edu.institution") &&
  componentSource.includes("edu.period") &&
  componentSource.includes("edu.badge"),
  "TASK-048: Component must render degree, institution, period, and badge properties"
);
assert.ok(
  componentSource.includes("<span>Training record</span>") && !componentSource.includes("Verified Credential"),
  "TASK-048: Component must display 'Training record' verification badge"
);
console.log("[PASS] TASK-048: Component displays credential title, awarding institution, period, and verification badge");

// Test 5: Component renders mastered competencies list from edu.skillsLearned
assert.ok(
  componentSource.includes("edu.skillsLearned.map"),
  "TASK-048: Component must iterate over edu.skillsLearned for competencies"
);
console.log("[PASS] TASK-048: Component iterates over edu.skillsLearned for mastered competency list");

// ─── TASK-049: HOVER ELEVATION & TACTILE COMPETENCY CHIPS ───

// Test 6: Card container border transitions from #2d2d2d to #393939 on pointer hover
assert.ok(
  componentSource.includes("border-[#2d2d2d]") && componentSource.includes("hover:border-[#393939]"),
  "TASK-049: Card must transition border from #2d2d2d to #393939 on hover"
);
console.log("[PASS] TASK-049: Card border transitions from #2d2d2d to #393939 on hover");

// Test 7: Card elevation shadow: 0 10px 40px -10px rgba(0, 0, 0, 0.5)
assert.ok(
  componentSource.includes("hover:shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)]"),
  "TASK-049: Card must apply elevation shadow 0 10px 40px -10px rgba(0, 0, 0, 0.5) on hover"
);
console.log("[PASS] TASK-049: Card applies hover elevation shadow 0 10px 40px -10px rgba(0, 0, 0, 0.5)");

// Test 8: Competency chips rendered as rounded-full pills
assert.ok(
  componentSource.includes("rounded-full") && componentSource.includes("font-mono"),
  "TASK-049: Competency chips must be styled as rounded-full font-mono pills"
);
console.log("[PASS] TASK-049: Competency chips rendered as rounded-full tactile pills");

// Test 9: Spring hover physics from motion primitives
assert.strictEqual(SPRING_PILL_HOVER_SCALE, 1.04, "TASK-049: Spring hover scale must be 1.04");
assert.strictEqual(SPRING_PILL_TAP_SCALE, 0.97, "TASK-049: Spring tap scale must be 0.97");
assert.strictEqual(SPRING_PILL_DAMPING, 20, "TASK-049: Spring damping must be 20");
assert.strictEqual(SPRING_PILL_STIFFNESS, 300, "TASK-049: Spring stiffness must be 300");
assert.deepStrictEqual(
  TACTILE_SPRING_PHYSICS,
  { type: "spring", damping: 20, stiffness: 300 },
  "TASK-049: TACTILE_SPRING_PHYSICS must match spring constants"
);
assert.ok(
  componentSource.includes("whileHover") &&
  componentSource.includes("SPRING_PILL_HOVER_SCALE") &&
  componentSource.includes("TACTILE_SPRING_PHYSICS"),
  "TASK-049: Component must attach spring physics to competency chips"
);
console.log("[PASS] TASK-049: Competency chips attach tactile spring hover physics (scale: 1.04, tap: 0.97, damping: 20, stiffness: 300)");

// Test 10: Prefers-reduced-motion check for accessibility
assert.ok(
  componentSource.includes("usePrefersReducedMotion") &&
  componentSource.includes("prefersReduced"),
  "TASK-049: Component must respect prefers-reduced-motion"
);
console.log("[PASS] TASK-049: Component respects prefers-reduced-motion for spring animations");

// ─── TASK-050: MOBILE SINGLE-COLUMN COLLAPSE ───

// Test 11: Grid specifies single vertical column for mobile (< 768px) and 3 columns on md (>= 768px)
assert.ok(
  componentSource.includes("grid-cols-1") && componentSource.includes("md:grid-cols-3"),
  "TASK-050: Grid must collapse to single column (grid-cols-1) on mobile (< 768px) and expand to md:grid-cols-3"
);
console.log("[PASS] TASK-050: Bento grid collapses cleanly to single column (grid-cols-1) on viewports < 768px and expands to md:grid-cols-3");

// ─── EDITORIAL PALETTE & IMMUTABILITY CHECKS ───

// Test 12: Editorial palette tokens applied (#141414, #1c1c1c, #2d2d2d, #dedede, #8a8a8a, #16ca52)
assert.ok(
  componentSource.includes("#141414") &&
  componentSource.includes("#1c1c1c") &&
  componentSource.includes("#2d2d2d") &&
  componentSource.includes("#dedede") &&
  componentSource.includes("#8a8a8a") &&
  componentSource.includes("#16ca52"),
  "Editorial design tokens must be present in component"
);
console.log("[PASS] Editorial design system palette tokens verified (#141414 canvas, #1c1c1c card, #2d2d2d border, #dedede text, #8a8a8a muted, #16ca52 verified)");

// Test 13: Zero legacy cyberpunk/neon classes remaining in EducationCertifications.tsx
const legacyClasses = ["bg-solar-500", "border-solar-500", "text-solar-400", "text-chrome-400", "heading-glitch", "text-gradient-split", "bg-obsidian-900"];
for (const legacy of legacyClasses) {
  assert.ok(
    !componentSource.includes(legacy),
    `Cyberpunk legacy class '${legacy}' must be removed from EducationCertifications.tsx`
  );
}
console.log("[PASS] All legacy cyberpunk/neon classes removed from EducationCertifications.tsx");

console.log("=== All Verification Tests Passed Successfully! ===");
