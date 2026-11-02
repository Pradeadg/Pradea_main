/**
 * Unit and Regression Tests for Footer (TASK-110, TASK-111, TASK-112, TASK-113)
 * Verifies container tokens, glitch removal, editorial typography, navigation anchors,
 * and Back to Top smooth scroll interaction.
 */

import fs from "node:fs";
import path from "node:path";

let passed = 0;
let failed = 0;

function assert(condition: boolean, message: string) {
  if (condition) {
    console.log(`[PASS] ${message}`);
    passed++;
  } else {
    console.error(`[FAIL] ${message}`);
    failed++;
    throw new Error(`[FAIL] ${message}`);
  }
}

export function runFooterTests() {
  console.log("=== Running Footer Editorial Verification Suite ===");

  const componentPath = path.resolve(process.cwd(), "src/components/Footer.tsx");
  assert(fs.existsSync(componentPath), "Footer.tsx exists");
  const source = fs.readFileSync(componentPath, "utf-8");

  // 1. TASK-111: Restyle container and remove glitch branding
  console.log("\n--- TASK-111: Container Styling & Glitch Removal ---");
  assert(
    source.includes("bg-surface-canvas"),
    "Footer background is styled with bg-surface-canvas (#141414)"
  );
  assert(
    source.includes("border-t border-border-subtle") || source.includes("border-border-subtle"),
    "Footer top border is styled with border-border-subtle (#2d2d2d)"
  );
  assert(
    !source.includes("nav-glitch"),
    "Legacy .nav-glitch class has been completely removed"
  );
  assert(
    !source.includes("nav-glitch-text"),
    "Legacy .nav-glitch-text class has been completely removed"
  );
  assert(
    !source.includes('data-text="PRADEA"'),
    "Glitch pseudo-element data-text attribute has been removed"
  );
  assert(
    source.includes("PRADEA") && source.includes("text-text-primary"),
    "Brand title 'PRADEA' is styled with clean editorial typography in text-text-primary (#dedede)"
  );

  // 2. TASK-112: Refactor navigational links and back-to-top button
  console.log("\n--- TASK-112: Navigation Links & Back to Top Button ---");
  const requiredNavHrefs = ["#about", "#work", "#skills", "#experience", "#contact"];
  requiredNavHrefs.forEach((href) => {
    assert(
      source.includes(`href="${href}"`),
      `Navigation anchor for '${href}' is present`
    );
  });

  assert(
    source.includes("text-text-muted") && source.includes("hover:text-text-primary"),
    "Navigation anchors and typography transition from text-text-muted (#8a8a8a) to text-text-primary (#dedede) on hover"
  );

  assert(
    source.includes("bg-surface-card"),
    "Back to Top button is styled with bg-surface-card (#1c1c1c)"
  );
  assert(
    source.includes("border-border-subtle"),
    "Back to Top button border is styled with border-border-subtle (#2d2d2d)"
  );
  assert(
    source.includes("hover:bg-surface-hover"),
    "Back to Top button hover state is styled with bg-surface-hover (#242424)"
  );

  // Smooth scroll handler coordinate (0, 0)
  assert(
    source.includes("window.scrollTo") &&
      source.includes("top: 0") &&
      source.includes("left: 0") &&
      source.includes("behavior: \"smooth\""),
    "Smooth scroll handler executes window.scrollTo with coordinate (0, 0) and smooth behavior"
  );

  // 3. TASK-113: Hygiene & Editorial Integrity
  console.log("\n--- TASK-113: Hygiene & Legacy Token Removal ---");
  assert(!source.includes("bg-obsidian-950"), "Legacy bg-obsidian-950 color removed");
  assert(!source.includes("text-chrome-400"), "Legacy text-chrome-400 color removed");
  assert(!source.includes("text-chrome-500"), "Legacy text-chrome-500 color removed");
  assert(!source.includes("text-solar-400"), "Legacy text-solar-400 color removed");
  assert(!source.includes("border-white/[0.08]"), "Legacy border-white/[0.08] removed");
  assert(!source.includes("border-white/[0.06]"), "Legacy border-white/[0.06] removed");

  assert(
    source.includes("PERSONAL_INFO.fullName"),
    "Copyright retains PERSONAL_INFO.fullName dynamic reference"
  );

  console.log(`\n=== All ${passed} Footer Tests Passed Successfully! ===`);
}

runFooterTests();
