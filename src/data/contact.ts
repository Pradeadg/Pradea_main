export const FULL_TIME_CONTACT_OPTION = "Full-time / Contract role" as const;

export const FREELANCE_CONTACT_OPTIONS = [
  "Product Design (Web App / SaaS)",
  "Mobile App UI/UX",
  "Design System",
  "Brand Identity",
  "Other",
] as const;

export const contactOptions: readonly string[] = [
  FULL_TIME_CONTACT_OPTION,
  ...FREELANCE_CONTACT_OPTIONS,
];

export const budgetOptions: readonly string[] = [
  "Not sure yet",
  "Under $1,000",
  "$1,000 – $3,000",
  "$3,000+",
];

export function isFreelanceContactOption(value: string): boolean {
  return (FREELANCE_CONTACT_OPTIONS as readonly string[]).includes(value);
}

export function createWhatsAppUrl(
  phone: string,
  data: {
    name: string;
    email: string;
    service: string;
    budget?: string;
    brief: string;
  },
) {
  const lines = [
    "Hi Adam, I'd like to connect.",
    "",
    `Name / Company: ${data.name.trim()}`,
    `Email: ${data.email.trim()}`,
    `Topic: ${data.service}`,
  ];
  if (data.budget && data.budget.trim()) {
    lines.push(`Budget: ${data.budget.trim()}`);
  }
  lines.push("", "Message:", data.brief.trim());
  return `https://wa.me/${phone}?text=${encodeURIComponent(lines.join("\n"))}`;
}
