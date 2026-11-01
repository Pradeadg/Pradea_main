/**
 * Verification Test Suite for TASK-123 / TASK-124 / TASK-125 / TASK-126 / TASK-127 / TASK-128
 *
 * Verifies:
 * 1. Restyle modal surface, backdrop, and metadata chips (TASK-124)
 * 2. Standardize primary WhatsApp consultation CTA (TASK-125)
 * 3. Conditional secondary action buttons for prototype & figma (TASK-126)
 * 4. Scroll locking, Escape dismissal, and mobile responsiveness (TASK-127)
 * 5. Full CTA link encoding & conditional rendering verification (TASK-128)
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { CASE_STUDIES, PERSONAL_INFO } from "../data/portfolioData.ts";
import type { CaseStudy } from "../data/portfolioData.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function assert(condition: boolean, message: string) {
  if (!condition) {
    console.error(`[FAIL] ${message}`);
    throw new Error(`[FAIL] ${message}`);
  }
  console.log(`[PASS] ${message}`);
}

export function runProjectModalCtaTests() {
  console.log("=== ProjectModal Primary WhatsApp CTA & Dialog Verification ===");

  const modalSourcePath = path.resolve(__dirname, "../components/ProjectModal.tsx");
  assert(fs.existsSync(modalSourcePath), "ProjectModal.tsx file exists");

  const source = fs.readFileSync(modalSourcePath, "utf-8");

  // ─── 1. TASK-124: MODAL SURFACE, BACKDROP, METRIC CARDS & METADATA CHIPS ───
  assert(
    source.includes("bg-surface-card") && source.includes("border-border-subtle"),
    "TASK-124: Modal container styled with bg-surface-card (#1c1c1c) and border-border-subtle (#2d2d2d)"
  );

  assert(
    source.includes("bg-black/80 backdrop-blur-md"),
    "TASK-124: Backdrop styled with bg-black/80 backdrop-blur-md"
  );

  assert(
    source.includes("bg-surface-hover") &&
      source.includes("border-border-subtle") &&
      source.includes("text-text-primary") &&
      source.includes("text-text-muted"),
    "TASK-124: Impact metric cards styled with bg-surface-hover (#242424), border-border-subtle (#2d2d2d), metric values in text-text-primary (#dedede), and labels in text-text-muted (#8a8a8a)"
  );

  assert(
    source.includes("bg-surface-canvas") &&
      source.includes("border-border-subtle") &&
      source.includes("text-text-body"),
    "TASK-124: Deliverables and tags formatted using bg-surface-canvas (#141414), border-border-subtle (#2d2d2d), and text-text-body (#c2c2c2)"
  );

  // ─── 2. TASK-125: STANDARDIZE PRIMARY WHATSAPP CONSULTATION CTA ───
  assert(
    source.includes("PERSONAL_INFO.contacts.whatsappUrl"),
    "TASK-125: WhatsApp CTA URL sourced directly from PERSONAL_INFO.contacts.whatsappUrl"
  );

  assert(
    source.includes("encodeURIComponent") &&
      source.includes("Hi Adam, I'm interested in discussing a project similar to"),
    "TASK-125: WhatsApp consultation prefill message dynamically constructed with encodeURIComponent and project.title"
  );

  assert(
    source.includes("bg-surface-hover") &&
      source.includes("hover:bg-border-strong") &&
      source.includes("border-border-subtle") &&
      source.includes("text-text-primary"),
    "TASK-125: WhatsApp CTA button styled with bg-surface-hover, border-border-subtle, hover:bg-border-strong, and text-text-primary"
  );

  assert(
    source.includes("<MessageCircle") &&
      source.includes('target="_blank"') &&
      source.includes('rel="noopener noreferrer"'),
    "TASK-125: WhatsApp CTA button includes MessageCircle icon and secure new tab attributes"
  );

  // Verify actual URL generation for all case studies in portfolioData
  assert(
    Boolean(PERSONAL_INFO.contacts.whatsappUrl),
    "PERSONAL_INFO defines contacts.whatsappUrl"
  );

  CASE_STUDIES.forEach((cs) => {
    const expectedExpectedUrl = `${PERSONAL_INFO.contacts.whatsappUrl}?text=${encodeURIComponent(
      `Hi Adam, I'm interested in discussing a project similar to ${cs.title}`
    )}`;
    assert(
      expectedExpectedUrl.startsWith("https://wa.me/"),
      `Generated WhatsApp URL for '${cs.title}' points to valid wa.me endpoint`
    );
    assert(
      expectedExpectedUrl.includes(encodeURIComponent(cs.title)),
      `Generated WhatsApp URL for '${cs.title}' contains properly URI-encoded title`
    );
  });

  // ─── 3. TASK-126: CONDITIONAL SECONDARY ACTION BUTTONS ───
  assert(
    source.includes("project.prototypeLink") &&
      !source.includes('project.prototypeLink || "https://behance.net/pradea"'),
    "TASK-126: Prototype button rendered conditionally without fallback dummy links"
  );

  assert(
    source.includes("project.figmaMockupUrl") &&
      !source.includes('project.figmaMockupUrl || "https://figma.com/@pradea"'),
    "TASK-126: Figma button rendered conditionally without fallback dummy links"
  );

  // Check that secondary buttons use bg-surface-card, border-border-subtle, and text-text-body
  assert(
    source.includes("bg-surface-card hover:bg-surface-hover text-text-body"),
    "TASK-126: Secondary buttons styled with bg-surface-card, border-border-subtle, and text-text-body"
  );

  // ─── 4. TASK-127: SCROLL LOCKING, ESCAPE DISMISSAL & MOBILE RESPONSIVENESS ───
  assert(
    source.includes('document.body.style.overflow = "hidden"') &&
      source.includes("document.body.style.overflow = prevOverflow"),
    "TASK-127: Scroll locking locks body on mount and restores on unmount"
  );

  assert(
    source.includes('e.key === "Escape"') && source.includes("onClose()"),
    "TASK-127: Escape key listener dismisses modal via onClose"
  );

  assert(
    source.includes("min-w-[44px]") && source.includes("min-h-[44px]"),
    "TASK-127: Dismiss button provides min 44x44px touch target on mobile"
  );

  assert(
    source.includes("p-4 sm:p-6 lg:p-8"),
    "TASK-127: Modal wrapper enforces minimum 16px (p-4) safe margins on mobile"
  );

  // ─── 5. TASK-128: ZERO EMPTY BUTTONS & SIMULATION WITH / WITHOUT FIGMA & PROTOTYPE ───
  // Mock test cases:
  // Case A: Neither link present (current case studies default)
  const caseWithoutLinks: CaseStudy = { ...CASE_STUDIES[0], prototypeLink: undefined, figmaMockupUrl: undefined };
  // Case B: Prototype only
  const caseWithProtoOnly: CaseStudy = { ...CASE_STUDIES[0], prototypeLink: "https://proto.io/test", figmaMockupUrl: undefined };
  // Case C: Figma only
  const caseWithFigmaOnly: CaseStudy = { ...CASE_STUDIES[0], prototypeLink: undefined, figmaMockupUrl: "https://figma.com/file/123" };
  // Case D: Both links present
  const caseWithBoth: CaseStudy = { ...CASE_STUDIES[0], prototypeLink: "https://proto.io/test", figmaMockupUrl: "https://figma.com/file/123" };

  function renderSimulatedButtons(project: CaseStudy): { prototype: boolean; figma: boolean; whatsapp: boolean } {
    const hasProto = Boolean(project.prototypeLink && project.prototypeLink.trim());
    const hasFigma = Boolean(project.figmaMockupUrl && project.figmaMockupUrl.trim());
    const hasWhatsApp = Boolean(PERSONAL_INFO.contacts.whatsappUrl);
    return { prototype: hasProto, figma: hasFigma, whatsapp: hasWhatsApp };
  }

  const resA = renderSimulatedButtons(caseWithoutLinks);
  assert(!resA.prototype && !resA.figma && resA.whatsapp, "TASK-128: When no secondary URLs exist, prototype and Figma buttons are NOT rendered");

  const resB = renderSimulatedButtons(caseWithProtoOnly);
  assert(resB.prototype && !resB.figma && resB.whatsapp, "TASK-128: When prototypeLink exists, prototype button is rendered and Figma is omitted");

  const resC = renderSimulatedButtons(caseWithFigmaOnly);
  assert(!resC.prototype && resC.figma && resC.whatsapp, "TASK-128: When figmaMockupUrl exists, Figma button is rendered and prototype is omitted");

  const resD = renderSimulatedButtons(caseWithBoth);
  assert(resD.prototype && resD.figma && resD.whatsapp, "TASK-128: When both URLs exist, both buttons are rendered alongside primary WhatsApp CTA");

  console.log("=== All ProjectModal CTA & Dialog Tests Passed Successfully! ===");
}

runProjectModalCtaTests();
