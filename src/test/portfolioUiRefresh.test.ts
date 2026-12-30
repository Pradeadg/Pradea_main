/**
 * Portfolio UI Refresh Audit Verification Suite
 * Validates Req 4, Req 9, Req 12/13 (Option A /work/[slug]), Req 19.1-19.4, Req 21 Services feature gate.
 */
import fs from "node:fs";
import path from "node:path";
import { getRoutableWork, getVisibleWork } from "../data/work.ts";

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
assert(baseCss.includes("padding-block: var(--section-half-gap);"), "Req 31: .section shares the responsive vertical padding token");
assert(baseCss.includes("--section-half-gap: var(--space-9);"), "Req 31: mobile reduces the shared padding");
assert(baseCss.includes("html[data-hero-exit]"), "Req 19.2: base.css defines html[data-hero-exit] state");
assert(baseCss.includes("body[data-fast-entry] .reveal"), "Req 19.2: base.css defines body[data-fast-entry] reveal");

const heroTsx = read("src/components/sections/Hero.tsx");
const heroCss = read("src/components/sections/Hero.module.css");
assert(
  heroTsx.includes("<WordReveal text={profile.hero.description} />") && heroTsx.includes("aria-label={profile.headline}"),
  "Req 9.4: Hero subtitle uses WordReveal and H1 exposes single accessible label"
);
assert(
  heroCss.includes("padding: 126px 0 42px;") && !/min-height:\s*(100dvh|7em)/.test(heroCss),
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
assert(visibleWork[1].slug === "fazch" && visibleWork[1].caseStudy?.solution.media?.length === 4, "FAZCH occupies slot two with four early studies");
assert(getRoutableWork().some(w => w.slug === "ngelola-document-platform" && w.archived) && !visibleWork.some(w => w.archived), "Direct archives stay outside active navigation");
assert(visibleWork.length === 5, "Req 12: getVisibleWork returns all 5 verified case studies (Anvieo + existing 4)");
assert(
  visibleWork.some((item) => item.slug === "anvieo" && item.caseStudyHref === "/work/anvieo" && Boolean(item.caseStudy)),
  "Req 12: Anvieo case study is verified with /work/anvieo href and 01-11 structured narrative"
);
assert(
  visibleWork.some(
    (item) =>
      item.slug === "credit-risk-management" &&
      item.caseStudyHref === "/work/credit-risk-management" &&
      item.media.kind === "image" &&
      Boolean(item.caseStudy?.solution.decisionArchitecture) &&
      Boolean(item.caseStudy?.solution.media?.length),
  ) &&
    !visibleWork.some((item) => item.slug === "fintech-nexus-app"),
  "Req 12 & 23: Credit Risk Management Dashboard replaces fintech-nexus-app with /work/credit-risk-management, 01-11 logic, and real 3:2 UI assets"
);
assert(
  visibleWork.every((item) => item.caseStudyHref === `/work/${item.slug}`),
  "Req 12.10: All verified Work items point to /work/<slug>"
);

const workTsx = read("src/components/sections/Work.tsx");
const workCardTsx = read("src/components/sections/WorkCard.tsx");
const workCss = read("src/components/sections/Work.module.css");
const workPageTsx = read("src/app/work/[slug]/page.tsx");
const caseStudyLayoutTsx = read("src/components/case-study/CaseStudyLayout.tsx");
const caseStudyLayoutCss = read("src/components/case-study/CaseStudyLayout.module.css");
const caseStudyHeroTsx = read("src/components/case-study/CaseStudyHero.tsx");
const caseStudyHeroCss = read("src/components/case-study/CaseStudyHero.module.css");
const nextProjectTsx = read("src/components/case-study/NextProject.tsx");
const tocTsx = read("src/components/case-study/TableOfContents.tsx");
const pageTransitionTsx = read("src/components/motion/PageTransition.tsx");
const lenisProviderTsx = read("src/components/motion/LenisProvider.tsx");
const quickServiceCtaTsx = read("src/components/case-study/QuickServiceCta.tsx");
const quickServiceCtaCss = read("src/components/case-study/QuickServiceCta.module.css");
const proseCss = read("src/components/case-study/Prose.module.css");
const retroBotTsx = read("src/components/RetroAIBot.tsx");
const aiModalTsx = read("src/components/ai-bot/AIChatModal.tsx");

const store = visibleWork.find(item => item.slug === "fazch");
assert(store?.role === "Product Designer & AI-Assisted Developer" && store.status === "Pre-launch" && store.caseStudy?.currentStatus.statusBadge === store.status &&
  store.caseStudy.overview.lead.includes("shipped it myself") &&
  caseStudyHeroTsx.includes('id="quick-overview"') && caseStudyHeroTsx.includes('href="#overview"') &&
  ["390pdp.png", "390variant.png", "1440catalog.png"].every(file =>
    caseStudyHeroTsx.includes(file) && fs.existsSync(path.join(root, "public/projects/fazch", file))),
  "Req 39: solo Pre-launch case study, overview and public evidence");
assert(!workTsx.includes("ProjectModal"), "Req 12.10: Work section removes ProjectModal pop-up");
assert(
  workCardTsx.includes("work-cursor") &&
    workCardTsx.includes("href={href}") &&
    workCardTsx.includes("TransitionLink") &&
    workCardTsx.includes("data-work-img") &&
    workCss.includes("aspect-ratio: 2.15;") && workCss.includes("aspect-ratio: 1.35;") &&
    workCss.includes("object-fit: contain;") &&
    workTsx.includes('["fazch", "credit-risk-management"].includes(item.slug)') &&
    workTsx.indexOf(".map(") < workTsx.indexOf(".filter(") &&
    workCardTsx.includes("Featured · Pre-launch") && workCardTsx.includes("View case study <span"),
  "Req 13.5 & 23.8: WorkCard uses TransitionLink, data-work-img, work-cursor, and Req 37 responsive media with two Home projects"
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
assert(
  !fs.existsSync(path.join(root, "src/components/case-study/AnvieoProductMockups.tsx")) &&
    !fs.existsSync(path.join(root, "src/components/case-study/AnvieoProductMockups.module.css")),
  "Req 23.6: AnvieoProductMockups is retired and removed from /work/anvieo"
);
for (const mod of [
  "src/components/motion/PageTransition.tsx",
  "src/components/case-study/CaseStudyLayout.tsx",
  "src/components/case-study/CaseStudyHero.tsx",
  "src/components/case-study/TableOfContents.tsx",
  "src/components/case-study/ResearchQuote.tsx",
  "src/components/case-study/RevealSection.tsx",
  "src/components/case-study/QuickServiceCta.tsx",
  "src/components/case-study/NextProject.tsx",
  "src/components/case-study/Prose.module.css",
]) {
  assert(fs.existsSync(path.join(root, mod)), `Req 23.1: Case Study / Transition module exists (${mod})`);
}
assert(
  caseStudyHeroTsx.includes('href="/#work"') &&
    caseStudyHeroTsx.includes("data-cover-img") &&
    caseStudyHeroTsx.includes("data-case-study-cover") &&
    caseStudyHeroTsx.indexOf("data-cover-container") < caseStudyHeroTsx.indexOf("heroGrid") &&
    caseStudyHeroCss.includes("padding: clamp(96px, 10vw, 132px)") &&
    caseStudyHeroCss.includes("aspect-ratio: 3 / 2;") &&
    !caseStudyHeroCss.includes("350 / 338") &&
    nextProjectTsx.includes('href="/#work"') &&
    nextProjectTsx.includes("TransitionLink") &&
    nextProjectTsx.includes("data-work-img"),
  "Req 23.2 & 23.8: CaseStudyHero places 3:2 cover above heroGrid with top padding clamp(96px, 10vw, 132px) and NextProject exposes TransitionLink + data-work-img"
);
assert(
  tocTsx.includes("IntersectionObserver") && caseStudyLayoutTsx.includes("<TableOfContents"),
  "Req 23.3: CaseStudyLayout renders scroll-spy TableOfContents"
);
assert(
  pageTransitionTsx.includes("TransitionProvider") &&
    pageTransitionTsx.includes("usePageTransition") &&
    pageTransitionTsx.includes("prefers-reduced-motion: reduce") &&
    pageTransitionTsx.includes("(2 / 3) * width") &&
    lenisProviderTsx.includes("window.__lenis") &&
    layoutTsx.includes("<TransitionProvider>"),
  "Req 23.8: PageTransition + LenisProvider target 3:2 top cover, synchronize scroll-to-top, and support reduced-motion"
);
assert(
  caseStudyLayoutTsx.includes("No image") &&
    caseStudyLayoutTsx.includes("case-study-media-3x2") &&
    caseStudyLayoutCss.includes("aspect-ratio: 3 / 2;") &&
    caseStudyLayoutCss.includes("grid-template-columns: 1fr;") &&
    !caseStudyLayoutCss.includes("aspect-ratio: 4 / 3;") &&
    !caseStudyLayoutCss.includes(".section:last-of-type"),
  "Req 23.6: /work/[slug] renders full-width 3:2 No image placeholders and real 3:2 media frames while preserving vertical spacing between sections"
);
assert(
  caseStudyLayoutTsx.includes('href={MOVED_SECTION_LINKS.contact}') &&
    quickServiceCtaTsx.includes("btn-solid") &&
    quickServiceCtaCss.includes("var(--color-surface-12)") &&
    quickServiceCtaCss.includes("var(--color-violet-9)") &&
    proseCss.includes("a:not(:global(.btn))"),
  "Req 30: QuickServiceCta links to relocated Contact with baseline contrast"
);
const siteTs = read("src/data/site.ts");
const pageTsx = read("src/app/page.tsx");
assert(
  layoutTsx.includes("<RetroAIBot />") &&
    !pageTsx.includes("<RetroAIBot") &&
    !workPageTsx.includes("<RetroAIBot") &&
    retroBotTsx.includes("data-lenis-prevent") &&
    retroBotTsx.includes("min-h-0") &&
    retroBotTsx.includes("overscroll-contain") &&
    aiModalTsx.includes("data-lenis-prevent") &&
    aiModalTsx.includes("min-h-0") &&
    aiModalTsx.includes("overscroll-contain"),
  "Req 22.4: RetroAIBot is mounted globally in layout.tsx with data-lenis-prevent scrollable messages"
);

assert(siteTs.includes('NEXT_PUBLIC_SERVICES !== "false"'), "Req 21: FEATURES.services respects NEXT_PUBLIC_SERVICES=false");
const servicesPage = read("src/app/services/page.tsx");
assert(
  !pageTsx.includes("<Services />") && !pageTsx.includes("<Contact />") &&
    servicesPage.includes("{FEATURES.services && <Services />}") && servicesPage.includes("<Contact />") &&
    siteTs.includes('contact: "/services#contact"'),
  "Req 30: both sections move to Services while Contact remains independent of the Services flag",
);

const contactSection = read("src/components/sections/Contact.tsx");
assert(servicesPage.indexOf("<Contact />") < servicesPage.indexOf("<Services />") &&
  contactSection.includes('headingId="contact-heading" pageHeading>') &&
  contactSection.includes('href="#services"') && contactSection.includes('Explore freelance services ↓') &&
  contactSection.includes("FEATURES.services &&") &&
  read("src/components/sections/Services.tsx").includes('href="#contact"'),
  "Final: Contact leads, flag gates exploration, offers return to Contact");
assert(read("src/components/sections/About.tsx").includes('<h1 id="about-heading" className={styles.aboutTitle}>'),
  "Final: About preserves title styling on H1");
for (const asset of ["social-preview.png", "projects/fazch/fazch-cover.webp", "projects/credit-risk/credit-risk-overview.webp", "Adam_Teja_CV_2026.pdf"]) {
  assert(fs.statSync(path.join(root, "public", asset)).size > 0, "Final: " + asset);
}
const social = read("src/config/siteUrl.ts");
assert(["/social-preview.png", "summary_large_image", "width: 1200", "height: 630"].every(value => social.includes(value)),
  "Final: large social card dimensions and URL");

const catalogPath = "/projects/fazch/catalog-cover.webp";
const catalog = fs.readFileSync(path.join(root, "public", catalogPath));
assert(read("src/components/sections/Work.tsx").includes(catalogPath) &&
  catalog.toString("ascii", 8, 16) === "WEBPVP8 " && catalog.length <= 400000 &&
  catalog.readUInt16LE(26) === 2400 && catalog.readUInt16LE(28) === 1800,
  "Home: 4:3 FAZCH catalog cover stays within the WebP budget");
assert(fs.readFileSync(path.join(root, "public", "Adam_Teja_CV_2026.pdf"))
  .equals(fs.readFileSync(path.join(root, "public", "CV 2026.pdf"))),
  "CV: both public URLs serve the same PDF");

assert(caseStudyHeroTsx.split("<header").length === 2 &&
  caseStudyHeroTsx.includes("data-case-study-cover") &&
  !caseStudyHeroTsx.includes("<StoreCapture") &&
  read("src/components/case-study/CaseStudyLayout.tsx").includes('<StoreCapture view="product" />'),
  "Req 50: one hero and separate product evidence");
const toolsSource = read("src/components/sections/Skills.tsx");
for (const name of ["figma", "figjam", "notion", "nextdotjs", "javascript", "typescript", "nodedotjs",
  "supabase", "kiro", "orca.png", "adobephotoshop", "adobeaftereffects", "adobepremierepro",
  "canva", "capcut.png", "adobeillustrator", "adobexd", "coreldraw"]) {
  assert(toolsSource.includes('"' + name + '"') &&
    fs.existsSync(path.join(root, "public/tools", name.includes(".") ? name : name + ".svg")),
    "Req 51: local mark for " + name);
}
const bubbleCss = read("src/components/Assistant.module.css");
assert(bubbleCss.includes("prefers-reduced-motion: no-preference") &&
  !bubbleCss.includes("infinite") && retroBotTsx.includes("launcher.current?.focus"),
  "Req 52: finite optional motion and focus return");

assert(bubbleCss.includes("var(--color-white)") && !/#[0-9a-f]{3,8}\b|rgba?\(/i.test(bubbleCss + retroBotTsx)
  && retroBotTsx.includes("window.visualViewport") && retroBotTsx.includes("dialog.showModal()")
  && retroBotTsx.includes("Resume conversation") && retroBotTsx.includes("getAIResponse(prompt)"),
  "Req 53: token palette, mobile dialog and resumable local assistant");

console.log(`\n=== Portfolio UI Refresh Suite: ${passed} passed, ${failed} failed ===`);
if (failed > 0) process.exit(1);
