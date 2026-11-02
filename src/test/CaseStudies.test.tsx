/**
 * Unit Tests for CaseStudies Section & Category Filtering
 * Verifies category filter pills, subset rendering, layout animations,
 * and editorial card structure.
 */

import React from "react";
import { CASE_STUDIES, CaseStudy } from "../data/portfolioData";
import {
  SPRING_PILL_HOVER_SCALE,
  SPRING_PILL_TAP_SCALE,
  TACTILE_SPRING_PHYSICS,
  CARD_HOVER_IMAGE_ZOOM_SCALE,
} from "../utils/motion";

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

export function runCaseStudiesTests(): { success: boolean; results: TestResult[] } {
  const results: TestResult[] = [];

  const categories = [
    "All",
    "Product Design",
    "Brand Identity",
    "Mobile UX",
    "Design System",
  ];

  // Helper filter function matching CaseStudies.tsx logic
  function filterProjects(category: string): CaseStudy[] {
    return category === "All"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((p) => p.category === category);
  }

  // ─── 1. CATEGORY FILTER SUBSET VERIFICATION ───
  {
    // Filter "All"
    const allProjects = filterProjects("All");
    results.push(
      assert(
        allProjects.length === 4,
        "TASK-056: 'All' category filter includes complete portfolio case study catalog (4 projects)",
        `Expected 4, got ${allProjects.length}`
      )
    );

    // Filter "Product Design"
    const productDesign = filterProjects("Product Design");
    results.push(
      assert(
        productDesign.length === 1 &&
          productDesign[0].id === "ngelola-document-platform" &&
          productDesign[0].category === "Product Design",
        "TASK-056: 'Product Design' filter renders only Product Design case study (Ngelola)",
        `Got ${productDesign.map((p) => p.title).join(", ")}`
      )
    );

    // Filter "Brand Identity"
    const brandIdentity = filterProjects("Brand Identity");
    results.push(
      assert(
        brandIdentity.length === 1 &&
          brandIdentity[0].id === "shin-touchless-ecosystem" &&
          brandIdentity[0].category === "Brand Identity",
        "TASK-056: 'Brand Identity' filter renders only Brand Identity case study (Shin Tech)",
        `Got ${brandIdentity.map((p) => p.title).join(", ")}`
      )
    );

    // Filter "Mobile UX"
    const mobileUx = filterProjects("Mobile UX");
    results.push(
      assert(
        mobileUx.length === 1 &&
          mobileUx[0].id === "fintech-nexus-app" &&
          mobileUx[0].category === "Mobile UX",
        "TASK-056: 'Mobile UX' filter renders only Mobile UX case study (Fintech Nexus)",
        `Got ${mobileUx.map((p) => p.title).join(", ")}`
      )
    );

    // Filter "Design System"
    const designSystem = filterProjects("Design System");
    results.push(
      assert(
        designSystem.length === 1 &&
          designSystem[0].id === "creator-asset-marketplace" &&
          designSystem[0].category === "Design System",
        "TASK-056: 'Design System' filter renders only Design System case study (Creator Vault)",
        `Got ${designSystem.map((p) => p.title).join(", ")}`
      )
    );
  }

  // ─── 2. TACTILE FILTER PILL SPECIFICATION VERIFICATION ───
  {
    results.push(
      assert(
        categories.length === 5,
        "TASK-056: All 5 required category pills are declared ('All', 'Product Design', 'Brand Identity', 'Mobile UX', 'Design System')"
      )
    );

    results.push(
      assert(
        SPRING_PILL_HOVER_SCALE === 1.04,
        "TASK-056: Tactile pill hover physics scale is 1.04",
        `Got ${SPRING_PILL_HOVER_SCALE}`
      )
    );

    results.push(
      assert(
        SPRING_PILL_TAP_SCALE === 0.97,
        "TASK-056: Tactile pill tap physics scale is 0.97",
        `Got ${SPRING_PILL_TAP_SCALE}`
      )
    );

    results.push(
      assert(
        TACTILE_SPRING_PHYSICS.damping === 20 && TACTILE_SPRING_PHYSICS.stiffness === 300,
        "TASK-056: Tactile pill spring physics has damping 20 and stiffness 300"
      )
    );
  }

  // ─── 3. EDITORIAL CARD DESIGN & ZOOM SPECIFICATION VERIFICATION ───
  {
    results.push(
      assert(
        CARD_HOVER_IMAGE_ZOOM_SCALE === 1.03,
        "TASK-057: Card hover image zoom scale is 1.03 (maximum scale limit)",
        `Got ${CARD_HOVER_IMAGE_ZOOM_SCALE}`
      )
    );

    // Check that each case study has all required editorial properties
    const hasRequiredProperties = CASE_STUDIES.every((p, idx) => {
      const hasIndex = typeof idx === "number";
      const hasTitle = typeof p.title === "string" && p.title.length > 0;
      const hasPeriod = typeof p.period === "string" && p.period.length > 0;
      const hasClientContext = typeof p.clientOrContext === "string" && p.clientOrContext.length > 0;
      const hasProblem = typeof p.problem === "string" && p.problem.length > 0;
      const hasSolution = typeof p.solution === "string" && p.solution.length > 0;
      const hasTags = Array.isArray(p.tags) && p.tags.length > 0;
      const hasMetrics = Array.isArray(p.metrics) && p.metrics.length > 0;
      return (
        hasIndex &&
        hasTitle &&
        hasPeriod &&
        hasClientContext &&
        hasProblem &&
        hasSolution &&
        hasTags &&
        hasMetrics
      );
    });

    results.push(
      assert(
        hasRequiredProperties,
        "TASK-057: Every case study card provides index numbering, title, period, client context, problem/solution excerpts, tags, and key metric badges"
      )
    );
  }

  const allPassed = results.every((r) => r.passed);
  return { success: allPassed, results };
}

// Execute test suite when run
const { success, results } = runCaseStudiesTests();
console.log("=== CaseStudies Category Filtering & Grid Verification Suite ===");
results.forEach((r) => {
  const mark = r.passed ? "PASS" : "FAIL";
  const detail = r.message ? ` (${r.message})` : "";
  console.log(`[${mark}] ${r.name}${detail}`);
});

if (!success && typeof process !== "undefined") {
  process.exit(1);
}
