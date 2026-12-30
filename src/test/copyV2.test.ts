/**
 * Copy v2, Technical SEO, Credentials, Conditional Contact, and AI Assistant v2 Verification Suite
 */
import assert from "node:assert";
import fs from "node:fs";
import path from "node:path";
import { profile, PROFILE_EXPERIENCE } from "../data/profile.ts";
import { proofItems, skillGroups, toolCategories } from "../data/skills.ts";
import { experience, education, LINKEDIN_CREDENTIALS_URL } from "../data/experience.ts";
import { principles, lifecycle, workflowMeta } from "../data/principles.ts";
import { services } from "../data/services.ts";
import {
  contactOptions,
  budgetOptions,
  isFreelanceContactOption,
  createWhatsAppUrl,
  FULL_TIME_CONTACT_OPTION,
} from "../data/contact.ts";
import { pageMetadata, resolveSiteUrl } from "../config/siteUrl.ts";
import { NAV } from "../data/site.ts";
import { getAIResponse } from "../components/ai-bot/knowledgeBase.ts";

let passed = 0;
function check(condition: boolean, message: string) {
  assert.ok(condition, message);
  console.log(`[PASS] ${message}`);
  passed++;
}

const root = process.cwd();
const read = (rel: string) => fs.readFileSync(path.join(root, rel), "utf-8");

// 1. Rules: Zero "Senior", zero "two pilot partners", zero banned terms in active Copy v2 files
const activeFiles = [
  "src/app/layout.tsx",
  "src/app/page.tsx",
  "src/app/sitemap.ts",
  "src/app/robots.ts",
  "src/data/site.ts",
  "src/data/profile.ts",
  "src/data/skills.ts",
  "src/data/experience.ts",
  "src/data/principles.ts",
  "src/data/services.ts",
  "src/data/contact.ts",
  "src/components/sections/Hero.tsx",
  "src/components/sections/About.tsx",
  "src/components/sections/Skills.tsx",
  "src/components/sections/Experience.tsx",
  "src/components/sections/Education.tsx",
  "src/components/sections/Philosophy.tsx",
  "src/components/sections/ArchSection.tsx",
  "src/components/sections/Services.tsx",
  "src/components/sections/Contact.tsx",
  "src/components/sections/Footer.tsx",
  "src/components/RetroAIBot.tsx",
  "src/components/ai-bot/AIChatModal.tsx",
  "src/components/ai-bot/knowledgeBase.ts",
];

const bannedTerms = [
  "Senior",
  "two pilot partners",
  "builds Anvieo with Next.js",
  "Token Architecture",
  "Kinetic Micro-Interactions",
  "Digital Product Architecture",
  "Design Systems Engineering",
  "Webpack",
  "serialize",
  "Initiate Collaboration",
  "Enterprise System",
  "Verified Credentials",
  "Mastered Competencies",
];

const approvedDescription = "I design product workflows and built FAZCH with AI-assisted development.";
check(profile.hero.description === approvedDescription, "Req 44: exact approved Hero description");
for (const file of activeFiles) {
  const src = read(file);
  for (const term of bannedTerms) {
    check(
      !src.toLowerCase().includes(term.toLowerCase()),
      `Rules: ${file} does not contain "${term}"`,
    );
  }
  check(!src.includes('href="#"') && !src.includes('href=""'), `Links: ${file} has zero "#" or empty hrefs`);
}

// 2. Technical SEO & Metadata
const layoutSrc = read("src/app/layout.tsx");
check(
  layoutSrc.includes("Adam Teja Diwangsa | Product & UI/UX Designer, Bogor"),
  "SEO: layout.tsx has exact Copy v2 title tag",
);
check(
  layoutSrc.includes(
    "Product & UI/UX Designer from Bogor, Indonesia. Designs in Figma, builds with Next.js and Supabase. Co-founder of Anvieo. Open to remote roles.",
  ),
  "SEO: layout.tsx has exact Copy v2 meta description",
);
const seo = read("src/config/siteUrl.ts");
for (const value of [undefined, "invalid", "http://localhost:3000", "https://wrong.example", "https://pradeaiklan.vercel.app/"]) {
  check(resolveSiteUrl(value, false) === "https://pradeaiklan.vercel.app", "Production origin " + value);
}
check(resolveSiteUrl(undefined, true) === "http://localhost:3000" &&
  resolveSiteUrl("http://localhost:4010/", true) === "http://localhost:4010", "Development origin");
const study = pageMetadata("/work/fazch", "FAZCH", "Mobile shopping");
check(String(study.alternates?.canonical).endsWith("/work/fazch") &&
  study.openGraph?.url === study.alternates?.canonical &&
  study.twitter?.title === "FAZCH" && study.openGraph?.description === "Mobile shopping",
  "Req 36: case study metadata stays route-specific");
check(layoutSrc.includes("pageMetadata(") && seo.includes("NEXT_PUBLIC_SITE_URL"), "SEO: layout.tsx uses NEXT_PUBLIC_SITE_URL");
check(seo.includes('locale: "en_US"'), "SEO: shared metadata sets og:locale en_US");
check(
  seo.includes('alt: "Adam Teja Diwangsa, Product & UI/UX Designer"'),
  "SEO: shared metadata sets og:image:alt",
);
check(layoutSrc.includes('"@type": "Person"'), "SEO: layout.tsx embeds Person JSON-LD");
check(
  layoutSrc.includes("https://www.linkedin.com/in/adamtejadiwangsa") &&
    layoutSrc.includes("https://www.behance.net/adamtejadiwangsa"),
  "SEO: JSON-LD and profile use updated LinkedIn and Behance URLs",
);

const sitemapSrc = read("src/app/sitemap.ts");
const robotsSrc = read("src/app/robots.ts");
check(
  sitemapSrc.includes('import { SITE_URL } from "@/config/siteUrl"') && sitemapSrc.includes('dynamic = "force-static"'),
  "SEO: sitemap.ts uses NEXT_PUBLIC_SITE_URL and is static-export compatible",
);
check(
  robotsSrc.includes('import { SITE_URL } from "@/config/siteUrl"') && robotsSrc.includes('dynamic = "force-static"'),
  "SEO: robots.ts uses NEXT_PUBLIC_SITE_URL and is static-export compatible",
);

// 3. Hero, Nav, Marquee, About
check(
  NAV.map((n) => n.label).join(",") ===
    "Work,Experience,About,Resume,Contact" &&
    read("src/components/sections/Footer.tsx").includes("FEATURES.services &&"),
  "Nav: primary links and flag-controlled Services in footer",
);
check(
  profile.availabilityText === "Open to remote Product & UI/UX roles",
  "Shared availability remains unchanged",
);
check(
  profile.headline === "From user research to shipped products.",
  "Hero: H1 matches Copy v2 without name",
);
const heroSrc = read("src/components/sections/Hero.tsx");
check(profile.hero.experience === "7+ years in creative design · UI/UX since 2024" &&
  profile.hero.availability === "Open to remote roles" &&
  heroSrc.indexOf("View Selected Work") < heroSrc.indexOf("Download CV") &&
  heroSrc.indexOf("Download CV") < heroSrc.indexOf(">Contact</a>"),
  "Req 36: Hero experience, availability and CTA order");
check(
  heroSrc.includes("aria-label={profile.headline}") &&
    heroSrc.includes('<ParticleText text="shipped" />') &&
    heroSrc.includes("View Selected Work") &&
    heroSrc.includes("Download CV") &&
    heroSrc.includes("profile.resume"),
  "Hero: single DOM H1 aria-label, ParticleText 'shipped', and 3 CTAs including Download CV",
);
check(proofItems.length === 12 && proofItems[0] === "Product Design" && proofItems[11] === "Spec-Driven Development", "Marquee: 12 Copy v2 items in exact order");
check(profile.bioParagraphs.length === 3, "AboutBioScroll: 3 Copy v2 narrative paragraphs");
check(profile.stats.length === 4 && profile.stats[0].label === "Years in creative design", "About: 4 LinkedIn-verified stats paired with creative design");
check(fs.existsSync(path.join(root, "public/about.png")), "About: public/about.png portrait exists");

// 4. Skills & Tools
check(skillGroups.length === 4 && skillGroups[3].secondary === true, "Skills: 4 groups with secondary Graphic & Brand");
const dailyTools = toolCategories.flatMap((c) => c.tools).filter((t) => t.daily).map((t) => t.name);
check(
  ["Figma", "FigJam", "Notion", "Next.js", "TypeScript / JavaScript", "Supabase", "AWS Kiro"].every((t) =>
    dailyTools.length === 0 && toolCategories.some(c => c.tools.some(tool => tool.name === t)),
  ),
  "Tools: no unverified Daily badges, retain Figma, FigJam, Notion, Next.js, TypeScript, Supabase, AWS Kiro",
);

const career = read("src/components/sections/Experience.tsx");
check(career.includes("jobs(experience.slice(0, 3))") && career.includes("jobs(experience.slice(3))") &&
  !career.includes(" open=") && ["role", "company", "dates", "employmentType", "location", "description", "outcomes", "tools"]
    .every(field => career.includes("job." + field)), "Req 38: 3+4 closed disclosures retain every job field");
check(experience.filter(job => job.company === "Self-employed").map(job => job.dates.slice(0, 8)).join() ===
  "Nov 2024,Nov 2019", "Req 38: distinct freelance periods");

// 5. Experience & Verified Credentials
check(experience.length === 7, "Experience: 7 LinkedIn entries (2018 – Present)");
check(PROFILE_EXPERIENCE.careerPeriod === "2018 — Present", "Experience: careerPeriod is 2018 — Present");
check(
  experience[0].company === "Anvieo" &&
    experience[0].outcomes.some((o) => o.includes("GARDA AI") && o.includes("Digdaya x Bank Indonesia")),
  "Experience: Anvieo retains GARDA AI module + Digdaya x Bank Indonesia pitch video",
);

const expectedCredIds = [
  "432UIUX1352024-BG",
  "432UIUX1352024",
  "1986/PLT2260383/PRACTITIONER/2026",
  "0486/PLT2260383/ESSENTIAL/2026",
  "6RPN772OQX2M",
  "GRX5W7Q12Z0M",
  "0LZ0JR0GQX65",
  "07Z6Q4MDMZQR",
  "GRX5W5N8RZ0M",
  "81P2OE9QQZOY",
];
const allCredIds = education.flatMap((e) => [e.credentialId, e.secondaryCredentialId]).filter(Boolean);
for (const id of expectedCredIds) {
  check(allCredIds.includes(id), `Credentials: verified ID ${id} present`);
}
const verifiedUrlsCount = education.filter((e) => Boolean(e.verifyUrl)).length;
check(verifiedUrlsCount === 6, "Credentials: only the 6 Dicoding certificates have verifyUrl");
check(LINKEDIN_CREDENTIALS_URL === "https://www.linkedin.com/in/adamtejadiwangsa", "Credentials: LinkedIn URL matches");

// 6. Design Approach, Current Workflow (5 steps), Services, Contact, Footer
check(principles.length === 4 && principles[0].title === "Research-led", "Approach: 4 Copy v2 pillars");
check(
  lifecycle.length === 5 &&
    lifecycle.map((s) => s.title).join(",") === "Discover,Specify,Design,Build,Review & Ship",
  "Workflow: 5 steps Discover -> Specify -> Design -> Build -> Review & Ship",
);
check(workflowMeta.closing === "Spec first. Agent-built. Human-reviewed.", "Workflow: Copy v2 closing line");
check(services.length === 2 && services[1].name === "Brand & Graphic Design", "Services: 2 compact freelance services");

check(contactOptions[0] === FULL_TIME_CONTACT_OPTION, "Contact: Full-time / Contract role is first");
check(!isFreelanceContactOption(FULL_TIME_CONTACT_OPTION), "Contact: Budget hidden for Full-time / Contract role");
check(isFreelanceContactOption("Product Design (Web App / SaaS)"), "Contact: Budget shown for freelance options");
check(budgetOptions.length === 4 && budgetOptions[0] === "Not sure yet", "Contact: 4 clean Budget options");
const ftUrl = decodeURIComponent(
  createWhatsAppUrl("6285819699796", {
    name: "Jane",
    email: "jane@co.com",
    service: FULL_TIME_CONTACT_OPTION,
    budget: "",
    brief: "Hiring for remote Product Designer.",
  }),
);
check(!ftUrl.includes("Budget:"), "Contact: WhatsApp URL omits Budget when empty");
const flUrl = decodeURIComponent(
  createWhatsAppUrl("6285819699796", {
    name: "Jane",
    email: "jane@co.com",
    service: "Product Design (Web App / SaaS)",
    budget: "$1,000 – $3,000",
    brief: "Need a web app MVP.",
  }),
);
check(flUrl.includes("Budget: $1,000 – $3,000"), "Contact: WhatsApp URL includes Budget when provided");

// 7. AI Assistant v2
const botSrc = read("src/components/RetroAIBot.tsx");
const modalSrc = read("src/components/ai-bot/AIChatModal.tsx");
for (const [name, s] of [["RetroAIBot", botSrc], ["AIChatModal", modalSrc]]) {
  check(s.includes("Adam Teja AI Assistant"), `AI Assistant: ${name} title is Adam Teja AI Assistant`);
  check(s.includes("Portfolio guide"), `AI Assistant: ${name} subtitle is Portfolio guide`);
  check(s.includes("Answers are based on this portfolio only."), `AI Assistant: ${name} footer matches`);
  const prompts = name === "RetroAIBot"
    ? ["Explore Adam's projects", "Skills & experience", "Freelance services", "Contact Adam"]
    : ["How does he work?"];
  for (const prompt of prompts) check(s.includes(prompt), `${name} supports ${prompt}`);
}

const bgAns = getAIResponse("What is Adam’s background?");
check(
  bgAns.text.includes("creative design") &&
    bgAns.text.includes("Anvieo") &&
    !bgAns.text.toLowerCase().includes("senior") &&
    !bgAns.text.includes("94.2"),
  "AI KB: background response strictly matches Copy v2",
);
const workAns = getAIResponse("How does he work?");
check(
  workAns.text.includes("Spec-Driven Product Workflow") &&
    workAns.text.includes("Review & Ship") &&
    !workAns.text.includes("Maze") &&
    !workAns.text.includes("WCAG"),
  "AI KB: workflow response uses 5 steps without Maze/WCAG claims",
);
const contactAns = getAIResponse("How can I contact him?");
check(contactAns.whatsappButton === true && contactAns.text.includes("pradea.dg@gmail.com"), "AI KB: contact response returns WhatsApp CTA and email");
const projects = getAIResponse("Explore Adam's projects");
check(["[FAZCH](/work/fazch)", "Pre-launch", "[Credit Risk Management Dashboard](/work/credit-risk-management)", "Concept"]
  .every(term => projects.text.includes(term)) && !/\d|%/.test(projects.text),
  "Req 53: project summaries link both studies without invented results");
for (const [question, expected, next] of [
  ["Explore Adam's projects", "storefront", "Next.js"],
  ["Skills & experience", "creative design", "FAZCH"],
  ["Freelance services", "Brand & Graphic Design", "WhatsApp"],
  ["Contact Adam", "mailto:", "Product & UI/UX Design"],
]) {
  const answer = getAIResponse(question);
  check(answer.text.includes(expected) && getAIResponse(answer.followUp ?? "").text.includes(next),
    `Req 53: ${question} and follow-up`);
}
const holdAns = getAIResponse("Tell me about Ngelola and SUS 94.2%");
check(
  !holdAns.text.toLowerCase().includes("ngelola") &&
    !holdAns.text.includes("94.2") &&
    !holdAns.text.toLowerCase().includes("sus"),
  "AI KB: refuses Ngelola/unproven metrics while Work is on hold",
);

// 8. Anvieo Case Study (/work/anvieo) assets, copy rules & forbidden terms check
const anvieoFiles = [
  "src/data/work.ts",
  "src/components/sections/WorkCard.tsx",
  "src/components/case-study/CaseStudyLayout.tsx",
  "src/components/case-study/CaseStudyHero.tsx",
  "src/components/case-study/TableOfContents.tsx",
  "src/components/case-study/ResearchQuote.tsx",
  "src/components/case-study/RevealSection.tsx",
  "src/components/case-study/QuickServiceCta.tsx",
  "src/components/case-study/NextProject.tsx",
  "src/components/motion/PageTransition.tsx",
];
const anvieoForbiddenTerms = [
  "Senior",
  "GT Wash",
  "4+ hours/day",
  "90%",
  "two pilot partners",
  "Kompost",
  "ISO 27001",
  "SOC 2",
  "SLA 99.9%",
  "builds Anvieo with Next.js",
  "anvieo.com",
];

for (const file of anvieoFiles) {
  const src = read(file);
  for (const term of anvieoForbiddenTerms) {
    check(
      !src.toLowerCase().includes(term.toLowerCase()),
      `Anvieo rules: ${file} does not contain "${term}"`,
    );
  }
}

for (const asset of [
  "public/projects/anvieo/anvieo-mark-light.png",
  "public/projects/anvieo/anvieo-mark-dark.png",
  "public/projects/anvieo/anvieo-msme-couple.png",
]) {
  check(fs.existsSync(path.join(root, asset)), `Anvieo asset exists: ${asset}`);
}

const workTs = read("src/data/work.ts");
check(JSON.stringify(experience.map(job => [job.dates, job.role, job.company])) === JSON.stringify([
  ["Apr 2026 – Present", "Co-founder & Product Designer", "Anvieo"],
  ["Nov 2024 – Present", "Product & UI/UX Designer", "Self-employed"],
  ["Oct 2024 – Present", "Creative Designer", "PT Shin Teknologi Indonesia"],
  ["Nov 2019 – Nov 2024", "Graphic Designer", "Self-employed"],
  ["Jun 2022 – Aug 2024", "Graphic Designer", "Dika’s Studio"],
  ["Jan 2019 – Jan 2022", "Graphic Designer", "PT S.I.P Media"],
  ["Jul 2018 – Jan 2019", "Graphic Designer", "PT Corona Promo"],
]), "Req 41: all seven approved dates, titles and employers remain exact");
const claims = ["work", "profile", "portfolioData", "experience", "fazch", "services", "skills"]
  .map(name => read("src/data/" + name + ".ts")).join("\n");
check(!/34\.5|98\.8|86\.5|94\.2|68%|250K|73K|150\+|80\+|100\+|Runner-Up|Brand Recall|under 2 seconds|25 minutes|52 unit|high-conversion/i.test(claims),
  "Req 40: no unsupported performance, audience, attribution or test claims");
check(experience.every(job => job.outcomes.length > 0 && job.outcomes.length <= 2 &&
  !job.outcomes.includes(job.description)), "Req 41: concise, distinct experience details");
check(profile.hero.description.includes("FAZCH") && profile.hero.description.includes("AI-assisted") &&
  profile.role.startsWith("Product"), "Req 44: product design and flagship visible in hero copy");
check(read("src/components/case-study/CaseStudyHero.tsx").includes("Live checkout remains unverified") &&
  !read("src/components/case-study/CaseStudyLayout.tsx").includes("Measurable Impact"),
  "Req 43: distinguish live checkout from synthetic checks and scope from impact");
check(
  workTs.includes('slug: "anvieo"') &&
    !workTs.includes("64+ million") && workTs.includes("Staff and shifts") &&
    workTs.includes("PT Pixel Perdana Jaya") &&
    workTs.includes("HR-First SaaS"),
  "Anvieo data: includes /work/anvieo, HR scope instead of macro stat, PT Pixel Perdana Jaya, and HR-First SaaS",
);

const caseStudyLayoutSrc = read("src/components/case-study/CaseStudyLayout.tsx");
const caseStudyHeroSrc = read("src/components/case-study/CaseStudyHero.tsx");
check(
  caseStudyLayoutSrc.includes("No image") &&
    caseStudyLayoutSrc.includes("Simplified MSME Registration") &&
    caseStudyLayoutSrc.includes("GARDA AI") &&
    caseStudyHeroSrc.indexOf("data-cover-container") < caseStudyHeroSrc.indexOf("heroGrid"),
  "Anvieo Case Study: places cover above heroGrid and renders clean 3:2 full-width No image placeholder slots",
);

// 9. Credit Risk Management Concept Case Study (/work/credit-risk-management) replacing Fintech Nexus
for (const asset of [
  "public/projects/credit-risk/credit-risk-overview.png",
  "public/projects/credit-risk/credit-risk-queue-decision-log.jpg",
  "public/projects/credit-risk/credit-risk-decision-tree.jpg",
  "public/projects/credit-risk/credit-risk-information-architecture.jpg",
]) {
  check(fs.existsSync(path.join(root, asset)), `Credit Risk asset exists: ${asset}`);
}

check(
  workTs.includes('slug: "credit-risk-management"') &&
    workTs.includes('caseStudyHref: "/work/credit-risk-management"') &&
    workTs.includes("Concept Case Study · Self-Initiated") &&
    workTs.includes("In Exploration") &&
    workTs.includes("Design Goal") &&
    workTs.includes("~30s") &&
    !workTs.includes("Fintech Nexus") &&
    !workTs.includes("fintech-nexus-app") &&
    !workTs.includes("wealth-management"),
  "Credit Risk data: replaces Fintech Nexus with Concept Case Study (Self-Initiated), In Exploration, and ~30s Design Goal",
);

const kbSrc = read("src/components/ai-bot/knowledgeBase.ts");
check(
  !kbSrc.includes("Fintech Nexus") && !kbSrc.includes("fintech-nexus") && !kbSrc.includes("wealth-management"),
  "AI KB: contains zero references to removed Fintech Nexus / wealth-management",
);

console.log(`\n=== Copy v2 Suite: ${passed} passed ===`);
