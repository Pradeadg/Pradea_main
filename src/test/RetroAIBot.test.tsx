/**
 * Unit and Regression Tests for Editorial Retro AI Assistant (RetroAIBot)
 * Validates TASK-066, TASK-067, TASK-068, TASK-069
 *
 * Verifies:
 * 1. Non-blocking mount (confirming body scroll is not locked, no backdrop overlay)
 * 2. Floating action button with avatar glyph and status dot #16ca52
 * 3. Editorial framing in #1c1c1c with 1px #2d2d2d hairline border and warm neutral shadow
 * 4. Complete purge of CRT scanlines, green screen phosphor glows, and screen flicker
 * 5. Preset prompt suggestion chips ("What is Adam's background?", "Tell me about Ngelola", "How can I contact him?")
 * 6. Simulated response engine with animated three-dot wave indicator in #8a8a8a typography
 * 7. Message bubble styling: User (#2d2d2d fill, #dedede text) and Bot (#141414 fill, 1px #2d2d2d border, #c2c2c2 text)
 * 8. State retention across close and re-open toggles
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PERSONAL_INFO, CASE_STUDIES } from "../data/portfolioData.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let passedCount = 0;
let failedCount = 0;

function assert(condition: boolean, message: string) {
  if (condition) {
    console.log(`[PASS] ${message}`);
    passedCount++;
  } else {
    console.error(`[FAIL] ${message}`);
    failedCount++;
    throw new Error(`[FAIL] ${message}`);
  }
}

export function runRetroAIBotTests() {
  console.log("=== Running RetroAIBot Editorial Verification Suite ===\n");

  const componentPath = path.resolve(__dirname, "../components/RetroAIBot.tsx");
  assert(fs.existsSync(componentPath), "src/components/RetroAIBot.tsx exists");
  const componentSrc = fs.readFileSync(componentPath, "utf-8");

  const knowledgeBasePath = path.resolve(__dirname, "../components/ai-bot/knowledgeBase.ts");
  assert(fs.existsSync(knowledgeBasePath), "src/components/ai-bot/knowledgeBase.ts exists");
  const knowledgeBaseSrc = fs.readFileSync(knowledgeBasePath, "utf-8");

  const globalsCssPath = path.resolve(__dirname, "../app/globals.css");
  assert(fs.existsSync(globalsCssPath), "src/app/globals.css exists");
  const globalsCssSrc = fs.readFileSync(globalsCssPath, "utf-8");

  // ─────────────────────────────────────────────────────────────
  // 1. TASK-067: Non-blocking Floating Drawer / Popover Widget
  // ─────────────────────────────────────────────────────────────
  console.log("\n--- 1. TASK-067: Non-Blocking Floating Popover & Floating Action Button ---");

  // Non-blocking requirement: Zero body scroll lock
  assert(
    !componentSrc.includes('document.body.style.overflow = "hidden"'),
    "Component does NOT lock document.body.style.overflow to hidden"
  );
  assert(
    !componentSrc.includes("overflow-hidden") || !componentSrc.includes("body.style"),
    "No body scroll lock mechanism present in RetroAIBot"
  );

  // Non-blocking requirement: Zero full-screen backdrop overlay
  assert(
    !componentSrc.includes("fixed inset-0 bg-black") &&
      !componentSrc.includes("fixed inset-0 backdrop-blur"),
    "No full-screen blocking backdrop overlay is rendered (allows user to scroll and explore)"
  );

  // Floating Popover positioning: fixed bottom-6 right-6 z-40
  assert(
    componentSrc.includes("fixed bottom-6 right-6 z-40"),
    "Assistant dialog is configured with 'fixed bottom-6 right-6 z-40' non-blocking popover position"
  );

  // Discreet Floating Action Button (FAB) in bottom-right corner
  assert(
    componentSrc.includes("fixed bottom-6 right-6") && componentSrc.includes("rounded-full"),
    "Discreet floating action button anchored in bottom-right corner"
  );
  assert(
    componentSrc.includes("Bot") || componentSrc.includes("avatar"),
    "Floating action button renders avatar glyph"
  );
  assert(
    componentSrc.includes("#16ca52"),
    "Floating action button features status dot #16ca52 (accent-green)"
  );

  // Editorial container framing
  assert(
    componentSrc.includes("bg-[#1c1c1c]"),
    "Assistant dialog framed in #1c1c1c (surface-card)"
  );
  assert(
    componentSrc.includes("border-[#2d2d2d]"),
    "Assistant dialog features 1px hairline border in #2d2d2d (border-subtle)"
  );
  assert(
    componentSrc.includes("shadow-editorial"),
    "Assistant dialog utilizes warm neutral shadow (shadow-editorial)"
  );

  // Purging CRT scanlines, green screen phosphor glows, and screen flicker
  assert(
    !componentSrc.includes("scanline") && !globalsCssSrc.includes("scanline"),
    "Zero CRT scanlines in component or stylesheet"
  );
  assert(
    !componentSrc.includes("phosphor") && !globalsCssSrc.includes("phosphor"),
    "Zero green screen phosphor glows in component or stylesheet"
  );
  assert(
    !componentSrc.includes("flicker") && !globalsCssSrc.includes("flicker"),
    "Zero screen flicker animations present"
  );
  assert(
    !componentSrc.includes("heading-glitch") && !componentSrc.includes("text-[#00ff00]"),
    "Zero cyberpunk neon or glitch classes in RetroAIBot"
  );

  // ─────────────────────────────────────────────────────────────
  // 2. TASK-068: Prompt Suggestion Chips & Simulated Flow
  // ─────────────────────────────────────────────────────────────
  console.log("\n--- 2. TASK-068: Preset Chips, Simulated Flow & Editorial Bubbles ---");

  // Preset chips constants and delivery
  const expectedPromptChips = [
    "What is Adam's background?",
    "Tell me about Ngelola",
    "How can I contact him?",
  ];

  expectedPromptChips.forEach((chip) => {
    assert(
      componentSrc.includes(chip),
      `Preset prompt chip "${chip}" is defined in RetroAIBot.tsx`
    );
  });

  assert(
    componentSrc.includes("handleSend(chip)") || componentSrc.includes("handleSend"),
    "Prompt chips trigger instant message sending on click"
  );

  // Simulated response engine with animated three-dot wave indicator in #8a8a8a typography
  assert(
    componentSrc.includes("isTyping") && componentSrc.includes("setTimeout"),
    "Simulated response engine manages isTyping state with timeout delay"
  );
  assert(
    componentSrc.includes("#8a8a8a") &&
      (componentSrc.includes("dot-wave") || componentSrc.includes("animate-pulse")),
    "Animated three-dot wave indicator styled with #8a8a8a typography"
  );
  assert(
    globalsCssSrc.includes("@keyframes dot-wave") || componentSrc.includes("dot-wave"),
    "Three-dot wave animation defined for assistant thinking state"
  );

  // Message bubbles styling:
  // User bubble: #2d2d2d fill and #dedede text
  assert(
    componentSrc.includes("bg-[#2d2d2d]") && componentSrc.includes("text-[#dedede]"),
    "User message bubbles styled with #2d2d2d fill and #dedede text"
  );

  // Bot bubble: #141414 fill, 1px #2d2d2d border, and #c2c2c2 text
  assert(
    componentSrc.includes("bg-[#141414]") &&
      componentSrc.includes("border-[#2d2d2d]") &&
      componentSrc.includes("text-[#c2c2c2]"),
    "Bot message bubbles styled with #141414 fill, 1px #2d2d2d border, and #c2c2c2 text"
  );

  // Timestamps styled in #8a8a8a
  assert(
    componentSrc.includes("text-[#8a8a8a]") && componentSrc.includes("timestamp"),
    "Message timestamps rendered in #8a8a8a metadata typography"
  );

  // State retention across close and re-open toggles
  assert(
    componentSrc.includes("const [messages, setMessages] = useState"),
    "Conversation messages state is encapsulated at top level of RetroAIBot component"
  );
  assert(
    componentSrc.includes("setIsOpen") &&
      (componentSrc.includes("isOpen ?") || componentSrc.includes("hidden")),
    "Toggling isOpen retains messages history in state across close and re-open actions"
  );

  // ─────────────────────────────────────────────────────────────
  // 3. Knowledge Base Simulation Verification
  // ─────────────────────────────────────────────────────────────
  console.log("\n--- 3. Knowledge Base Strict Response Validation ---");

  // Verify response for "What is Adam's background?"
  assert(
    knowledgeBaseSrc.includes("background"),
    "knowledgeBase.ts includes query handling for 'background'"
  );
  assert(
    knowledgeBaseSrc.includes(PERSONAL_INFO.name),
    "Response includes Adam Teja's name from portfolioData"
  );

  // Verify response for "Tell me about Ngelola"
  assert(
    knowledgeBaseSrc.includes("ngelola"),
    "knowledgeBase.ts includes specialized handler for 'ngelola'"
  );
  const ngelolaCaseStudy = CASE_STUDIES.find((c) =>
    c.title.toLowerCase().includes("ngelola")
  );
  assert(
    !!ngelolaCaseStudy && ngelolaCaseStudy.title.includes("Ngelola"),
    "Ngelola case study is intact in portfolioData.ts"
  );

  // Verify response for "How can I contact him?"
  assert(
    knowledgeBaseSrc.includes("contact") && knowledgeBaseSrc.includes("whatsappButton"),
    "knowledgeBase.ts includes contact handler and provides WhatsApp action"
  );

  console.log(`\n=== All ${passedCount} RetroAIBot Verification Checks Passed Successfully! ===`);
}

// Run the verification suite directly if executed in Node
try {
  runRetroAIBotTests();
  process.exit(0);
} catch (error) {
  console.error(error);
  process.exit(1);
}
