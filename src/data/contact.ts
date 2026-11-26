export const contactOptions = [
  "Product Design (SaaS / Web App)",
  "Mobile App UI/UX (iOS & Android)",
  "Design System & Component Tokens",
  "Brand Identity & Visual Strategy",
  "Full-Time / Contract Designer Role",
];

export const budgetOptions = [
  "< $1,000 (Scoping & Advisory)",
  "$1,000 - $3,000 (Standard Sprint)",
  "$3,000 - $5,000 (Comprehensive MVP)",
  "$5,000+ (Enterprise System)",
  "Flexible / To Be Discussed",
];

export function createWhatsAppUrl(
  phone: string,
  data: {
    name: string;
    email: string;
    service: string;
    budget: string;
    brief: string;
  },
) {
  const message = `Hi Adam, I'd like to discuss a project.\n\nName / Company: ${data.name.trim()}\nEmail: ${data.email.trim()}\nService: ${data.service}\nBudget: ${data.budget}\n\nProject Brief & Goals:\n${data.brief.trim()}`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
