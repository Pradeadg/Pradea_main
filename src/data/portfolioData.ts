import { PROFILE_EXPERIENCE } from "./profile";
import { getVisibleWork, type WorkItem } from "./work";

export type CaseStudy = WorkItem;

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  isCurrent: boolean;
  badge: string;
  summary: string;
  keyAchievements: string[];
  tools: string[];
}

export interface SkillCategory {
  category: string;
  description: string;
  skills: { name: string; level: number; highlight?: boolean }[];
}

export const PERSONAL_INFO = {
  name: "Adam Teja",
  alias: "Pradea",
  fullName: "Adam Teja D",
  role: "Product & UI/UX Designer",
  experienceYears: PROFILE_EXPERIENCE.years,
  location: "Bogor, West Java, Indonesia",
  tagline: "Crafting High-Conversion Digital Products & Scalable Design Systems with Kinetic Elegance.",
  bio: `Product & UI/UX Designer with ${PROFILE_EXPERIENCE.yearsText} of experience transforming complex problem spaces into conversion-driven, scalable digital products for SaaS, Fintech, and high-growth ecosystems. Rooted in user-centered design, modern design systems, and hyper-dynamic visual storytelling.`,
  philosophy: "I bridge the sweet spot between human empathy, business metrics, and engineering precision. Every pixel, motion curve, and state transition should solve a user goal and accelerate product growth.",
  contacts: {
    email: "pradea.dg@gmail.com",
    whatsapp: "+62 858-1969-9796",
    whatsappUrl: "https://wa.me/6285819699796",
    linkedin: "Pradea DG",
    linkedinUrl: "https://linkedin.com/in/pradea-dg",
    behance: "Pradea",
    behanceUrl: "https://behance.net/pradea",
  },
  stats: [
    { value: PROFILE_EXPERIENCE.years, label: "Years Experience", description: "In Digital Product & Visual Systems" },
    { value: "80+", label: "Completed Projects", description: "Web, Mobile & Brand Interfaces" },
    { value: "73K+", label: "Community Reach", description: "Social Assets & Launch Campaigns" },
    { value: "150+", label: "Monthly Assets", description: "Canva, Freepik & CapCut Marketplace" },
  ]
};

export const CASE_STUDIES: CaseStudy[] = getVisibleWork();

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "exp-shin",
    role: "Creative Designer",
    company: "PT Shin Teknologi Indonesia",
    location: "Bogor, Indonesia",
    period: "2024 — Present",
    isCurrent: true,
    badge: "Current Role",
    summary: "Leading brand identity systems, product launch collateral, and high-impact digital social experiences for high-growth tech and consumer product lines.",
    keyAchievements: [
      "Designed and published 100+ high-quality social media assets for a 73K+ follower community.",
      "Conducted thorough market and visual research to establish viral launch strategies for Touchless Shampoo product lines.",
      "Created rigorous brand guidelines for 5+ product lines covering logos, packaging, labels, and apparel.",
      "Managed content editorial pipelines in synchronization with cross-functional marketing teams."
    ],
    tools: ["Adobe Creative Suite", "Figma", "Notion", "Excel"]
  },
  {
    id: "exp-freelance",
    role: "Freelance Graphic & UI/UX Designer",
    company: "Pradea Design Studio",
    location: "Remote / Indonesia",
    period: "2020 — Present",
    isCurrent: true,
    badge: PROFILE_EXPERIENCE.practiceBadge,
    summary: "Delivering end-to-end digital product designs, comprehensive brand identities, and high-conversion web/mobile interfaces for startups and enterprises.",
    keyAchievements: [
      "Completed 80+ client design projects across SaaS, Fintech, e-commerce, and lifestyle industries.",
      "Designed responsive UI/UX for web and mobile apps with strict focus on WCAG accessibility, intuitive user flows, and conversion paths.",
      "Conducted user research, wireframing, low-to-high fidelity interactive prototyping, and seamless developer handoff specs."
    ],
    tools: ["Figma", "Adobe Photoshop", "Adobe Illustrator", "Maze", "Figjam"]
  },
  {
    id: "exp-dika",
    role: "Creative Designer",
    company: "Dika's Studio",
    location: "Bogor, Indonesia",
    period: "2022 — 2024",
    isCurrent: false,
    badge: "2 Years",
    summary: "Spearheaded digital asset creation and marketplace publishing pipelines for global design distribution platforms.",
    keyAchievements: [
      "Designed 150+ digital assets monthly for Canva Creator, Freepik, and CapCut platforms.",
      "Collaborated with studio directors to ensure premium aesthetic standards and high marketplace conversion.",
      "Produced sticker packs, customizable templates, and motion visual elements."
    ],
    tools: ["Adobe Creative Suite", "Canva", "CapCut", "Illustrator"]
  },
  {
    id: "exp-sip",
    role: "Graphic & UI Design",
    company: "PT S.I.P Media",
    location: "Bogor, Indonesia",
    period: "2019 — 2022",
    isCurrent: false,
    badge: "3 Years",
    summary: "Designed UI interfaces for internal enterprise software, client mobile/web applications, and sensitive government-grade solutions.",
    keyAchievements: [
      "Crafted mobile and web UI interfaces focused on clarity, visual hierarchy, and frictionless user tasks.",
      "Created company visual identity systems, corporate presentations, and custom icon sets.",
      "Developed comprehensive user manuals, onboarding guidebooks, and presentation decks.",
      "Maintained strict data confidentiality for government-related projects under NDA workflows."
    ],
    tools: ["Adobe XD", "Adobe Creative Suite", "Excel", "Illustrator"]
  },
  {
    id: "exp-corona",
    role: "Printing Machine Operation & Graphic Design",
    company: "PT Corona Promo",
    location: "Bogor, Indonesia",
    period: "2018 — 2019",
    isCurrent: false,
    badge: "1 Year",
    summary: "Managed precision prepress design, large-format printing equipment, and custom commercial merchandise production.",
    keyAchievements: [
      "Designed custom promotional banners, vector stickers, and print marketing collaterals.",
      "Supervised finishing and cutting machinery for flawless high-volume output."
    ],
    tools: ["CorelDraw", "Printing Machinery", "Finishing Tools"]
  }
];

export const EDUCATION_LIST = [
  {
    id: "edu-dicoding",
    degree: "UX Design Fundamentals",
    institution: "Dicoding Indonesia",
    period: "2026",
    badge: "UX Certification",
    skillsLearned: ["User Research & Personas", "Empathy Mapping", "User Journey Mapping", "Usability Testing & Heuristics", "Collaborative Product Workflows"]
  },
  {
    id: "edu-rakamin",
    degree: "Fullstack UI/UX Bootcamp",
    institution: "Rakamin Academy — Bogor",
    period: "2024",
    badge: "Intensive Bootcamp",
    skillsLearned: ["Design Research", "Low-to-High Wireframing", "Figma Prototyping", "User Testing & Validation", "Capstone: Ngelola Document Hub"]
  },
  {
    id: "edu-amaliah",
    degree: "Vocational High School in Multimedia",
    institution: "SMK Amaliah 1 — Kab. Bogor",
    period: "2015 — 2018",
    badge: "Multimedia Major",
    skillsLearned: ["Graphic Design Fundamentals", "Digital Media & Typography", "Audio-Visual Editing", "Vector & Raster Systems"]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Product & UI/UX Design",
    description: "End-to-end user-centered product discovery, architecture, prototyping, and accessibility validation.",
    skills: [
      { name: "User Research & Interviews", level: 92, highlight: true },
      { name: "User Flow & Information Architecture", level: 95, highlight: true },
      { name: "Wireframing & Low-Fi Ideation", level: 98, highlight: true },
      { name: "High-Fidelity Interactive Prototyping", level: 96, highlight: true },
      { name: "Design Systems & Token Architecture", level: 94, highlight: true },
      { name: "Mobile App Design (iOS & Android)", level: 95, highlight: true },
      { name: "Responsive Web Design", level: 96, highlight: true },
      { name: "Usability Testing & Heuristic Review", level: 90, highlight: false },
      { name: "Accessibility Standards (WCAG 2.1)", level: 88, highlight: false },
    ]
  },
  {
    category: "Graphic & Brand Systems",
    description: "Visual identity engineering, marketing assets, and multi-channel campaign creative direction.",
    skills: [
      { name: "Brand Identity & Guidelines", level: 96, highlight: true },
      { name: "Social Media & Growth Creatives", level: 98, highlight: true },
      { name: "Presentation & Pitch Decks", level: 92, highlight: false },
      { name: "Vector Illustration & Iconography", level: 90, highlight: false },
      { name: "Packaging & Print Production", level: 88, highlight: false },
      { name: "Marketing Visual Systems", level: 94, highlight: true },
    ]
  }
];

export const TOOL_STACK = [
  { name: "Figma", category: "UI/UX & Prototyping", proficiency: "Expert", icon: "Figma" },
  { name: "Adobe Photoshop", category: "Graphic & Photo", proficiency: "Expert", icon: "Image" },
  { name: "Adobe Illustrator", category: "Vector & Branding", proficiency: "Expert", icon: "PenTool" },
  { name: "Adobe XD", category: "UI Design", proficiency: "Advanced", icon: "Layout" },
  { name: "Figjam", category: "Workflows & Flows", proficiency: "Expert", icon: "GitFork" },
  { name: "Notion", category: "Product & Project Docs", proficiency: "Expert", icon: "FileText" },
  { name: "Maze", category: "Usability Testing", proficiency: "Advanced", icon: "CheckSquare" },
  { name: "Canva Pro", category: "Rapid Templates", proficiency: "Expert", icon: "Palette" },
  { name: "CapCut", category: "Motion & Reels", proficiency: "Advanced", icon: "Video" },
  { name: "CorelDraw", category: "Print Production", proficiency: "Advanced", icon: "Printer" },
];

export const DESIGN_PRINCIPLES = [
  {
    num: "01",
    title: "Empathy-First Problem Solving",
    description: "Deep user research and heuristic insights precede any visual decision. We solve real user friction points before polishing surfaces."
  },
  {
    num: "02",
    title: "Atomic & Scalable Token Systems",
    description: "Design systems must be living, accessible, and structured with systematic tokens for effortless developer handoff and multi-platform consistency."
  },
  {
    num: "03",
    title: "Conversion-Oriented Aesthetics",
    description: "Beauty with measurable intent. Visual hierarchy, micro-interactions, and clear affordances drive key metrics and business success."
  },
  {
    num: "04",
    title: "Kinetic & Tactile Feedback",
    description: "Subtle micro-animations, purposeful physics, and delightful transitions give interfaces a living, responsive feel."
  }
];
