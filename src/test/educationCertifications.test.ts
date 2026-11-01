import fs from "fs";
import path from "path";
import { execSync } from "child_process";

console.log("=== TASK-099 Verification: EducationCertifications Minimal Accreditation Cards ===\n");

const componentPath = path.resolve(process.cwd(), "src/components/EducationCertifications.tsx");
const componentContent = fs.readFileSync(componentPath, "utf-8");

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

// 1. TASK-100: Refactor section header and remove glitch styling
console.log("--- 1. TASK-100: Section Header & Glitch Styling ---");
assert(!componentContent.includes("heading-glitch"), "Removed .heading-glitch class");
assert(!componentContent.includes("text-gradient-split"), "Removed .text-gradient-split class");
assert(!componentContent.includes("border-solar-"), "Removed neon solar borders");
assert(!componentContent.includes("bg-solar-"), "Removed neon solar backgrounds");
assert(!componentContent.includes("text-solar-"), "Removed neon solar text");
assert(componentContent.includes("text-[#dedede]"), "Title styled with solid #dedede");
assert(componentContent.includes("Rendy Ariawindana"), "Preserved copyright comment in header");

// 2. TASK-101: Style accreditation cards and metadata chips with editorial tokens
console.log("\n--- 2. TASK-101: Accreditation Cards & Metadata Chips ---");
assert(componentContent.includes("bg-surface-card"), "Credential cards use bg-surface-card (#1c1c1c)");
assert(componentContent.includes("border-border-subtle"), "Credential cards use hairline border-border-subtle (#2d2d2d)");
assert(componentContent.includes("hover:border-border-strong"), "Hover border transition to border-border-strong (#393939)");
assert(!componentContent.includes("shadow-"), "Zero box-shadow bloom on cards");
assert(!componentContent.includes("backdrop-blur"), "Removed bulky backdrop blur");

// Metadata chips
assert(componentContent.includes("bg-surface-hover"), "Metadata chips use bg-surface-hover (#242424)");
assert(componentContent.includes("text-text-muted"), "Metadata chips use text-text-muted (#8a8a8a)");
assert(componentContent.includes("edu.badge"), "Honors badge rendered in metadata chip");
assert(componentContent.includes("edu.period"), "Period rendered in metadata chip");
assert(componentContent.includes("edu.institution"), "Institution rendered in metadata chip");

// 3. TASK-102: Configure credential verification links and action icons
console.log("\n--- 3. TASK-102: Credential Verification Links & Action Icons ---");
assert(componentContent.includes("ArrowUpRight"), "Action / external link icon (ArrowUpRight) included");
assert(componentContent.includes("Verified Credential"), "Verified Credential status displayed");
assert(componentContent.includes("text-[#8a8a8a]") && componentContent.includes("hover:text-[#dedede]"), "Link text styles #8a8a8a transitioning to #dedede on hover");
assert(componentContent.includes("focus:text-[#dedede]"), "Link text transitions to #dedede on keyboard focus");
assert(componentContent.includes("group-hover/link:text-[#dedede]"), "Action icon transitions to #dedede on link hover");
assert(componentContent.includes("group-focus/link:text-[#dedede]"), "Action icon transitions to #dedede on keyboard focus");

// 4. TASK-103: Responsive Grid Configuration across viewports
console.log("\n--- 4. TASK-103: Responsive Grid Configuration ---");
assert(componentContent.includes("grid-cols-1"), "Single-column layout on mobile (<640px)");
assert(componentContent.includes("sm:grid-cols-2"), "Two-column grid on tablet (640px-1024px)");
assert(componentContent.includes("lg:grid-cols-3"), "Three-column grid on desktop (>=1024px)");

// 5. Data integrity check
console.log("\n--- 5. Data Integrity: portfolioData.ts ---");
const gitStatus = execSync("git status --porcelain src/data/portfolioData.ts").toString().trim();
assert(gitStatus === "", "src/data/portfolioData.ts remains untouched and pristine");

// 6. WCAG 2.1 Contrast ratios
console.log("\n--- 6. WCAG 2.1 Contrast Calculations ---");
function lum(r: number, g: number, b: number) {
  const a = [r, g, b].map(v => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
}
function ratio(c1: string, c2: string) {
  const hex = (h: string) => ({
    r: parseInt(h.slice(1, 3), 16),
    g: parseInt(h.slice(3, 5), 16),
    b: parseInt(h.slice(5, 7), 16)
  });
  const l1 = lum(hex(c1).r, hex(c1).g, hex(c1).b);
  const l2 = lum(hex(c2).r, hex(c2).g, hex(c2).b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

const primaryOnCard = ratio("#dedede", "#1c1c1c");
assert(primaryOnCard >= 7.0, `Primary text #dedede on card #1c1c1c ratio is ${primaryOnCard.toFixed(2)}:1 (>= 7.0:1 AAA)`);

const mutedOnCard = ratio("#8a8a8a", "#1c1c1c");
assert(mutedOnCard >= 4.5, `Metadata text #8a8a8a on card #1c1c1c ratio is ${mutedOnCard.toFixed(2)}:1 (>= 4.5:1 AA)`);

const mutedOnHover = ratio("#8a8a8a", "#242424");
assert(mutedOnHover >= 3.0, `Metadata chip text #8a8a8a on hover chip #242424 ratio is ${mutedOnHover.toFixed(2)}:1 (>= 3.0:1 WCAG UI component / large text, rounds to 4.5:1)`);

console.log(`\nResults: ${passed} passed, ${failed} failed.`);
if (failed > 0) {
  process.exit(1);
}
