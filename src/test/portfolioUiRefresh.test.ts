/**
 * Portfolio UI Refresh Audit Verification Suite
 * Validates Req 4, Req 9, Req 12/13 (Option A /work/[slug]), Req 19.1-19.4, Req 21 Services feature gate.
 */
import fs from "node:fs";
import path from "node:path";
import { getVisibleWork } from "../data/work.ts";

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

const root = process.cwd();
const read = (rel: string) => fs.readFileSync(path.join(root, rel), "utf-8");

const baseCss = read("src/styles/base.css");
assert(baseCss.includes("padding: 210px 0 105px;"), "Req 4.1: .section uses 210px top / 105px bottom on desktop");
assert(baseCss.includes("padding: 80px 0;"), "Req 4.1: .section uses 80px vertical padding on mobile");
assert(baseCss.includes("html[data-hero-exit]"), "Req 19.2: base.css defines html[data-hero-exit] state");
assert(baseCss.includes("body[data-fast-entry] .reveal"), "Req 19.2: base.css defines body[data-fast-entry] reveal");

const heroTsx = read("src/components/sections/Hero.tsx");
const heroCss = read("src/components/sections/Hero.module.css");
assert(
  heroTsx.includes("<WordReveal text={profile.intro} />") && heroTsx.includes("aria-label={profile.headline}"),
  "Req 9.4: Hero subtitle uses WordReveal and H1 exposes single accessible label"
);
assert(
  heroCss.includes("padding: clamp(88px, 11vw, 140px) 0 clamp(48px, 6vw, 80px);"),
  "Req 9.1: Hero uses updated above-the-fold desktop padding"
);

const globalsCss = read("src/app/globals.css");
assert(
  globalsCss.includes("--color-canvas-grain-rgb"),
  "Req 19.3: .noise-overlay uses warm --color-canvas-grain-rgb tint"
);

const archTsx = read("src/components/sections/ArchSection.tsx");
const archCss = read("src/components/sections/ArchSection.module.css");
const philosophyTsx = read("src/components/sections/Philosophy.tsx");
assert(archCss.includes("width: 1440px;") && archCss.includes("height: 406px;"), "Req 19.1: ArchSection uses 1440x406 SVG frame");
assert(archTsx.includes("TODO(verify)"), "Req 19.1: ArchSection marks SVG geometry with TODO(verify)");
assert(philosophyTsx.includes("<ArchSection items={lifecycle} />"), "Req 19.1: Philosophy Tier B renders ArchSection");

const loadingTsx = read("src/components/ui/LoadingScreen.tsx");
const loadingCss = read("src/components/ui/LoadingScreen.module.css");
const layoutTsx = read("src/app/layout.tsx");
assert(loadingCss.includes("z-index: var(--z-loading);"), "Req 19.2: LoadingScreen uses --z-loading (100000)");
assert(loadingTsx.includes("useReducedMotion") && loadingTsx.includes("data-fast-entry"), "Req 19.2: LoadingScreen respects reduced-motion and sets data-fast-entry");
assert(layoutTsx.includes("<LoadingScreen"), "Req 19.2: LoadingScreen mounted in layout.tsx");

const bioTsx = read("src/components/sections/AboutBioScroll.tsx");
const bioCss = read("src/components/sections/AboutBioScroll.module.css");
const aboutTsx = read("src/components/sections/About.tsx");
assert(bioCss.includes("height: 400vh;") && bioCss.includes("height: 600vh;"), "Req 19.4: AboutBioScroll uses 400vh desktop / 600vh mobile");
assert(
  bioCss.includes("max-width: 75%;") && bioCss.includes("margin: 0;") && bioCss.includes("text-align: left;"),
  "Req 19.4: AboutBioScroll aligns left-to-right at 75% width without centering"
);
assert(
  bioCss.includes("color: var(--color-wine-2);") && bioCss.includes("color: var(--color-text-default-12);"),
  "Req 19.4: AboutBioScroll uses --color-wine-2 idle (#1c1c1c) to --color-text-default-12 active (#dedede)"
);
assert(
  bioTsx.includes("TODO(verify)") && bioTsx.includes("useReducedMotion") && bioTsx.includes("translate3d(0, ${translateY}px, 0)"),
  "Req 19.4: AboutBioScroll translates .bioInner on scroll and respects reduced-motion"
);
assert(aboutTsx.includes("<AboutBioScroll"), "Req 19.4: About renders AboutBioScroll");

// Req 12 & 13 Option A: /work/[slug] route & WorkCursor without ProjectModal on Work
const visibleWork = getVisibleWork();
assert(visibleWork.length === 5, "Req 12: getVisibleWork returns all 5 verified case studies (Anvieo + existing 4)");
assert(
  visibleWork.some((item) => item.slug === "anvieo" && item.caseStudyHref === "/work/anvieo" && Boolean(item.caseStudy)),
  "Req 12: Anvieo case study is verified with /work/anvieo href and 01-11 structured narrative"
);
assert(
  visibleWork.every((item) => item.caseStudyHref === `/work/${item.slug}`),
  "Req 12.10: All verified Work items point to /work/<slug>"
);

const workTsx = read("src/components/sections/Work.tsx");
const workCardTsx = read("src/components/sections/WorkCard.tsx");
const workPageTsx = read("src/app/work/[slug]/page.tsx");
const caseStudyLayoutTsx = read("src/components/case-study/CaseStudyLayout.tsx");
const caseStudyHeroTsx = read("src/components/case-study/CaseStudyHero.tsx");
const nextProjectTsx = read("src/components/case-study/NextProject.tsx");
const tocTsx = read("src/components/case-study/TableOfContents.tsx");
assert(!workTsx.includes("ProjectModal"), "Req 12.10: Work section removes ProjectModal pop-up");
assert(
  workCardTsx.includes("work-cursor") && workCardTsx.includes("href={href}"),
  "Req 13.5: WorkCard links via caseStudyHref and dispatches work-cursor"
);
assert(
  workPageTsx.includes("generateStaticParams") && workPageTsx.includes("<CaseStudyLayout"),
  "Req 23: /work/[slug] route exports generateStaticParams and renders CaseStudyLayout"
);
assert(
  !fs.existsSync(path.join(root, "src/components/sections/WorkDetail.tsx")) &&
    !fs.existsSync(path.join(root, "src/components/sections/WorkDetail.module.css")),
  "Req 23.1: Legacy WorkDetail.tsx and WorkDetail.module.css are retired and removed"
);
for (const mod of [
  "src/components/case-study/CaseStudyLayout.tsx",
  "src/components/case-study/CaseStudyHero.tsx",
  "src/components/case-study/TableOfContents.tsx",
  "src/components/case-study/ResearchQuote.tsx",
  "src/components/case-study/RevealSection.tsx",
  "src/components/case-study/QuickServiceCta.tsx",
  "src/components/case-study/NextProject.tsx",
  "src/components/case-study/Prose.module.css",
  "src/components/case-study/AnvieoProductMockups.tsx",
]) {
  assert(fs.existsSync(path.join(root, mod)), `Req 23.1: Maria Case Study module exists (${mod})`);
}
assert(
  caseStudyHeroTsx.includes('href="/#work"') && nextProjectTsx.includes('href="/#work"'),
  "Req 23.2: CaseStudyHero and NextProject provide Back to Selected Work link"
);
assert(
  tocTsx.includes("IntersectionObserver") && caseStudyLayoutTsx.includes("<TableOfContents"),
  "Req 23.3: CaseStudyLayout renders scroll-spy TableOfContents"
);

const siteTs = read("src/data/site.ts");
const pageTsx = read("src/app/page.tsx");
assert(siteTs.includes('NEXT_PUBLIC_SERVICES !== "false"'), "Req 21: FEATURES.services respects NEXT_PUBLIC_SERVICES=false");
assert(pageTsx.includes("{FEATURES.services && <Services />}"), "Req 21: Home page gates Services behind FEATURES.services");

console.log(`\n=== Portfolio UI Refresh Suite: ${passed} passed, ${failed} failed ===`);
if (failed > 0) process.exit(1);
