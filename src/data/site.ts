export const FEATURES = {
  services: process.env.NEXT_PUBLIC_SERVICES !== "false",
};

export const NAV = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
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
  education: "Education",
  philosophy: "Approach",
  services: "Services",
  contact: "Contact",
};
