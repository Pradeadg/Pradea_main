export interface InquiryFormData {
  name: string;
  email: string;
  projectType: string;
  budget: string;
  message: string;
}

export interface ValidationErrors {
  name?: string;
  email?: string;
  projectType?: string;
  budget?: string;
  message?: string;
}

export const WHATSAPP_PHONE_NUMBER = "6285819699796";
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_PHONE_NUMBER}`;

export const PROJECT_TYPE_OPTIONS = [
  "Product Design (SaaS / Web App)",
  "Mobile App UI/UX (iOS & Android)",
  "Design System & Component Tokens",
  "Brand Identity & Visual Strategy",
  "Full-Time / Contract Designer Role",
] as const;

export const BUDGET_OPTIONS = [
  "< $1,000 (Scoping & Advisory)",
  "$1,000 - $3,000 (Standard Sprint)",
  "$3,000 - $5,000 (Comprehensive MVP)",
  "$5,000+ (Enterprise System)",
  "Flexible / To Be Discussed",
] as const;

/**
 * Validates the 5 controlled fields of the inquiry form.
 */
export function validateInquiryForm(data: InquiryFormData): {
  isValid: boolean;
  errors: ValidationErrors;
} {
  const errors: ValidationErrors = {};

  if (!data.name || !data.name.trim()) {
    errors.name = "Name / Company is required";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email || !data.email.trim()) {
    errors.email = "Email address is required";
  } else if (!emailRegex.test(data.email.trim())) {
    errors.email = "Please enter a valid email address";
  }

  if (!data.projectType || !data.projectType.trim()) {
    errors.projectType = "Project type is required";
  }

  if (!data.budget || !data.budget.trim()) {
    errors.budget = "Budget range is required";
  }

  if (!data.message || !data.message.trim()) {
    errors.message = "Project brief & goals are required";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Formats multi-line inquiry message template.
 */
export function formatWhatsAppMessage(data: InquiryFormData): string {
  const lines = [
    `*Halo Adam Teja (Pradea)!*`,
    `Saya ingin mendiskusikan project baru:`,
    ``,
    `• *Nama / Perusahaan:* ${data.name.trim()}`,
    `• *Email:* ${data.email.trim()}`,
    `• *Kebutuhan Layanan:* ${data.projectType.trim()}`,
    `• *Estimasi Budget:* ${data.budget.trim()}`,
    ``,
    `*Detail & Goals Project:*`,
    data.message.trim(),
  ];
  return lines.join("\n");
}

/**
 * Generates the fully encoded WhatsApp URL.
 */
export function generateWhatsAppUrl(
  data: InquiryFormData,
  baseUrl: string = WHATSAPP_BASE_URL
): string {
  const text = formatWhatsAppMessage(data);
  const encodedText = encodeURIComponent(text);
  return `${baseUrl}?text=${encodedText}`;
}
