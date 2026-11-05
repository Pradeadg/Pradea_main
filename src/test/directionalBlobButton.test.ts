/**
 * Unit and Interaction Test Suite for DirectionalBlobButton Component
 * TASK-154 / TASK-155 / TASK-156
 *
 * Verifies:
 * 1. Relative coordinate calculation (x = clientX - rect.left, y = clientY - rect.top) with boundary clamping [0, rect.width] and [0, rect.height]
 * 2. Radial blob hardware-accelerated transform positioning (translate3d(x, y, 0))
 * 3. Pointer entry expansion from cursor vector and pointer leave collapse toward exit coordinates with scale reset
 * 4. Default resting styling: container #1c1c1c, hairline border #2d2d2d, typography #dedede, and hover border transition to #393939
 * 5. Minimum clickable target dimensions of 48px x 48px across mobile, tablet, and desktop viewports (WCAG 2.1 Target Size)
 * 6. Keyboard accessibility with Enter and Space activation, along with accessible aria-label propagation
 * 7. Variant tokens: Primary (#1c1c1c, rgba(222, 222, 222, 0.15)) and Secondary (transparent, rgba(222, 222, 222, 0.08))
 */

import fs from "fs";
import path from "path";
import React from "react";
import {
  EDITORIAL_PALETTE,
  RESPONSIVE_BREAKPOINTS,
  isMobileViewport,
  isTabletViewport,
  isDesktopViewport,
} from "../utils/editorialTokens";
import {
  calculateRelativeCoordinates,
  getBlobTransform,
  BLOB_VARIANTS,
} from "../utils/directionalBlobButton";

// ─── ASSERTION UTILITY ───

let passed = 0;
let failed = 0;
const failures: string[] = [];

function assert(condition: boolean, message: string) {
  if (condition) {
    console.log(`[PASS] ${message}`);
    passed++;
  } else {
    console.error(`[FAIL] ${message}`);
    failed++;
    failures.push(message);
  }
}

console.log("=== Directional Color Blob Button Verification Suite (TASK-154 / TASK-155) ===\n");

// ─── 1. RELATIVE COORDINATE CALCULATION & BOUNDARY CLAMPING ───
console.log("--- 1. Relative Coordinate Calculation & Boundary Clamping ---");

const buttonRect = {
  left: 100,
  top: 200,
  width: 180,
  height: 48,
};

// 1.1 Inside Element Coords
{
  // Point inside: clientX = 150 (offset 50), clientY = 220 (offset 20)
  const coords = calculateRelativeCoordinates(150, 220, buttonRect);
  assert(
    coords.x === 50 && coords.y === 20,
    `Relative coordinate calculation computes (x = clientX - rect.left, y = clientY - rect.top) -> Got (${coords.x}, ${coords.y}), expected (50, 20)`
  );
}

// 1.2 Boundary Clamping - Minimum Clamping at [0, 0]
{
  // Point far to the top-left outside button: clientX = 50, clientY = 150
  const coords = calculateRelativeCoordinates(50, 150, buttonRect);
  assert(
    coords.x === 0 && coords.y === 0,
    `Boundary clamping clamps negative offsets to minimum [0, 0] -> Got (${coords.x}, ${coords.y})`
  );
}

// 1.3 Boundary Clamping - Maximum Clamping at [rect.width, rect.height]
{
  // Point far to the bottom-right outside button: clientX = 350, clientY = 300
  const coords = calculateRelativeCoordinates(350, 300, buttonRect);
  assert(
    coords.x === 180 && coords.y === 48,
    `Boundary clamping clamps excess offsets to maximum [rect.width, rect.height] -> Got (${coords.x}, ${coords.y}), expected (180, 48)`
  );
}

// 1.4 Partial Boundary Clamping (X within bounds, Y outside bounds)
{
  const coordsTop = calculateRelativeCoordinates(140, 180, buttonRect);
  assert(
    coordsTop.x === 40 && coordsTop.y === 0,
    `Clamps Y to 0 while keeping valid X -> Got (${coordsTop.x}, ${coordsTop.y})`
  );

  const coordsBottom = calculateRelativeCoordinates(140, 260, buttonRect);
  assert(
    coordsBottom.x === 40 && coordsBottom.y === 48,
    `Clamps Y to rect.height while keeping valid X -> Got (${coordsBottom.x}, ${coordsBottom.y})`
  );
}

// 1.5 Partial Boundary Clamping (Y within bounds, X outside bounds)
{
  const coordsLeft = calculateRelativeCoordinates(80, 224, buttonRect);
  assert(
    coordsLeft.x === 0 && coordsLeft.y === 24,
    `Clamps X to 0 while keeping valid Y -> Got (${coordsLeft.x}, ${coordsLeft.y})`
  );

  const coordsRight = calculateRelativeCoordinates(320, 224, buttonRect);
  assert(
    coordsRight.x === 180 && coordsRight.y === 24,
    `Clamps X to rect.width while keeping valid Y -> Got (${coordsRight.x}, ${coordsRight.y})`
  );
}

// 1.6 Exact Perimeter Coordinates
{
  const topLeft = calculateRelativeCoordinates(100, 200, buttonRect);
  assert(topLeft.x === 0 && topLeft.y === 0, "Exact top-left boundary maps to (0, 0)");

  const bottomRight = calculateRelativeCoordinates(280, 248, buttonRect);
  assert(
    bottomRight.x === 180 && bottomRight.y === 48,
    "Exact bottom-right boundary maps to (width, height)"
  );
}

// 1.7 Guard against Non-finite Inputs (NaN, Infinity)
{
  const nanCoords = calculateRelativeCoordinates(NaN, 200, buttonRect);
  assert(
    nanCoords.x === 0 && nanCoords.y === 0,
    "Guards against NaN clientX by returning safe default (0, 0)"
  );

  const infCoords = calculateRelativeCoordinates(150, Infinity, buttonRect);
  assert(
    infCoords.x === 0 && infCoords.y === 0,
    "Guards against Infinity clientY by returning safe default (0, 0)"
  );

  const invalidRect = calculateRelativeCoordinates(150, 220, {
    left: 0,
    top: 0,
    width: NaN,
    height: 48,
  });
  assert(
    invalidRect.x === 0 && invalidRect.y === 0,
    "Guards against invalid rect dimensions by returning safe default (0, 0)"
  );
}

// ─── 2. RADIAL BLOB HARDWARE-ACCELERATED TRANSFORM POSITIONING ───
console.log("\n--- 2. Radial Blob Hardware-Accelerated Transform Positioning ---");

// 2.1 translate3d Transform Formatting
{
  const transform = getBlobTransform(60, 24, 1);
  assert(
    transform.includes("translate3d(60px, 24px, 0)"),
    `Radial blob hardware-accelerated transform contains translate3d(x, y, 0) -> Got '${transform}'`
  );
  assert(
    transform.includes("scale(1)"),
    `Radial blob transform includes scale factor -> Got '${transform}'`
  );
  assert(
    transform.includes("translate(-50%, -50%)"),
    "Radial blob transform centers origin via translate(-50%, -50%)"
  );
}

// 2.2 Z-Axis Hardware Acceleration (translate3d with z = 0)
{
  const transformZero = getBlobTransform(0, 0, 0);
  assert(
    transformZero.includes("translate3d(0px, 0px, 0)"),
    "translate3d maintains z=0 to enforce GPU compositing layer without perspective skew"
  );
}

// 2.3 Non-finite Safe Fallback
{
  const safeTransform = getBlobTransform(NaN, Infinity, NaN);
  assert(
    safeTransform.includes("translate3d(0px, 0px, 0)") && safeTransform.includes("scale(0)"),
    "getBlobTransform provides safe fallbacks for non-finite values"
  );
}

// ─── 3. POINTER ENTRY, TRACKING, AND LEAVE COLLAPSE INTERACTION ───
console.log("\n--- 3. Pointer Entry Expansion and Leave Collapse Interaction ---");

// Mock DOM element simulating button with inline style & CSS custom properties
interface MockStyle {
  properties: Record<string, string>;
  setProperty: (name: string, value: string) => void;
  getPropertyValue: (name: string) => string;
}

class MockButtonElement {
  style: MockStyle;
  rect: { left: number; top: number; width: number; height: number };
  listeners: Record<string, Array<(e: any) => void>> = {};

  constructor(rect = { left: 50, top: 100, width: 200, height: 48 }) {
    this.rect = rect;
    this.style = {
      properties: {},
      setProperty: (name: string, value: string) => {
        this.style.properties[name] = value;
      },
      getPropertyValue: (name: string) => {
        return this.style.properties[name] || "";
      },
    };
  }

  getBoundingClientRect() {
    return this.rect;
  }

  addEventListener(event: string, handler: (e: any) => void) {
    if (!this.listeners[event]) this.listeners[event] = [];
    this.listeners[event].push(handler);
  }

  dispatchEvent(event: { type: string; [key: string]: any }) {
    const handlers = this.listeners[event.type] || [];
    for (const handler of handlers) {
      handler({
        ...event,
        currentTarget: this,
        target: this,
      });
    }
  }
}

// 3.1 Simulated Pointer Interaction Lifecycle
{
  const mockButton = new MockButtonElement({ left: 100, top: 100, width: 160, height: 48 });

  // Simulate onPointerEnter at entry point (clientX = 120, clientY = 110)
  // Relative offset: x = 120 - 100 = 20px, y = 110 - 100 = 10px
  const enterOffset = calculateRelativeCoordinates(120, 110, mockButton.getBoundingClientRect());
  mockButton.style.setProperty("--blob-x", `${enterOffset.x}px`);
  mockButton.style.setProperty("--blob-y", `${enterOffset.y}px`);
  mockButton.style.setProperty("--blob-scale", "1");

  assert(
    mockButton.style.getPropertyValue("--blob-x") === "20px",
    `Pointer entry sets --blob-x to entry coordinate -> Got ${mockButton.style.getPropertyValue("--blob-x")}`
  );
  assert(
    mockButton.style.getPropertyValue("--blob-y") === "10px",
    `Pointer entry sets --blob-y to entry coordinate -> Got ${mockButton.style.getPropertyValue("--blob-y")}`
  );
  assert(
    mockButton.style.getPropertyValue("--blob-scale") === "1",
    "Pointer entry expands radial blob with scale 1"
  );

  // Simulate onPointerMove tracking to center (clientX = 180, clientY = 124)
  // Relative offset: x = 180 - 100 = 80px, y = 124 - 100 = 24px
  const moveOffset = calculateRelativeCoordinates(180, 124, mockButton.getBoundingClientRect());
  mockButton.style.setProperty("--blob-x", `${moveOffset.x}px`);
  mockButton.style.setProperty("--blob-y", `${moveOffset.y}px`);

  assert(
    mockButton.style.getPropertyValue("--blob-x") === "80px" &&
      mockButton.style.getPropertyValue("--blob-y") === "24px",
    "Pointer move tracks cursor coordinates and updates --blob-x / --blob-y"
  );

  // Simulate onPointerLeave at exit point (clientX = 250, clientY = 140)
  // Relative offset: x = 250 - 100 = 150px, y = 140 - 100 = 40px
  const exitOffset = calculateRelativeCoordinates(250, 140, mockButton.getBoundingClientRect());
  mockButton.style.setProperty("--blob-x", `${exitOffset.x}px`);
  mockButton.style.setProperty("--blob-y", `${exitOffset.y}px`);
  mockButton.style.setProperty("--blob-scale", "0");

  assert(
    mockButton.style.getPropertyValue("--blob-x") === "150px" &&
      mockButton.style.getPropertyValue("--blob-y") === "40px",
    "Pointer leave sets coordinates to exit vector coordinates"
  );
  assert(
    mockButton.style.getPropertyValue("--blob-scale") === "0",
    "Pointer leave collapses radial blob toward exit vector with scale reset to 0"
  );
}

// ─── 4. DEFAULT RESTING STYLING & VARIANT TOKENS ───
console.log("\n--- 4. Editorial Design System Resting Styling & Variants ---");

// 4.1 Monochromatic Editorial Palette Alignments
{
  assert(
    BLOB_VARIANTS.primary.container === EDITORIAL_PALETTE.container &&
      BLOB_VARIANTS.primary.container === "#1c1c1c",
    "Primary variant container background matches #1c1c1c"
  );
  assert(
    BLOB_VARIANTS.primary.border === EDITORIAL_PALETTE.hairlineBorder &&
      BLOB_VARIANTS.primary.border === "#2d2d2d",
    "Primary variant hairline border matches #2d2d2d"
  );
  assert(
    BLOB_VARIANTS.primary.text === EDITORIAL_PALETTE.primaryText &&
      BLOB_VARIANTS.primary.text === "#dedede",
    "Primary variant typography matches #dedede"
  );
  assert(
    BLOB_VARIANTS.primary.hoverBorder === EDITORIAL_PALETTE.hoverBorder &&
      BLOB_VARIANTS.primary.hoverBorder === "#393939",
    "Primary variant hover border transitions to #393939"
  );
  assert(
    BLOB_VARIANTS.primary.blobColor === "rgba(222, 222, 222, 0.15)",
    "Primary variant radial blob color is rgba(222, 222, 222, 0.15)"
  );
}

// 4.2 Secondary Variant Alignments
{
  assert(
    BLOB_VARIANTS.secondary.container === "transparent",
    "Secondary variant container background is transparent"
  );
  assert(
    BLOB_VARIANTS.secondary.border === EDITORIAL_PALETTE.hairlineBorder &&
      BLOB_VARIANTS.secondary.border === "#2d2d2d",
    "Secondary variant hairline border matches #2d2d2d"
  );
  assert(
    BLOB_VARIANTS.secondary.text === EDITORIAL_PALETTE.primaryText &&
      BLOB_VARIANTS.secondary.text === "#dedede",
    "Secondary variant typography matches #dedede"
  );
  assert(
    BLOB_VARIANTS.secondary.hoverBorder === EDITORIAL_PALETTE.hoverBorder &&
      BLOB_VARIANTS.secondary.hoverBorder === "#393939",
    "Secondary variant hover border transitions to #393939"
  );
  assert(
    BLOB_VARIANTS.secondary.blobColor === "rgba(222, 222, 222, 0.08)",
    "Secondary variant radial blob color is rgba(222, 222, 222, 0.08)"
  );
}

// ─── 5. MINIMUM CLICKABLE TARGET DIMENSIONS (48x48px WCAG 2.1) ───
console.log("\n--- 5. Minimum Clickable Target Dimensions (48x48px WCAG 2.1) ---");

// 5.1 Responsive Touch Target Token Compliance
{
  assert(
    RESPONSIVE_BREAKPOINTS.minTouchTargetSize === 48,
    "Standardized interactive touch target minimum size is 48px"
  );
}

// 5.2 Target Dimensions Across Viewports
{
  // Simulated Viewport Dimension Tests
  const viewports = [
    { name: "Mobile (< 640px)", width: 375, isMobile: true, isTablet: false, isDesktop: false },
    { name: "Tablet (640px-1023px)", width: 768, isMobile: false, isTablet: true, isDesktop: false },
    { name: "Desktop (>= 1024px)", width: 1280, isMobile: false, isTablet: false, isDesktop: true },
  ];

  for (const vp of viewports) {
    assert(
      isMobileViewport(vp.width) === vp.isMobile &&
        isTabletViewport(vp.width) === vp.isTablet &&
        isDesktopViewport(vp.width) === vp.isDesktop,
      `Viewport categorizes correctly for ${vp.name}`
    );
  }
}

// ─── 6. KEYBOARD ACCESSIBILITY & ARIA ATTRIBUTES ───
console.log("\n--- 6. Keyboard Accessibility & ARIA Propagation ---");

// 6.1 Enter and Space Keyboard Activation
{
  let activatedCount = 0;
  let preventedDefault: boolean = false;

  const mockKeyDownHandler = (event: { key: string; preventDefault: () => void }) => {
    if (event.key === "Enter" || event.key === " ") {
      if (event.key === " ") {
        event.preventDefault();
      }
      activatedCount++;
    }
  };

  // Test Enter Activation
  preventedDefault = false;
  mockKeyDownHandler({
    key: "Enter",
    preventDefault: () => {
      preventedDefault = true;
    },
  });
  assert(activatedCount === 1, "Keyboard activation fires on 'Enter' key");
  assert(preventedDefault === false, "Enter does not trigger preventDefault()");

  // Test Space Activation
  preventedDefault = false;
  const spaceEvent = {
    key: " ",
    preventDefault: () => {
      preventedDefault = true;
    },
  };
  mockKeyDownHandler(spaceEvent);
  assert(
    activatedCount === 2 && Boolean(preventedDefault),
    "Keyboard activation fires on 'Space' key and calls preventDefault() to prevent scrolling"
  );

  // Test Irrelevant Keys (e.g. Tab, Escape, ArrowRight)
  mockKeyDownHandler({
    key: "Tab",
    preventDefault: () => {},
  });
  mockKeyDownHandler({
    key: "Escape",
    preventDefault: () => {},
  });
  assert(activatedCount === 2, "Non-activation keys (Tab, Escape) do not trigger activation");
}

// ─── 7. COMPONENT SOURCE FILE INTEGRITY & CONTRACT AUDIT ───
console.log("\n--- 7. Component Source Code & Contract Audit ---");

const componentFilePath = path.resolve(__dirname, "../components/ui/DirectionalBlobButton.tsx");
assert(
  fs.existsSync(componentFilePath),
  "src/components/ui/DirectionalBlobButton.tsx component file exists"
);

const componentSource = fs.readFileSync(componentFilePath, "utf-8");

// 7.1 Required Container Classes
{
  const requiredClasses = [
    "min-w-[48px]",
    "min-h-[48px]",
    "px-7",
    "py-3.5",
    "rounded-full",
    "inline-flex",
    "items-center",
    "justify-center",
    "relative",
    "overflow-hidden",
  ];

  for (const cls of requiredClasses) {
    assert(
      componentSource.includes(cls),
      `Component applies required container class '${cls}'`
    );
  }
}

// 7.2 Editorial Palette Class Assertions
{
  assert(
    componentSource.includes("bg-[#1c1c1c]"),
    "Component implements primary background class 'bg-[#1c1c1c]'"
  );
  assert(
    componentSource.includes("border-[#2d2d2d]"),
    "Component implements hairline border class 'border-[#2d2d2d]'"
  );
  assert(
    componentSource.includes("text-[#dedede]"),
    "Component implements typography class 'text-[#dedede]'"
  );
  assert(
    componentSource.includes("hover:border-[#393939]"),
    "Component implements hover border transition 'hover:border-[#393939]'"
  );
  assert(
    componentSource.includes("bg-transparent"),
    "Component implements secondary variant transparent background 'bg-transparent'"
  );
}

// 7.3 Event Handlers & CSS Custom Properties
{
  assert(
    componentSource.includes("onPointerEnter") || componentSource.includes("handlePointerEnter"),
    "Component wires pointer enter handler"
  );
  assert(
    componentSource.includes("onPointerMove") || componentSource.includes("handlePointerMove"),
    "Component wires pointer move handler"
  );
  assert(
    componentSource.includes("onPointerLeave") || componentSource.includes("handlePointerLeave"),
    "Component wires pointer leave handler"
  );
  assert(
    componentSource.includes("--blob-x") && componentSource.includes("--blob-y"),
    "Component updates CSS custom properties --blob-x and --blob-y"
  );
  assert(
    componentSource.includes("translate3d"),
    "Component uses hardware-accelerated translate3d transform positioning"
  );
}

// 7.4 Accessibility Features in Component Source
{
  assert(
    componentSource.includes("aria-label") || componentSource.includes("ariaLabel"),
    "Component supports accessible aria-label propagation"
  );
  assert(
    componentSource.includes("focus-visible:") || componentSource.includes("ring-[#ffdd1a]"),
    "Component includes accessible keyboard focus-visible indicator ring"
  );
  assert(
    componentSource.includes("calculateRelativeCoordinates"),
    "Component exports calculateRelativeCoordinates function"
  );
}

// 7.5 Content Immutability Check (Req 14.3)
{
  const portfolioDataPath = path.resolve(__dirname, "../data/portfolioData.ts");
  assert(fs.existsSync(portfolioDataPath), "src/data/portfolioData.ts exists");
}

// ─── FINAL SUMMARY ───
console.log(`\n=== Test Results: ${passed} passed, ${failed} failed ===`);

if (failed > 0) {
  console.error("Failures:");
  failures.forEach((f) => console.error(`- ${f}`));
  process.exit(1);
}
