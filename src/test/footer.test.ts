import fs from "fs";
import path from "path";
import { execSync } from "child_process";
import { PERSONAL_INFO } from "../data/portfolioData.ts";

console.log("=== TASK-065 Verification: Editorial Footer Overhaul ===\n");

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

const componentPath = path.resolve(process.cwd(), "src/components/Footer.tsx");
const footerContent = fs.readFileSync(componentPath, "utf-8");

// 1. Editorial Styling & Palette Conformance
console.log("--- 1. Editorial Styling & Palette Conformance ---");
assert(footerContent.includes("bg-[#141414]"), "Footer canvas background styled with #141414");
assert(footerContent.includes("border-[#2d2d2d]"), "Hairline divider and container borders styled with #2d2d2d");
assert(footerContent.includes("text-[#dedede]"), "Primary brand and back-to-top styled with #dedede");
assert(footerContent.includes("text-[#8a8a8a]"), "Secondary metadata and nav links styled with #8a8a8a");
assert(footerContent.includes("#ffdd1a"), "Hover / focus accent styled with #ffdd1a");
assert(!footerContent.includes("bg-obsidian-"), "Removed obsidian dark theme classes");
assert(!footerContent.includes("nav-glitch"), "Removed cyberpunk nav-glitch effect");
assert(!footerContent.includes("nav-glitch-text"), "Removed cyberpunk nav-glitch-text class");
assert(!footerContent.includes("text-solar-"), "Removed neon text-solar classes");

// 2. Status Beacon
console.log("\n--- 2. #16ca52 Status Beacon ---");
assert(footerContent.includes("bg-[#16ca52]"), "Status beacon dot uses #16ca52");
assert(footerContent.includes("text-[#16ca52]"), "Status beacon label uses #16ca52 text");
assert(footerContent.includes("Available for"), "Status beacon text indicates availability status");

// 3. Editorial Metadata, Copyright, Year, and Location Stamp
console.log("\n--- 3. Metadata, Copyright, Year & Location Stamp ---");
const currentYear = new Date().getFullYear().toString();
assert(footerContent.includes("currentYear") || footerContent.includes("getFullYear"), "Dynamically renders current year in copyright notice");
assert(footerContent.includes(PERSONAL_INFO.fullName) || footerContent.includes("PERSONAL_INFO.fullName"), `Includes full name copyright notice for ${PERSONAL_INFO.fullName}`);
assert(footerContent.includes("All rights reserved"), "Includes 'All rights reserved' notice");
assert(footerContent.includes("PERSONAL_INFO.location") || footerContent.includes(PERSONAL_INFO.location), `Displays location coordinate for ${PERSONAL_INFO.location}`);
assert(footerContent.includes("GMT+7"), "Displays GMT+7 timezone stamp");

// 4. Back to Top Smooth Scroll to (0, 0)
console.log("\n--- 4. Back to Top Trigger ---");
assert(footerContent.includes("window.scrollTo"), "Includes window.scrollTo call");
assert(footerContent.includes("top: 0"), "Scrolls to top: 0 coordinate");
assert(footerContent.includes("left: 0"), "Scrolls to left: 0 coordinate to prevent horizontal jump");
assert(footerContent.includes("behavior: \"smooth\""), "Scroll behavior is set to 'smooth'");
assert(footerContent.includes("Back to Top"), "Renders 'Back to Top' trigger label");

// 5. Navigation Links
console.log("\n--- 5. Navigation Links ---");
assert(footerContent.includes("href=\"#work\""), "Includes anchor to #work");
assert(footerContent.includes("href=\"#about\""), "Includes anchor to #about");
assert(footerContent.includes("href=\"#skills\""), "Includes anchor to #skills");
assert(footerContent.includes("href=\"#experience\""), "Includes anchor to #experience");
assert(footerContent.includes("href=\"#contact\""), "Includes anchor to #contact");

// 6. Data Integrity
console.log("\n--- 6. Data Integrity Check ---");
const gitStatus = execSync("git status --porcelain src/data/portfolioData.ts").toString().trim();
assert(gitStatus === "", "src/data/portfolioData.ts remains untouched and pristine");

console.log(`\nTASK-065 Test Results: ${passed} passed, ${failed} failed.`);
if (failed > 0) {
  process.exit(1);
}
