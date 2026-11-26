/**
 * Single source of truth for Adam Teja's career experience numbers and profile copy.
 * Canonical experience value: 7+ years (started ~2019).
 */
export const PROFILE_EXPERIENCE = {
  years: "7+",
  yearsNumeric: 7,
  yearsLabel: "7+ Years",
  yearsText: "7+ years",
  startYear: 2019,
  careerPeriod: "2019 — Present",
  practiceBadge: "7+ Years Practice",
} as const;

export const profile = {
  name: "Adam Teja Diwangsa",
  shortName: "Adam Teja",
  fullName: "Adam Teja D",
  brand: "Pradea",
  role: "Product & UI/UX Designer",
  location: "Bogor, West Java, Indonesia",
  email: "pradea.dg@gmail.com",
  whatsapp: "6285819699796",
  whatsappLabel: "+62 858-1969-9796",
  behance: "https://behance.net/pradea",
  linkedin: "https://linkedin.com/in/pradea-dg",
  experience: {
    professionalStart: PROFILE_EXPERIENCE.startYear,
    uxStart: PROFILE_EXPERIENCE.startYear,
  },
  photo: "/about.png",
  resume: "/Adam_Teja_CV_2026.pdf",
  headline:
    "Crafting End-to-End Digital Products with Design Precision & Agentic AI.",
  intro:
    `Product & UI/UX Designer with ${PROFILE_EXPERIENCE.yearsText} of experience turning complex problems into scalable digital products for SaaS, Fintech, and high-growth ecosystems.`,
  availabilityText: "Available for new projects",
  aboutTitle: "Solving Complex Problems Where Human Needs Meet Business Growth",
  philosophy:
    "I bridge the sweet spot between human empathy, business metrics, and engineering precision. Every pixel, motion curve, and state transition should solve a user goal and accelerate product growth.",
  bio: `Product & UI/UX Designer with ${PROFILE_EXPERIENCE.yearsText} of experience transforming complex problem spaces into conversion-driven, scalable digital products for SaaS, Fintech, and high-growth ecosystems. Rooted in user-centered design, modern design systems, and hyper-dynamic visual storytelling.`,
  aiCraftBio:
    "What sets my craft apart is a deep technical grounding in modern AI architectures. Moving beyond surface-level AI tools, I actively build with Agentic AI workflows, LLM orchestration, and deep learning principles—uniting behavioral heuristics, kinetic micro-interactions, and applied machine intelligence to craft intuitive products that scale seamlessly.",
  stats: [
    {
      value: PROFILE_EXPERIENCE.years,
      label: "Years Experience",
      detail: "In Digital Product & Visual Systems",
    },
    {
      value: "80+",
      label: "Completed Projects",
      detail: "Web, Mobile & Brand Interfaces",
    },
    {
      value: "73K+",
      label: "Community Reach",
      detail: "Social Assets & Launch Campaigns",
    },
    {
      value: "150+",
      label: "Monthly Assets",
      detail: "Canva, Freepik & CapCut Marketplace",
    },
  ],
};

export function getExperienceYears(start: number | null, currentYear: number) {
  return start === null || start > currentYear ? null : currentYear - start;
}
