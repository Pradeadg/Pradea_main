export const FEATURES = {
  services: process.env.NEXT_PUBLIC_SERVICES !== "false",
};

export const MOVED_SECTION_LINKS: Readonly<Record<string, string>> = {
  about: "/about#about",
  skills: "/about#skills",
  education: "/about#education",
  services: FEATURES.services ? "/services#services" : "/services#contact",
  contact: "/services#contact",
};

export const NAV = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "philosophy", label: "Approach" },
  ...(FEATURES.services ? [{ id: "services", label: "Services" }] : []),
  { id: "contact", label: "Contact" },
];

export const SECTIONS = [
  "hero",
  "about",
  "work",
  "skills",
  "experience",
  "education",
  "philosophy",
  ...(FEATURES.services ? ["services"] : []),
  "contact",
];

export const SECTION_LABELS: Record<string, string> = {
  hero: "Home",
  about: "About",
  work: "Work",
  skills: "Skills",
  experience: "Experience",
  education: "Credentials",
  philosophy: "Approach",
  services: "Services",
  contact: "Contact",
};
