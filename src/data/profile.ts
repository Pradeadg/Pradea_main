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
    description: "I design product workflows and built FAZCH with AI-assisted development.",
    experience: "7+ years in creative design · UI/UX since 2024",
    availability: "Open to remote roles",
  },
  headline: "From user research to shipped products.",
  intro:
    "I’m a Product & UI/UX Designer with 7+ years in creative design and a focus on UI/UX since 2024. I design in Figma and build with Next.js, Tailwind CSS, and Supabase.",
  availabilityText: "Open to remote Product & UI/UX roles",
  aboutTitle: "I design product interfaces and build with AI.",
  aboutClosingCta: "Open to full-time or remote roles. Let’s talk.",
  bioParagraphs: [
    "I started in print and branding in 2018. At PT S.I.P Media I worked on mobile and web interfaces. Product design became my focus in 2024.",
    "At Rakamin Academy, my team explored document management in Ngelola. For FAZCH, I designed and built the storefront myself with AI assistance.",
    "As co-founder and Product Designer at Anvieo, I design dashboards, onboarding and chat flows alongside our engineering lead.",
  ],
  stats: [
    {
      value: PROFILE_EXPERIENCE.years,
      label: "Years in creative design",
      detail: "Branding, UI, and product design",
    },
    {
      value: "2018",
      label: "Creative design",
      detail: "Print and branding",
    },
    {
      value: "2024",
      label: "Product design focus",
      detail: "UI/UX and prototyping",
    },
    {
      value: "2026",
      label: "Anvieo",
      detail: "Co-founder & Product Designer",
    },
  ],
};

export function getExperienceYears(start: number | null, currentYear: number) {
  return start === null || start > currentYear ? null : currentYear - start;
}
