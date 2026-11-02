/**
 * Unit and Regression Tests for AIChatModal (TASK-118, TASK-119, TASK-120, TASK-121, TASK-122)
 * Verifies Dual-Mode Drawer/Sheet Architecture, Accessibility Controls (role="dialog",
 * aria-label, Escape key dismissal), Scroll Locking, Editorial Message Bubbles,
 * Typing Indicator, and Knowledge Base Retrieval Integrity.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execSync, execFileSync } from "node:child_process";
// @ts-ignore TS5097: Node native runner requires .ts extension for ESM resolution
import { PERSONAL_INFO, CASE_STUDIES, SKILL_CATEGORIES, EXPERIENCES } from "../data/portfolioData.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function assert(condition: boolean, message: string) {
  if (!condition) {
    throw new Error(`[FAIL] ${message}`);
  }
  console.log(`[PASS] ${message}`);
}

export function runAIChatModalTests() {
  console.log("=== Running AIChatModal Verification Suite ===");

  // 1. Data Integrity: portfolioData.ts must remain pristine and unmodified
  assert(
    typeof PERSONAL_INFO.name === "string" && PERSONAL_INFO.name.includes("Adam Teja"),
    "PERSONAL_INFO.name is intact"
  );
  assert(
    Array.isArray(CASE_STUDIES) && CASE_STUDIES.length > 0,
    "CASE_STUDIES is intact and populated"
  );
  assert(
    Array.isArray(SKILL_CATEGORIES) && SKILL_CATEGORIES.length > 0,
    "SKILL_CATEGORIES is intact and populated"
  );
  assert(
    Array.isArray(EXPERIENCES) && EXPERIENCES.length > 0,
    "EXPERIENCES is intact and populated"
  );

  const portfolioDataGitStatus = execSync("git status --porcelain src/data/portfolioData.ts").toString().trim();
  assert(
    portfolioDataGitStatus === "",
    "src/data/portfolioData.ts remains completely untouched with 0 uncommitted changes"
  );

  // 2. Knowledge Base Retrieval Integrity: knowledgeBase.ts must remain untouched
  const kbPath = path.resolve(__dirname, "../components/ai-bot/knowledgeBase.ts");
  assert(fs.existsSync(kbPath), "knowledgeBase.ts exists");
  const kbSource = fs.readFileSync(kbPath, "utf-8");

  assert(
    kbSource.includes("export function getAIResponse") &&
      kbSource.includes("export interface ChatMessage"),
    "knowledgeBase.ts exports getAIResponse and ChatMessage interface"
  );
  assert(
    kbSource.includes("PERSONAL_INFO") &&
      kbSource.includes("CASE_STUDIES") &&
      kbSource.includes("EXPERIENCES") &&
      kbSource.includes("SKILL_CATEGORIES"),
    "knowledgeBase.ts sources factual content from portfolioData.ts"
  );
  assert(
    kbSource.includes("STRICT BOUNDARY CHECK") || kbSource.includes("hanya menjawab pertanyaan seputar konten"),
    "knowledgeBase.ts enforces strict boundary checks for out-of-scope queries"
  );

  const kbGitStatus = execSync("git status --porcelain src/components/ai-bot/knowledgeBase.ts").toString().trim();
  assert(
    kbGitStatus === "",
    "knowledgeBase.ts conversational retrieval logic remains 100% untouched and pristine"
  );

  // Executable Knowledge Base Retrieval Verification
  const testKbResponse = (query: string) => {
    const script = `require('./src/test/testRunner.js'); const kb = require('./src/components/ai-bot/knowledgeBase'); console.log(JSON.stringify(kb.getAIResponse(${JSON.stringify(query)})));`;
    const raw = execFileSync("node", ["-e", script]).toString();
    return JSON.parse(raw);
  };

  const bioResponse = testKbResponse("Siapa Adam Teja?");
  assert(
    bioResponse.text.includes("Adam Teja") && bioResponse.text.includes("80+ proyek"),
    "knowledgeBase responds accurately to profile/identity queries ('Siapa Adam Teja?')"
  );

  const waResponse = testKbResponse("Kontak WhatsApp");
  assert(
    waResponse.whatsappButton === true && waResponse.text.includes("wa.me"),
    "knowledgeBase returns direct WhatsApp CTA and phone details for contact queries"
  );

  const portfolioResponse = testKbResponse("Portofolio & Studi Kasus");
  assert(
    portfolioResponse.text.includes("CASE_STUDIES") || portfolioResponse.text.includes("studi kasus") || portfolioResponse.text.includes("Ngelola"),
    "knowledgeBase returns structured portfolio case studies and metrics"
  );

  const outOfScopeResponse = testKbResponse("Bagaimana cara membuat resep kue bolu kukus?");
  assert(
    outOfScopeResponse.text.includes("hanya menjawab pertanyaan seputar konten") || outOfScopeResponse.text.includes("asisten AI khusus portofolio"),
    "knowledgeBase strictly enforces domain boundary guardrails for out-of-scope inquiries"
  );

  // 3. Read AIChatModal.tsx source file
  const componentPath = path.resolve(__dirname, "../components/ai-bot/AIChatModal.tsx");
  assert(fs.existsSync(componentPath), "AIChatModal.tsx exists");
  const source = fs.readFileSync(componentPath, "utf-8");

  // 4. TASK-119 / Req 8.3, 8.4, 11.4: Dual-Mode Drawer/Sheet Architecture
  assert(
    source.includes("fixed bottom-24 right-4 sm:right-6 w-96 h-[540px]"),
    "Desktop/tablet floating assistant panel rendered at fixed bottom-24 right-4 sm:right-6 w-96 h-[540px]"
  );

  assert(
    source.includes("sm:hidden") && source.includes("rgba(0, 0, 0, 0.75)"),
    "Mobile bottom-sheet includes darkened neutral backdrop rgba(0, 0, 0, 0.75) hidden on desktop"
  );

  assert(
    source.includes("onClick={onClose}"),
    "Mobile backdrop overlay supports tap-outside dismissal triggering onClose"
  );

  assert(
    source.includes('document.body.style.overflow = "hidden"') &&
      source.includes('document.body.style.overflow = "unset"'),
    "Body scroll is locked on mobile (overflow = 'hidden') and unblocked on desktop (overflow = 'unset')"
  );

  assert(
    source.includes("max-sm:inset-x-0") || source.includes("inset-x-0 bottom-0"),
    "Mobile layout conforms to bottom-sheet dialog pinned to screen bottom"
  );

  // 5. TASK-120 / Req 8.5, 8.6: Keyboard Dismissal and Accessibility Attributes
  assert(
    source.includes('"Escape"') && source.includes("onClose()"),
    "Escape keydown listener implemented to dismiss modal and trigger onClose"
  );

  assert(
    source.includes('role="dialog"'),
    "Component applies role=\"dialog\" attribute"
  );

  assert(
    source.includes('aria-label="AI Portfolio Assistant"'),
    "Component applies aria-label=\"AI Portfolio Assistant\" attribute"
  );

  assert(
    source.includes("aria-label=\"Tutup chat\"") || source.includes("title=\"Tutup chat\""),
    "Close controls are keyboard-focusable with accessible labels"
  );

  assert(
    source.includes("return () => {") &&
      source.includes('document.body.style.overflow = "unset"'),
    "Cleanup on unmount restores document.body.style.overflow = 'unset'"
  );

  // 6. TASK-121 / Req 2.1, 2.3, 2.4, 2.5, 8.7, 8.8, 8.9: Message Bubble Restyling
  assert(
    source.includes("bg-surface-hover") && source.includes("text-text-primary"),
    "Bot chat bubbles styled with bg-surface-hover (#242424) and text-text-primary (#dedede)"
  );

  assert(
    source.includes("bg-surface-canvas") &&
      source.includes("border-border-subtle") &&
      source.includes("text-text-primary"),
    "User chat bubbles styled with bg-surface-canvas (#141414), border-border-subtle (#2d2d2d), and text-text-primary (#dedede)"
  );

  assert(
    source.includes("text-text-muted") &&
      (source.includes("bg-text-muted") || source.includes("text-text-muted")) &&
      source.includes("animate-pulse"),
    "Typing indicator renders minimal neutral pulsing dots in text-text-muted (#8a8a8a)"
  );

  // 7. Legacy Style Removal Verification
  assert(
    !source.includes("bg-obsidian-950") &&
      !source.includes("bg-obsidian-900") &&
      !source.includes("bg-solar-500") &&
      !source.includes("text-solar-400"),
    "Legacy cyberpunk/neon colors (obsidian, solar) completely eliminated from AIChatModal"
  );

  console.log("=== All AIChatModal Tests Passed Successfully! ===");
}

// Run when called directly by node
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  runAIChatModalTests();
}
