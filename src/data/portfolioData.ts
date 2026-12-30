import { experience } from "./experience";
import { profile, PROFILE_EXPERIENCE } from "./profile";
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
  skills: { name: string; highlight?: boolean }[];
}

export const PERSONAL_INFO = {
  name: "Adam Teja",
  alias: "Pradea",
  fullName: "Adam Teja D",
  role: "Product & UI/UX Designer",
  experienceYears: PROFILE_EXPERIENCE.years,
  location: "Bogor, West Java, Indonesia",
  tagline: profile.hero.description,
  bio: profile.intro,
  philosophy: profile.aboutTitle,
  contacts: {
    email: "pradea.dg@gmail.com",
    whatsapp: "+62 858-1969-9796",
    whatsappUrl: "https://wa.me/6285819699796",
    linkedin: "Pradea DG",
    linkedinUrl: "https://linkedin.com/in/pradea-dg",
    behance: "Pradea",
    behanceUrl: "https://behance.net/pradea",
  },
  stats: profile.stats.map(({ value, label, detail }) => ({ value, label, description: detail }))
};

export const CASE_STUDIES: CaseStudy[] = getVisibleWork();

export const EXPERIENCES: ExperienceItem[] = experience.map((job) => ({
  id: "exp-" + job.dates.slice(0, 8).replace(" ", "-"),
  role: job.role,
  company: job.company,
  location: job.location,
  period: job.dates,
  isCurrent: job.isCurrent,
  badge: job.employmentType,
  summary: job.description,
  keyAchievements: [...job.outcomes],
  tools: [...job.tools],
}));

export const EDUCATION_LIST = [
  {
    id: "edu-dicoding",
    degree: "UX design training",
    institution: "Dicoding Indonesia",
    period: "2026",
    badge: "UX training",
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
      { name: "User Research & Interviews", highlight: true },
      { name: "User Flow & Information Architecture", highlight: true },
      { name: "Wireframing & Low-Fi Ideation", highlight: true },
      { name: "High-Fidelity Interactive Prototyping", highlight: true },
      { name: "Design Systems & Token Architecture", highlight: true },
      { name: "Mobile App Design (iOS & Android)", highlight: true },
      { name: "Responsive Web Design", highlight: true },
      { name: "Usability Testing & Heuristic Review", highlight: false },
      { name: "Accessibility Standards (WCAG 2.1)", highlight: false },
    ]
  },
  {
    category: "Graphic & Brand Systems",
    description: "Visual identity engineering, marketing assets, and multi-channel campaign creative direction.",
    skills: [
      { name: "Brand Identity & Guidelines", highlight: true },
      { name: "Social Media & Growth Creatives", highlight: true },
      { name: "Presentation & Pitch Decks", highlight: false },
      { name: "Vector Illustration & Iconography", highlight: false },
      { name: "Packaging & Print Production", highlight: false },
      { name: "Marketing Visual Systems", highlight: true },
    ]
  }
];

export const TOOL_STACK = [
  { name: "Figma", category: "UI/UX & Prototyping", proficiency: "Design", icon: "Figma" },
  { name: "Adobe Photoshop", category: "Graphic & Photo", proficiency: "Design", icon: "Image" },
  { name: "Adobe Illustrator", category: "Vector & Branding", proficiency: "Design", icon: "PenTool" },
  { name: "Adobe XD", category: "UI Design", proficiency: "Workflow", icon: "Layout" },
  { name: "Figjam", category: "Workflows & Flows", proficiency: "Design", icon: "GitFork" },
  { name: "Notion", category: "Product & Project Docs", proficiency: "Design", icon: "FileText" },
  { name: "Maze", category: "Usability Testing", proficiency: "Workflow", icon: "CheckSquare" },
  { name: "Canva Pro", category: "Rapid Templates", proficiency: "Design", icon: "Palette" },
  { name: "CapCut", category: "Motion & Reels", proficiency: "Workflow", icon: "Video" },
  { name: "CorelDraw", category: "Print Production", proficiency: "Workflow", icon: "Printer" },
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
