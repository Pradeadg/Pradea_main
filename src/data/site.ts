export const FEATURES = {
  services: process.env.NEXT_PUBLIC_SERVICES !== "false",
};

export const LINKS = {
  hero: "/#hero",
  work: "/#work",
  about: "/about",
  skills: "/about#skills",
  education: "/about#education",
  experience: "/#experience",
  career: "/about#experience",
  howIWork: "/about#how-i-work",
  services: "/services",
  contact: "/#contact",
  projectInquiry: FEATURES.services ? "/services#contact" : "/#contact",
};

export const NAV = [
  { id: "work", label: "Work", href: LINKS.work },
  { id: "about", label: "About", href: LINKS.about },
  ...(FEATURES.services ? [{ id: "services", label: "Services", href: LINKS.services }] : []),
  { id: "contact", label: "Contact", href: LINKS.contact },
];

export const SECTIONS = ["hero", "work", "experience", "contact"];

export const SECTION_LABELS: Record<string, string> = {
  hero: "Home",
  about: "About",
  work: "Work",
  experience: "Experience",
  services: "Services",
  contact: "Contact",
};

export const LEGACY_HOME_HASHES: Readonly<Record<string, string>> = {
  "#about": `${LINKS.about}#about`,
  "#skills": LINKS.skills,
  "#education": LINKS.education,
  "#philosophy": LINKS.howIWork,
  "#workflow": LINKS.howIWork,
  "#services": FEATURES.services ? `${LINKS.services}#services` : LINKS.contact,
};
