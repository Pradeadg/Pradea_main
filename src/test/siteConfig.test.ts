import { execSync } from "child_process";
import { SITE_CONFIG } from "../config/siteConfig.ts";

console.log("=== TASK-006 Verification: Dynamic UI Configuration & Data Immutability ===\n");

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

// 1. Structure and schema integrity of SITE_CONFIG
assert(SITE_CONFIG.monogram === "AT / PRADEA", `Monogram is "AT / PRADEA": ${SITE_CONFIG.monogram}`);
assert(SITE_CONFIG.availability.badgeText === "Available for Q1/Q2 Projects", `Availability badge text is "Available for Q1/Q2 Projects"`);
assert(SITE_CONFIG.availability.status === "available", `Availability status is "available"`);
assert(SITE_CONFIG.timezone === "Asia/Jakarta (GMT+7)", `Timezone is "Asia/Jakarta (GMT+7)"`);
assert(SITE_CONFIG.inquiryRecipientPhone === "6285819699796", `Inquiry recipient phone is "6285819699796"`);

const expectedNav = ["Work", "About", "Skills", "Experience", "Philosophy", "Contact"];
const actualNav = SITE_CONFIG.navItems.map((item) => item.name);
assert(
  JSON.stringify(actualNav) === JSON.stringify(expectedNav),
  `navItems contain ${expectedNav.join(", ")}`
);

// 2. Untracked git status of portfolioData.ts (Zero changes to portfolioData.ts)
const gitStatus = execSync("git status --porcelain src/data/portfolioData.ts").toString().trim();
assert(gitStatus === "", "src/data/portfolioData.ts remains pristine and untracked/unmodified");

console.log(`\nResults: ${passed} passed, ${failed} failed.`);
if (failed > 0) {
  process.exit(1);
}
