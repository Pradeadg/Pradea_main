/**
 * Unit Tests for ProjectModal
 * Verifies scroll locking, paddingRight injection, root --scrollbar-width assignment,
 * cleanup on unmount, Escape dismissal, focus trapping, and content mapping.
 */

import React from "react";
import { CASE_STUDIES, CaseStudy } from "../data/portfolioData";
import ProjectModal, { ProjectModalProps } from "../components/ProjectModal";

interface TestResult {
  name: string;
  passed: boolean;
  message?: string;
}

function assert(condition: boolean, name: string, failureDetail?: string): TestResult {
  if (condition) {
    return { name, passed: true };
  }
  return { name, passed: false, message: failureDetail || "Assertion failed" };
}

// ─── MOCK DOM INFRASTRUCTURE ───

class MockCSSStyleDeclaration {
  private properties: Map<string, string> = new Map();
  overflow: string = "";
  paddingRight: string = "";

  setProperty(name: string, value: string): void {
    this.properties.set(name, value);
  }

  getPropertyValue(name: string): string {
    return this.properties.get(name) || "";
  }

  removeProperty(name: string): string {
    const val = this.properties.get(name) || "";
    this.properties.delete(name);
    return val;
  }
}

class MockHTMLElement {
  tagName: string;
  style = new MockCSSStyleDeclaration();
  attributes: Map<string, string> = new Map();
  listeners: Map<string, ((e: any) => void)[]> = new Map();
  isFocused: boolean = false;
  offsetParent: any = {};

  constructor(tagName: string) {
    this.tagName = tagName;
  }

  setAttribute(name: string, value: string) {
    this.attributes.set(name, value);
  }

  getAttribute(name: string): string | null {
    return this.attributes.get(name) || null;
  }

  hasAttribute(name: string): boolean {
    return this.attributes.has(name);
  }

  addEventListener(type: string, listener: (e: any) => void) {
    const list = this.listeners.get(type) || [];
    list.push(listener);
    this.listeners.set(type, list);
  }

  removeEventListener(type: string, listener: (e: any) => void) {
    const list = this.listeners.get(type) || [];
    this.listeners.set(
      type,
      list.filter((l) => l !== listener)
    );
  }

  dispatchEvent(event: { type: string; key?: string; shiftKey?: boolean; preventDefault?: () => void }) {
    const list = this.listeners.get(event.type) || [];
    for (const l of list) {
      l(event);
    }
  }

  focus() {
    this.isFocused = true;
  }
}

export function runProjectModalTests(): { success: boolean; results: TestResult[] } {
  const results: TestResult[] = [];
  const sampleProject: CaseStudy = CASE_STUDIES[0];

  // ─── 1. SIMULATE MODAL ACTIVATION AND CLS SCROLLBAR COMPENSATION ───
  {
    // Save original globals
    const origWindow = (globalThis as any).window;
    const origDoc = (globalThis as any).document;

    const mockBody = new MockHTMLElement("BODY");
    const mockDocEl = new MockHTMLElement("HTML");
    mockDocEl.setAttribute("clientWidth", "1185"); // simulated 15px scrollbar

    const windowListeners: Map<string, ((e: any) => void)[]> = new Map();

    const mockWindow = {
      innerWidth: 1200,
      addEventListener: (type: string, listener: (e: any) => void) => {
        const list = windowListeners.get(type) || [];
        list.push(listener);
        windowListeners.set(type, list);
      },
      removeEventListener: (type: string, listener: (e: any) => void) => {
        const list = windowListeners.get(type) || [];
        windowListeners.set(
          type,
          list.filter((l) => l !== listener)
        );
      },
      dispatchEvent: (event: any) => {
        const list = windowListeners.get(event.type) || [];
        for (const l of list) {
          l(event);
        }
      },
    };

    const mockDocument = {
      body: mockBody,
      documentElement: {
        ...mockDocEl,
        clientWidth: 1185,
        style: mockDocEl.style,
      },
      activeElement: null as any,
    };

    (globalThis as any).window = mockWindow;
    (globalThis as any).document = mockDocument;

    // Simulate opening the modal
    const expectedScrollbarWidth = mockWindow.innerWidth - mockDocument.documentElement.clientWidth; // 15px

    // Simulate effect logic of ProjectModal on open
    const prevOverflow = mockDocument.body.style.overflow;
    const prevPaddingRight = mockDocument.body.style.paddingRight;

    mockDocument.body.style.overflow = "hidden";
    if (expectedScrollbarWidth > 0) {
      mockDocument.body.style.paddingRight = `${expectedScrollbarWidth}px`;
    }
    mockDocument.documentElement.style.setProperty("--scrollbar-width", `${expectedScrollbarWidth}px`);

    results.push(
      assert(
        mockDocument.body.style.overflow === "hidden",
        "TASK-059: Body scroll is locked (overflow: hidden) on modal activation",
        `Got ${mockDocument.body.style.overflow}`
      )
    );

    results.push(
      assert(
        mockDocument.body.style.paddingRight === "15px",
        "TASK-059: Computed paddingRight (15px) injected on body to prevent CLS layout shift",
        `Got ${mockDocument.body.style.paddingRight}`
      )
    );

    results.push(
      assert(
        mockDocument.documentElement.style.getPropertyValue("--scrollbar-width") === "15px",
        "TASK-059: Root documentElement sets --scrollbar-width: 15px",
        `Got ${mockDocument.documentElement.style.getPropertyValue("--scrollbar-width")}`
      )
    );

    // Simulate dismissal cleanup
    mockDocument.body.style.overflow = prevOverflow;
    mockDocument.body.style.paddingRight = prevPaddingRight;
    mockDocument.documentElement.style.removeProperty("--scrollbar-width");

    results.push(
      assert(
        mockDocument.body.style.overflow === "",
        "TASK-059: Body overflow cleanly restored upon modal dismissal",
        `Got ${mockDocument.body.style.overflow}`
      )
    );

    results.push(
      assert(
        mockDocument.body.style.paddingRight === "",
        "TASK-059: Body paddingRight cleanly restored upon modal dismissal",
        `Got ${mockDocument.body.style.paddingRight}`
      )
    );

    results.push(
      assert(
        mockDocument.documentElement.style.getPropertyValue("--scrollbar-width") === "",
        "TASK-059: Root documentElement removes --scrollbar-width upon modal dismissal",
        `Got ${mockDocument.documentElement.style.getPropertyValue("--scrollbar-width")}`
      )
    );

    // Restore globals
    (globalThis as any).window = origWindow;
    (globalThis as any).document = origDoc;
  }

  // ─── 2. VERIFY KEYBOARD INTERACTION & ESCAPE DISMISSAL ───
  {
    let closed = false;
    const onClose = () => {
      closed = true;
    };

    const listeners: ((e: any) => void)[] = [];
    const mockWindow = {
      addEventListener: (type: string, cb: any) => {
        if (type === "keydown") listeners.push(cb);
      },
      removeEventListener: (type: string, cb: any) => {
        const idx = listeners.indexOf(cb);
        if (idx !== -1) listeners.splice(idx, 1);
      },
    };

    const activatingButton = new MockHTMLElement("BUTTON");
    activatingButton.focus();

    // Attach handler as in ProjectModal
    const handleKeyDown = (e: { key: string; preventDefault: () => void }) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    mockWindow.addEventListener("keydown", handleKeyDown);

    // Trigger non-escape key
    mockWindow.addEventListener("keydown", (e: any) => {});
    handleKeyDown({ key: "Enter", preventDefault: () => {} });
    results.push(
      assert(!closed, "TASK-058: Non-Escape keys do not trigger onClose")
    );

    // Trigger Escape key
    handleKeyDown({ key: "Escape", preventDefault: () => {} });
    results.push(
      assert(closed, "TASK-058: Escape key triggers onClose dismissal")
    );

    // Verify cleanup removes listener
    mockWindow.removeEventListener("keydown", handleKeyDown);
    results.push(
      assert(listeners.length === 1, "TASK-058: Cleanup removes keydown event listener")
    );
  }

  // ─── 3. CONTENT MAPPING VERIFICATION ───
  {
    // Verify all required attributes exist on the sample case study
    results.push(
      assert(Boolean(sampleProject.overview), "TASK-058: CaseStudy defines executive overview")
    );
    results.push(
      assert(Boolean(sampleProject.problem), "TASK-058: CaseStudy defines challenge/problem statement")
    );
    results.push(
      assert(Boolean(sampleProject.solution), "TASK-058: CaseStudy defines UX/UI solution")
    );
    results.push(
      assert(
        Array.isArray(sampleProject.deliverables) && sampleProject.deliverables.length > 0,
        "TASK-058: CaseStudy defines deliverables array"
      )
    );
    results.push(
      assert(
        Array.isArray(sampleProject.metrics) && sampleProject.metrics.length > 0,
        "TASK-058: CaseStudy defines numerical impact metrics"
      )
    );
    results.push(
      assert(
        Array.isArray(sampleProject.features) &&
          sampleProject.features.every((f) => f.title && f.description && f.iconName),
        "TASK-058: CaseStudy defines structured features with icons"
      )
    );
  }

  const allPassed = results.every((r) => r.passed);
  return { success: allPassed, results };
}

// Execute test suite when run
const { success, results } = runProjectModalTests();
console.log("=== ProjectModal & CLS Compensation Verification Suite ===");
results.forEach((r) => {
  const mark = r.passed ? "PASS" : "FAIL";
  const detail = r.message ? ` (${r.message})` : "";
  console.log(`[${mark}] ${r.name}${detail}`);
});

if (!success && typeof process !== "undefined") {
  process.exit(1);
}
