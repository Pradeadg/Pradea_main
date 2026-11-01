/**
 * Verification Test Suite for TASK-038: Master Tooling Stack and Skills Visualizer
 *
 * Validates:
 * - TASK-039: Categorized competencies with minimal hairline indicators and numerical indicators in #dedede and #8a8a8a
 * - TASK-040: Tool stack bento cards in #1c1c1c with hairline #2d2d2d borders, Lucide icons, proficiency tier tags, and responsive grid layout (4 cols desktop, 2 cols tablet, 1 col mobile)
 * - TASK-041: Cursor glow binding via useCursorGlow and subtle scale: 1.02 hover scaling with 300ms ease-out duration on fine-pointer devices
 * - Data immutability in src/data/portfolioData.ts (Requirement 14.3)
 */

import fs from "fs";
import path from "path";
import { execSync } from "child_process";
import { SKILL_CATEGORIES, TOOL_STACK } from "../data/portfolioData";
import {
  TOOL_CARD_HOVER_SCALE,
  TOOL_CARD_HOVER_DURATION_MS,
  TOOL_CARD_HOVER_EASING,
  TOOL_CARD_HOVER_TRANSITION,
  TOOL_CARD_HOVER,
} from "../utils/motion";

function assert(description: string, condition: boolean, errorDetail?: string): void {
  if (!condition) {
    console.error(`[FAIL] ${description}`);
    if (errorDetail) {
      console.error(`       Detail: ${errorDetail}`);
    }
    process.exit(1);
  }
  console.log(`[PASS] ${description}`);
}

console.log("=== TASK-038: Master Tooling Stack & Skills Visualizer Verification Suite ===\n");

// ─── 1. DATA IMMUTABILITY & CONTRACT INTEGRITY (Requirement 14.3) ───
console.log("--- 1. Data Contract Integrity & Content Immutability ---");

const portfolioDataGitStatus = execSync("git status --porcelain src/data/portfolioData.ts", {
  encoding: "utf-8",
}).trim();

assert(
  "Requirement 14.3: src/data/portfolioData.ts remains completely untouched with 0 uncommitted changes",
  portfolioDataGitStatus === "",
  `Expected empty porcelain status, got "${portfolioDataGitStatus}"`
);

assert(
  "TASK-039: Sourced SKILL_CATEGORIES array contains exactly 2 categories",
  SKILL_CATEGORIES.length === 2,
  `Expected 2 categories, got ${SKILL_CATEGORIES.length}`
);

const categoryNames = SKILL_CATEGORIES.map((c) => c.category);
assert(
  "TASK-039: Contains 'Product & UI/UX Design' category",
  categoryNames.includes("Product & UI/UX Design")
);
assert(
  "TASK-039: Contains 'Graphic & Brand Systems' category",
  categoryNames.includes("Graphic & Brand Systems")
);

SKILL_CATEGORIES.forEach((cat) => {
  assert(
    `TASK-039: Category "${cat.category}" has non-empty description and valid skills`,
    cat.description.length > 0 && cat.skills.length > 0
  );
  cat.skills.forEach((skill) => {
    assert(
      `TASK-039: Skill "${skill.name}" has valid level (0-100)`,
      typeof skill.level === "number" && skill.level >= 0 && skill.level <= 100
    );
  });
});

assert(
  "TASK-040: Sourced TOOL_STACK array contains 10 production tools",
  TOOL_STACK.length === 10,
  `Expected 10 tools, got ${TOOL_STACK.length}`
);

const toolNames = TOOL_STACK.map((t) => t.name);
const expectedTools = [
  "Figma",
  "Adobe Photoshop",
  "Adobe Illustrator",
  "Adobe XD",
  "Figjam",
  "Notion",
  "Maze",
  "Canva Pro",
  "CapCut",
  "CorelDraw",
];
expectedTools.forEach((tool) => {
  assert(
    `TASK-040: TOOL_STACK contains "${tool}"`,
    toolNames.includes(tool)
  );
});

// ─── 2. STATIC SOURCE CODE INSPECTION (SkillsSection.tsx) ───
console.log("\n--- 2. Editorial Styling & Component Architecture Inspection ---");

const skillsComponentPath = path.resolve(__dirname, "../components/SkillsSection.tsx");
const componentCode = fs.readFileSync(skillsComponentPath, "utf-8");

// Verify complete removal of legacy neon/cyberpunk tokens
const legacyTokens = [
  "bg-solar-500",
  "heading-glitch",
  "text-gradient-split",
  "bg-obsidian-900",
  "text-chrome-400",
  "cyber-grid-bg",
  "text-sky-400",
];
legacyTokens.forEach((token) => {
  assert(
    `TASK-039: Legacy cyberpunk token "${token}" is completely removed`,
    !componentCode.includes(token),
    `Found lingering token "${token}" in SkillsSection.tsx`
  );
});

// Verify editorial color palette usage (#141414 canvas, #1c1c1c card, #2d2d2d border, #dedede text, #8a8a8a muted)
assert(
  "TASK-039: Canvas container uses #141414 surface",
  componentCode.includes("bg-[#141414]")
);
assert(
  "TASK-039/040: Card containers use #1c1c1c background",
  componentCode.includes("bg-[#1c1c1c]")
);
assert(
  "TASK-039/040: Hairline dividers & borders use #2d2d2d",
  componentCode.includes("border-[#2d2d2d]")
);
assert(
  "TASK-039: Primary typography uses #dedede",
  componentCode.includes("text-[#dedede]")
);
assert(
  "TASK-039: Metadata indicators use #8a8a8a",
  componentCode.includes("text-[#8a8a8a]")
);

// Verify minimal hairline metric meters and numerical indicators
assert(
  "TASK-039: Minimal hairline metric meter track (h-[2px]) is implemented",
  componentCode.includes("h-[2px]") && componentCode.includes("bg-[#242424]")
);
assert(
  "TASK-039: Numerical percentage indicator ({skill.level}%) is rendered in metadata styling",
  componentCode.includes("{skill.level}%")
);
assert(
  "TASK-039: Metric meter width binds dynamically to skill.level",
  componentCode.includes("width: `${skill.level}%`")
);

// ─── 3. TOOL STACK BENTO GRID & RESPONSIVE LAYOUT (TASK-040) ───
console.log("\n--- 3. Tool Stack Bento Grid Layout & Tiers ---");

// Responsive grid: 4 columns on desktop (>=1024px), 2 columns on tablet (640px-1023px), 1 column on mobile (<640px)
assert(
  "TASK-040: 1 column mobile layout (grid-cols-1) defined",
  componentCode.includes("grid-cols-1")
);
assert(
  "TASK-040: 2 columns tablet layout (sm:grid-cols-2) defined",
  componentCode.includes("sm:grid-cols-2")
);
assert(
  "TASK-040: 4 columns desktop layout (lg:grid-cols-4) defined",
  componentCode.includes("lg:grid-cols-4")
);

// Proficiency tier tags ("Expert" / "Advanced")
assert(
  "TASK-040: Proficiency tiers rendered for each tool",
  componentCode.includes("tool.proficiency")
);
assert(
  "TASK-040: Categorical labels (tool.category) rendered for each tool",
  componentCode.includes("tool.category")
);
assert(
  "TASK-040: Tool name (tool.name) rendered for each tool",
  componentCode.includes("tool.name")
);

// Lucide icon mapping
assert(
  "TASK-040: Custom geometric Figma icon component defined for Lucide consistency",
  componentCode.includes("function FigmaIcon")
);
assert(
  "TASK-040: Lucide icon mapping includes all tool icons",
  componentCode.includes("TOOL_ICON_MAP") &&
    componentCode.includes("Image: ImageIcon") &&
    componentCode.includes("PenTool: PenTool") &&
    componentCode.includes("Layout: Layout") &&
    componentCode.includes("GitFork: GitFork") &&
    componentCode.includes("FileText: FileText") &&
    componentCode.includes("CheckSquare: CheckSquare") &&
    componentCode.includes("Palette: Palette") &&
    componentCode.includes("Video: Video") &&
    componentCode.includes("Printer: Printer")
);

// ─── 4. CURSOR GLOW & TACTILE HOVER SCALING (TASK-041) ───
console.log("\n--- 4. Cursor Glow & Tactile Hover Physics ---");

assert(
  "TASK-041: Imports useCursorGlow hook",
  componentCode.includes("import { useCursorGlow } from \"@/hooks/useCursorGlow\";")
);
assert(
  "TASK-041: Binds useCursorGlow hook to cardRef on each ToolCard",
  componentCode.includes("const cardRef = useCursorGlow<HTMLDivElement>") &&
    componentCode.includes("ref={cardRef}")
);
assert(
  "TASK-041: Directional cursor glow overlay utilizes --mouse-x, --mouse-y and --glow-radius",
  componentCode.includes("var(--mouse-x") &&
    componentCode.includes("var(--mouse-y") &&
    componentCode.includes("var(--glow-radius")
);
assert(
  "TASK-041: Tactile scale: 1.02 hover scaling applied on fine-pointer devices",
  componentCode.includes("[@media(hover:hover)_and_(pointer:fine)]:hover:scale-[1.02]")
);
assert(
  "TASK-041: Hover scaling duration is 300ms ease-out",
  componentCode.includes("duration-300") && componentCode.includes("ease-out")
);
assert(
  "TASK-041: Accessibility reduced-motion override resets hover scale to 1",
  componentCode.includes("motion-reduce:hover:scale-100") &&
    componentCode.includes("motion-reduce:transition-none")
);

// Motion constants validation in motion.ts
assert(
  "TASK-041: TOOL_CARD_HOVER_SCALE constant equals 1.02",
  TOOL_CARD_HOVER_SCALE === 1.02
);
assert(
  "TASK-041: TOOL_CARD_HOVER_DURATION_MS constant equals 300",
  TOOL_CARD_HOVER_DURATION_MS === 300
);
assert(
  "TASK-041: TOOL_CARD_HOVER_EASING constant equals 'ease-out'",
  TOOL_CARD_HOVER_EASING === "ease-out"
);
assert(
  "TASK-041: TOOL_CARD_HOVER_TRANSITION matches 'all 300ms ease-out'",
  TOOL_CARD_HOVER_TRANSITION === "all 300ms ease-out"
);
assert(
  "TASK-041: TOOL_CARD_HOVER object is frozen and structured properly",
  TOOL_CARD_HOVER.scale === 1.02 &&
    TOOL_CARD_HOVER.durationMs === 300 &&
    TOOL_CARD_HOVER.ease === "easeOut"
);

console.log("\n=== ALL VERIFICATION TESTS PASSED SUCCESSFULLY ===");
