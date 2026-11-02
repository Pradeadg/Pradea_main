export interface NavItem {
  name: string;
  label: string;
  href: string;
}

export interface AvailabilityConfig {
  badgeText: string;
  status: "available" | "busy" | "unavailable";
}

export interface SiteConfig {
  siteName: string;
  monogram: string;
  navItems: NavItem[];
  availability: AvailabilityConfig;
  timezone: string;
  locationFormatted: string;
  inquiryRecipientPhone: string;
}

export const SITE_CONFIG: SiteConfig = {
  siteName: "Adam Teja / Pradea",
  monogram: "AT / PRADEA",
  navItems: [
    { name: "Work", label: "Work", href: "#work" },
    { name: "About", label: "About", href: "#about" },
    { name: "Skills", label: "Skills", href: "#skills" },
    { name: "Experience", label: "Experience", href: "#experience" },
    { name: "Philosophy", label: "Philosophy", href: "#philosophy" },
    { name: "Contact", label: "Contact", href: "#contact" },
  ],
  availability: {
    badgeText: "Available for Q1/Q2 Projects",
    status: "available",
  },
  timezone: "Asia/Jakarta (GMT+7)",
  locationFormatted: "Bogor, West Java, Indonesia (GMT+7)",
  inquiryRecipientPhone: "6285819699796",
};
