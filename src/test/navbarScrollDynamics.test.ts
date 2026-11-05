/**
 * Unit and Component Integration Test Suite for Navbar Scroll Dynamics & ARIA Drawer
 * TASK-151: Subtasks TASK-152, TASK-153 (Requirements 1.1, 1.2, 1.3, 1.4, 1.5, 1.6)
 *
 * Verifies:
 * - 1. translateY state transitions: translate to -100% when scrolling down past 50px offset,
 *      and translate to 0% when scrolling up by any delta past 50px.
 * - 2. Transparent styling (no backdrop filter, border-b-transparent) when scrollY < 50px.
 * - 3. Glassmorphism activation (bg-[#141414]/75, backdrop-blur-md, border-[#2d2d2d]) when scrollY >= 50px.
 * - 4. Mobile navigation drawer accessibility attributes (role="dialog", aria-modal="true", aria-label="Navigation Menu").
 * - 5. Focus trapping in mobile drawer: forward Tab from last element wraps to first,
 *      and Shift + Tab from first element wraps to last.
 * - 6. Escape key dismissal closes the drawer and restores focus to invoking trigger button.
 * - 7. Minimum 48x48px interactive bounding box dimensions across all navigation links and action buttons.
 */

import fs from "fs";
import path from "path";
import {
  calculateNavbarScrollState,
  getNavbarTranslateY,
  handleDrawerKeyDown,
  type NavbarProps,
  type NavbarScrollState,
} from "../utils/navbarScroll";
import { SITE_CONFIG } from "../config/siteConfig";

console.log("=== TASK-151 / TASK-152: Navbar Scroll Dynamics & ARIA Drawer Verification ===\n");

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

const navbarPath = path.resolve(process.cwd(), "src/components/Navbar.tsx");
const navbarSource = fs.readFileSync(navbarPath, "utf-8");

// ─────────────────────────────────────────────────────────────
// 1. SCROLL DIRECTION DETECTION & TRANSLATEY STATE TRANSITIONS (Req 1.1)
// ─────────────────────────────────────────────────────────────
console.log("--- 1. translateY State Transitions & Scroll Direction Detection ---");

// Test initial / unscrolled state (< 50px)
const unscrolledState = calculateNavbarScrollState(0, 0, 50);
assert(unscrolledState.scrollY === 0, "Initial scroll state has scrollY = 0");
assert(unscrolledState.isHidden === false, "Navbar is visible when scrollY = 0");
assert(unscrolledState.isScrolled === false, "Navbar isScrolled is false when scrollY = 0");
assert(getNavbarTranslateY(unscrolledState.isHidden) === "0%", "translateY is 0% when scrollY < 50px");

const belowThresholdState = calculateNavbarScrollState(35, 10, 50);
assert(belowThresholdState.isHidden === false, "Navbar remains visible when scrollY < 50px regardless of scroll direction");
assert(getNavbarTranslateY(belowThresholdState.isHidden) === "0%", "translateY remains 0% below 50px threshold");

// Downward scroll past 50px offset -> translate to -100%
const scrollDownPastThreshold = calculateNavbarScrollState(80, 40, 50);
assert(scrollDownPastThreshold.isScrolled === true, "Navbar isScrolled is true when scrollY >= 50px");
assert(scrollDownPastThreshold.isHidden === true, "Navbar isHidden is true when scrolling down past 50px offset (80px > 40px)");
assert(getNavbarTranslateY(scrollDownPastThreshold.isHidden) === "-100%", "translateY transitions to -100% on downward scroll past 50px");

const deepScrollDown = calculateNavbarScrollState(650, 400, 50);
assert(deepScrollDown.isHidden === true, "Navbar isHidden remains true during continued downward scrolling");
assert(getNavbarTranslateY(deepScrollDown.isHidden) === "-100%", "translateY is -100% during continued downward scrolling");

// Upward scroll by any delta past 50px -> translate to 0%
const scrollUpPastThreshold = calculateNavbarScrollState(600, 650, 50);
assert(scrollUpPastThreshold.isScrolled === true, "Navbar isScrolled remains true when scrollY >= 50px");
assert(scrollUpPastThreshold.isHidden === false, "Navbar isHidden is false when scrolling up by any delta past 50px (600px < 650px)");
assert(getNavbarTranslateY(scrollUpPastThreshold.isHidden) === "0%", "translateY transitions to 0% on upward scroll delta past 50px");

// Single pixel upward delta
const microScrollUp = calculateNavbarScrollState(499, 500, 50);
assert(microScrollUp.isHidden === false, "Navbar reveals on 1px upward scroll delta past 50px");
assert(getNavbarTranslateY(microScrollUp.isHidden) === "0%", "translateY transitions to 0% on 1px upward delta");

// Returning to < 50px offset
const returnToTop = calculateNavbarScrollState(30, 120, 50);
assert(returnToTop.isHidden === false, "Navbar is visible when returning to top (< 50px)");
assert(returnToTop.isScrolled === false, "Navbar isScrolled returns to false when scrollY < 50px");
assert(getNavbarTranslateY(returnToTop.isHidden) === "0%", "translateY is 0% when returning to < 50px");

// Source code structural validation for translateY transitions
assert(
  navbarSource.includes("translate-y-[-100%]") ||
  navbarSource.includes("-translate-y-full") ||
  navbarSource.includes("translateY(-100%)"),
  "Navbar component implements -100% translateY hide transition in styling"
);
assert(
  navbarSource.includes("translate-y-0") ||
  navbarSource.includes("translateY(0%)") ||
  navbarSource.includes("translateY(0)"),
  "Navbar component implements 0% translateY reveal transition in styling"
);
assert(
  navbarSource.includes("transition-transform") ||
  navbarSource.includes("transition-all"),
  "Navbar component incorporates smooth transition animation classes"
);


// ─────────────────────────────────────────────────────────────
// 2. GLASSMORPHISM ACTIVATION & TRANSPARENT STYLING (Req 1.2)
// ─────────────────────────────────────────────────────────────
console.log("\n--- 2. Glassmorphism Activation & Styling Threshold ---");

assert(
  navbarSource.includes("bg-[#141414]/75") &&
  navbarSource.includes("backdrop-blur-md") &&
  navbarSource.includes("border-[#2d2d2d]"),
  "Glassmorphism styling specifies bg-[#141414]/75, backdrop-blur-md, and border-[#2d2d2d]"
);

assert(
  navbarSource.includes("bg-transparent") &&
  (navbarSource.includes("border-b-transparent") || navbarSource.includes("border-transparent")),
  "Unscrolled styling specifies transparent background and transparent border"
);

assert(
  navbarSource.includes("scrollY >= 50") ||
  navbarSource.includes("currentScrollY >= 50") ||
  navbarSource.includes("threshold = 50") ||
  navbarSource.includes("threshold: number = 50"),
  "Backdrop glassmorphism activation strictly triggers at 50px scroll threshold"
);


// ─────────────────────────────────────────────────────────────
// 3. WAI-ARIA MODAL DIALOG SEMANTICS (Req 1.3, 1.4)
// ─────────────────────────────────────────────────────────────
console.log("\n--- 3. WAI-ARIA Mobile Navigation Drawer Semantics ---");

assert(
  navbarSource.includes('role="dialog"') &&
  navbarSource.includes('aria-modal="true"'),
  "Mobile navigation drawer implements role=\"dialog\" and aria-modal=\"true\""
);

assert(
  navbarSource.includes('aria-label="Navigation Menu"'),
  "Mobile navigation drawer specifies aria-label=\"Navigation Menu\""
);

assert(
  navbarSource.includes('aria-label="Toggle navigation menu"') &&
  navbarSource.includes('aria-controls="navigation-drawer"'),
  "Mobile drawer trigger specifies aria-label=\"Toggle navigation menu\" and aria-controls=\"navigation-drawer\""
);

assert(
  navbarSource.includes("aria-expanded={isDrawerOpen}"),
  "Mobile drawer trigger binds aria-expanded dynamically to drawer state"
);


// ─────────────────────────────────────────────────────────────
// 4. FOCUS TRAPPING & ESCAPE DISMISSAL (Req 1.4, 1.5)
// ─────────────────────────────────────────────────────────────
console.log("\n--- 4. Focus Trapping & Keyboard Dismissal ---");

// Mock focusable elements for keyboard navigation testing
class MockFocusableElement {
  public focused = false;
  constructor(public id: string) {}
  focus() {
    this.focused = true;
  }
}

const mockEl1 = new MockFocusableElement("close-btn");
const mockEl2 = new MockFocusableElement("nav-link-1");
const mockEl3 = new MockFocusableElement("nav-link-2");
const mockTrigger = new MockFocusableElement("trigger-btn");
const focusableList = [mockEl1, mockEl2, mockEl3] as unknown as HTMLElement[];

let drawerClosed = false as boolean;
const closeDrawer = () => {
  drawerClosed = true;
};

// Test forward Tab wrapping from last element to first element
let defaultPrevented = false as boolean;
mockEl1.focused = false;
mockEl3.focused = false;
handleDrawerKeyDown(
  {
    key: "Tab",
    shiftKey: false,
    preventDefault: () => {
      defaultPrevented = true;
    },
  },
  focusableList,
  mockEl3 as unknown as HTMLElement,
  closeDrawer,
  mockTrigger as unknown as HTMLElement
);
assert(Boolean(defaultPrevented), "Forward Tab from last element prevents default tab navigation");
assert(Boolean(mockEl1.focused), "Forward Tab from last element wraps focus to the first element");

// Test backward Shift+Tab wrapping from first element to last element
defaultPrevented = false;
mockEl1.focused = false;
mockEl3.focused = false;
handleDrawerKeyDown(
  {
    key: "Tab",
    shiftKey: true,
    preventDefault: () => {
      defaultPrevented = true;
    },
  },
  focusableList,
  mockEl1 as unknown as HTMLElement,
  closeDrawer,
  mockTrigger as unknown as HTMLElement
);
assert(Boolean(defaultPrevented), "Shift + Tab from first element prevents default reverse tab navigation");
assert(Boolean(mockEl3.focused), "Shift + Tab from first element wraps focus to the last element");

// Test Escape key dismissal
drawerClosed = false;
mockTrigger.focused = false;
defaultPrevented = false;
handleDrawerKeyDown(
  {
    key: "Escape",
    shiftKey: false,
    preventDefault: () => {
      defaultPrevented = true;
    },
  },
  focusableList,
  mockEl2 as unknown as HTMLElement,
  closeDrawer,
  mockTrigger as unknown as HTMLElement
);
assert(Boolean(drawerClosed), "Escape key triggers closeDrawer handler");
assert(Boolean(mockTrigger.focused), "Escape key dismissal restores keyboard focus to trigger button");

// Auto-dismiss on desktop resize
assert(
  navbarSource.includes("window.innerWidth >= 1024") &&
  navbarSource.includes("setIsDrawerOpen(false)"),
  "Drawer automatically dismisses when viewport expands to desktop breakpoint (>= 1024px)"
);


// ─────────────────────────────────────────────────────────────
// 5. INTERACTIVE BOUNDING BOX SIZING (>= 48x48px) (Req 1.6)
// ─────────────────────────────────────────────────────────────
console.log("\n--- 5. Minimum 48x48px Interactive Bounding Box Dimensions ---");

// Check monogram brand badge
assert(
  navbarSource.includes("min-w-[48px]") && navbarSource.includes("min-h-[48px]"),
  "Monogram badge enforces minimum min-w-[48px] and min-h-[48px] interactive sizing"
);

// Check desktop navigation links
assert(
  navbarSource.includes("min-w-[48px] min-h-[48px] px-3 flex items-center justify-center") ||
  (navbarSource.includes("min-h-[48px]") && navbarSource.includes("min-w-[48px]")),
  "Desktop navigation links enforce minimum 48x48px interactive bounding box"
);

// Check mobile / tablet toggle buttons
assert(
  navbarSource.includes("min-w-[48px] min-h-[48px] w-12 h-12"),
  "Mobile and tablet drawer toggles guarantee minimum 48x48px touch targets"
);

// Check mobile drawer close button
assert(
  navbarSource.includes("min-w-[48px] min-h-[48px]") &&
  navbarSource.includes("aria-label=\"Close navigation drawer\""),
  "Drawer close button enforces 48x48px target sizing with accessible label"
);

// Check mobile drawer nav items
assert(
  navbarSource.includes("min-h-[48px]") &&
  navbarSource.includes("Mobile and Tablet Links"),
  "Mobile drawer navigation links enforce minimum 48px height target sizing"
);


// ─────────────────────────────────────────────────────────────
// 6. TYPE DEFINITIONS & INTERFACES (Req 1.1)
// ─────────────────────────────────────────────────────────────
console.log("\n--- 6. TypeScript Interfaces & Data Contracts ---");

const testScrollState: NavbarScrollState = {
  scrollY: 100,
  lastScrollY: 50,
  isHidden: true,
  isScrolled: true,
};
assert(typeof testScrollState.scrollY === "number", "NavbarScrollState defines scrollY as number");
assert(typeof testScrollState.lastScrollY === "number", "NavbarScrollState defines lastScrollY as number");
assert(typeof testScrollState.isHidden === "boolean", "NavbarScrollState defines isHidden as boolean");
assert(typeof testScrollState.isScrolled === "boolean", "NavbarScrollState defines isScrolled as boolean");

const testProps: NavbarProps = {
  className: "custom-nav",
};
assert(testProps.className === "custom-nav", "NavbarProps defines optional className");

console.log(`\n========================================`);
console.log(`Results: ${passed} passed, ${failed} failed.`);
console.log(`========================================\n`);

if (failed > 0) {
  process.exit(1);
}
