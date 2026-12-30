/**
 * Single source of truth for Adam Teja Diwangsa's career experience and Copy v2 profile content.
 * Truth source: LinkedIn final. Every "7+ years" reference is paired with "creative design".
 */
export const PROFILE_EXPERIENCE = {
  years: "7+",
  yearsNumeric: 7,
  yearsLabel: "7+ years in creative design",
  yearsText: "7+ years in creative design",
  uiuxFocusStartYear: 2024,
  startYear: 2018,
  careerPeriod: "2018 — Present",
  practiceBadge: "7+ years in creative design",
} as const;

export const profile = {
  name: "Adam Teja Diwangsa",
  shortName: "Adam Teja",
  fullName: "Adam Teja Diwangsa",
  brand: "Pradea",
  role: "Product & UI/UX Designer",
  location: "Bogor, West Java, Indonesia",
  locationShort: "Bogor, Indonesia",
  timezone: "GMT+7",
  email: "pradea.dg@gmail.com",
  whatsapp: "6285819699796",
  whatsappLabel: "+62 858-1969-9796",
  behance: "https://www.behance.net/adamtejadiwangsa",
  linkedin: "https://www.linkedin.com/in/adamtejadiwangsa",
  experience: {
    creativeStart: PROFILE_EXPERIENCE.startYear,
    uiuxStart: PROFILE_EXPERIENCE.uiuxFocusStartYear,
  },
  photo: "/about.png",
  photoAlt: "Adam Teja Diwangsa, Product & UI/UX Designer based in Bogor, Indonesia",
  resume: "/Adam_Teja_CV_2026.pdf",
  eyebrowLeft: "Co-founder, Anvieo",
  eyebrowRight: "Bogor, Indonesia",
  hero: {
    description: "I design intuitive digital experiences for SaaS, enterprise systems, and e-commerce.",
    experience: "7+ years in creative design · UI/UX since 2024",
    availability: "Open to remote roles",
  },
  headline: "From user research to shipped products.",
  intro:
    "I’m a Product & UI/UX Designer with 7+ years in creative design and a focus on UI/UX since 2024. I design in Figma and build with Next.js, Tailwind CSS, and Supabase, so handoff stays clean.",
  availabilityText: "Open to remote Product & UI/UX roles",
  aboutTitle: "I turn messy problems into clear, usable products.",
  aboutClosingCta: "Open to full-time or remote roles. Let’s talk.",
  bioParagraphs: [
    "I started in graphic design in 2018, working on print production, branding, and social content. At PT S.I.P Media I moved into interface work, designing mobile and web applications with a focus on clear visual hierarchy, before focusing full-time on UI/UX and product design in 2024 to take on new challenges in the tech industry.",
    "I completed Rakamin Academy’s UI/UX Full Stack bootcamp in 2024 as Runner-Up for Best Final Project Team, followed by training in AI-assisted development and front-end engineering. Today my workflow is spec-driven: I write the spec first, use AI agents to accelerate drafts and builds, and review every stage by hand.",
    "I’m also co-founder and Product Designer at Anvieo, an ERP + AI platform, focusing on light, responsive, inclusive interfaces that grassroots communities can adopt with low cognitive load alongside our engineering lead.",
  ],
  stats: [
    {
      value: PROFILE_EXPERIENCE.years,
      label: "Years in creative design",
      detail: "Branding, UI, and product design",
    },
    {
      value: "80+",
      label: "Projects delivered",
      detail: "Small businesses and startup brands",
    },
    {
      value: "100+",
      label: "Social media assets",
      detail: "For a 73K+ follower community",
    },
    {
      value: "150+",
      label: "Assets per month",
      detail: "Canva Creator, Freepik, and CapCut marketplaces",
    },
  ],
};

export function getExperienceYears(start: number | null, currentYear: number) {
  return start === null || start > currentYear ? null : currentYear - start;
}
