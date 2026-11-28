export interface WorkMedia {
  kind: "mockup" | "image" | "video";
  ref: string;
  mobileRef?: string;
}

export interface WorkMetric {
  label: string;
  value: string;
}

export interface WorkFeature {
  title: string;
  description: string;
  iconName: string;
}

export interface WorkItem {
  id: string;
  slug: string;
  title: string;
  outcome: string;
  tagline: string;
  category: "Product Design" | "Design System" | "Mobile UX" | "Brand Identity";
  period: string;
  clientOrContext: string;
  featured: boolean;
  verified: boolean;
  imageAccent: string;
  overview: string;
  problem: string;
  solution: string;
  deliverables: string[];
  metrics: WorkMetric[];
  tags: string[];
  prototypeLink?: string;
  figmaMockupUrl?: string;
  media: WorkMedia;
  caseStudyHref?: string;
  features: WorkFeature[];
}

export type CaseStudy = WorkItem;

export const WORK_ITEMS: WorkItem[] = [
  {
    id: "ngelola-document-platform",
    slug: "ngelola-document-platform",
    title: "Ngelola — Smart Document Hub",
    outcome: "94.2% task completion",
    tagline:
      "One-stop document management system simplifying document organization & workflow collaboration.",
    category: "Product Design",
    period: "2024 (Rakamin Capstone)",
    clientOrContext: "Rakamin Academy UI/UX Capstone",
    featured: true,
    // TODO(verify): constructer.ai not present in repo; Ngelola (Rakamin Academy UI/UX Capstone) retained as verified: true
    verified: true,
    imageAccent: "from-amber-500/20 via-orange-600/10 to-transparent",
    overview:
      "Ngelola is an end-to-end cloud document management platform engineered to resolve chaotic file archiving, lost attachments, and painful multi-stakeholder document approvals.",
    problem:
      "Users struggled with fragmented document storage across chat apps, cloud drives, and email attachments, resulting in an average 25 minutes lost per day searching for validated contracts.",
    solution:
      "Designed an intuitive 3-tier categorization engine with smart tag auto-suggestions, version history rollback, and 1-click legal approval flows with WCAG AA compliance.",
    deliverables: [
      "User Research & Empathy Maps",
      "Low-to-High Fidelity Prototypes",
      "Interactive Figma Design System",
      "Usability Testing Report",
    ],
    metrics: [
      { label: "Task Completion Rate", value: "94.2%" },
      { label: "Search Time Reduction", value: "68%" },
      { label: "System Usability Score", value: "86.5 (A+)" },
    ],
    tags: ["Product Design", "Figma", "Design System", "User Testing", "Web App"],
    media: {
      kind: "mockup",
      ref: "ngelola-document-platform",
    },
    caseStudyHref: "/work/ngelola-document-platform",
    features: [
      {
        title: "Intelligent Folder Clusters",
        description:
          "Adaptive organization with live permission tiers and tag grouping.",
        iconName: "FolderKanban",
      },
      {
        title: "1-Click Approval Matrix",
        description:
          "Seamless review checkpoints with audit trails for cross-functional teams.",
        iconName: "CheckCircle2",
      },
      {
        title: "Universal Instant Search",
        description:
          "OCR & meta-attribute fuzzy search to find contracts in under 2 seconds.",
        iconName: "Search",
      },
    ],
  },
  {
    id: "shin-touchless-ecosystem",
    slug: "shin-touchless-ecosystem",
    title: "Shin Tech — Touchless Product Ecosystem",
    outcome: "73K+ followers & +34.5% CTR",
    tagline:
      "End-to-end visual identity, brand guidelines & conversion-focused digital launch strategy.",
    category: "Brand Identity",
    period: "2024 - Present",
    clientOrContext: "PT Shin Teknologi Indonesia",
    featured: true,
    verified: true,
    imageAccent: "from-orange-500/25 via-amber-600/10 to-transparent",
    overview:
      "Spearheaded creative strategy and visual guidelines for revolutionary automotive touchless cleaning formulations and digital e-commerce presence.",
    problem:
      "Entering a saturated automotive care market required an authoritative, high-tech visual system to educate users on the safety of chemical touchless formulas.",
    solution:
      "Formulated complete brand architecture, high-impact packaging hierarchy for 5+ product tiers, and created 100+ conversion-optimized marketing assets.",
    deliverables: [
      "5+ Product Brand Guidelines",
      "Packaging & Label Engineering",
      "100+ High-Conversion Social Assets",
      "E-Commerce Landing Page UI",
    ],
    metrics: [
      { label: "Community Growth", value: "73K+ Followers" },
      { label: "Ad Click-Through Rate", value: "+34.5%" },
      { label: "Brand Recall Lift", value: "4.8 / 5.0" },
    ],
    tags: [
      "Brand Identity",
      "Packaging",
      "Design Direction",
      "E-Commerce",
      "Adobe Suite",
    ],
    media: {
      kind: "mockup",
      ref: "shin-touchless-ecosystem",
    },
    caseStudyHref: "/work/shin-touchless-ecosystem",
    features: [
      {
        title: "Dynamic Visual Hierarchy",
        description:
          "Engineered color-coded pH safety labels and clear dilution infographics.",
        iconName: "Layers",
      },
      {
        title: "Social Growth Engine",
        description:
          "Produced motion clips & editorial carousel layouts driving high engagement.",
        iconName: "TrendingUp",
      },
      {
        title: "Omnichannel Guidelines",
        description:
          "Unified print, digital ads, and apparel merchandise under one design manual.",
        iconName: "BookOpen",
      },
    ],
  },
  {
    id: "fintech-nexus-app",
    slug: "fintech-nexus-app",
    title: "Fintech Nexus — Wealth & Micro-Investment",
    outcome: "+42% onboarding conversion",
    tagline:
      "Frictionless financial dashboard with accessible data visualization and micro-investment triggers.",
    category: "Mobile UX",
    period: "2023 - 2024",
    clientOrContext: "Freelance Client / Fintech Product",
    featured: true,
    verified: true,
    imageAccent: "from-sky-500/20 via-blue-600/10 to-transparent",
    overview:
      "Architected a next-generation mobile interface for young urban professionals to automate spare-change investing, asset allocation, and real-time portfolio analytics.",
    problem:
      "Traditional investment apps presented overwhelming financial jargon and dense tables, causing high onboarding churn among first-time millennial investors.",
    solution:
      "Constructed a progressive onboarding flow with personalized risk slider quizzes, digestible donut charts, biometric authorization, and goal-tracking milestones.",
    deliverables: [
      "Mobile iOS/Android Design System",
      "Interactive Prototype in Figma",
      "Micro-interactions & Lottie Handoff",
      "Design Tokens",
    ],
    metrics: [
      { label: "Onboarding Conversion", value: "+42%" },
      { label: "Daily Active Engagement", value: "18 mins/day" },
      { label: "Error Rate Reduction", value: "54%" },
    ],
    tags: [
      "Mobile UX",
      "Fintech",
      "Design System",
      "Figma",
      "Micro-interactions",
    ],
    media: {
      kind: "mockup",
      ref: "fintech-nexus-app",
    },
    caseStudyHref: "/work/fintech-nexus-app",
    features: [
      {
        title: "Visual Asset Breakdown",
        description:
          "Live interactive charts with responsive tooltips and currency switches.",
        iconName: "PieChart",
      },
      {
        title: "Smart Auto-Roundup",
        description:
          "Automated spare change savings rules with customizable multipliers.",
        iconName: "Zap",
      },
      {
        title: "WCAG AA Contrast",
        description:
          "Dark mode optimized palette compliant with accessibility standards.",
        iconName: "Eye",
      },
    ],
  },
  {
    id: "creator-asset-marketplace",
    slug: "creator-asset-marketplace",
    title: "Creator Vault — 150+ Monthly Asset Engine",
    outcome: "250K+ global downloads",
    tagline:
      "Scalable modular templates and visual asset packs for Canva, Freepik & CapCut creator networks.",
    category: "Design System",
    period: "2022 - 2024",
    clientOrContext: "Dika's Studio - Bogor",
    featured: false,
    verified: true,
    imageAccent: "from-orange-500/20 via-purple-600/10 to-transparent",
    overview:
      "Engineered scalable design templates, sticker packs, and social media layout engines calibrated for global creators and commercial marketplace appeal.",
    problem:
      "Meeting stringent monthly publishing quotas while maintaining distinct aesthetic quality and ease of user customization.",
    solution:
      "Developed an atomic asset pipeline and reusable vector grid system, standardizing typography, layout ratios, and color swatches.",
    deliverables: [
      "150+ Monthly Market Assets",
      "Canva & Freepik Verified Packs",
      "Motion Overlay Elements",
      "Vector Sticker Kits",
    ],
    metrics: [
      { label: "Monthly Output", value: "150+ Assets" },
      { label: "Marketplace Approval Rate", value: "98.8%" },
      { label: "Global Downloads", value: "250K+" },
    ],
    tags: [
      "Template System",
      "Canva Creator",
      "Freepik",
      "Vector Illustration",
      "CapCut",
    ],
    media: {
      kind: "mockup",
      ref: "creator-asset-marketplace",
    },
    caseStudyHref: "/work/creator-asset-marketplace",
    features: [
      {
        title: "Atomic Modular Grid",
        description:
          "Rapidly interchangeable typography and color schemes for creators.",
        iconName: "Grid",
      },
      {
        title: "Cross-Platform Fidelity",
        description:
          "Flawless rendering across SVG, PNG, EPS, and video overlay formats.",
        iconName: "Sparkles",
      },
      {
        title: "Trend Forecasting",
        description:
          "Data-informed aesthetic updates matching viral social design trends.",
        iconName: "BarChart3",
      },
    ],
  },
];

/**
 * Returns only verified work items for production rendering.
 */
export function getVisibleWork(): WorkItem[] {
  return WORK_ITEMS.filter((item) => item.verified);
}
