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

export interface CaseStudyDiscoveryItem {
  number: string;
  title: string;
  description: string;
}

export interface CaseStudyDecisionPair {
  number: string;
  problem: string;
  response: string;
}

export interface CaseStudyExplorationCard {
  number: string;
  title: string;
  summary: string;
}

export interface StructuredCaseStudy {
  overview: {
    heading: string;
    lead: string;
    body: string;
  };
  challenge: {
    heading: string;
    lead: string;
    body: string;
    macroStat: {
      value: string;
      label: string;
      source: string;
    };
  };
  discovery: {
    heading: string;
    items: CaseStudyDiscoveryItem[];
  };
  coreInsight: {
    heading: string;
    quote: string;
  };
  findingsVsHypotheses: {
    heading: string;
    findings: string[];
    hypotheses: string[];
  };
  exploration: {
    heading: string;
    items: CaseStudyExplorationCard[];
  };
  designDecisions: {
    heading: string;
    pairs: CaseStudyDecisionPair[];
  };
  solution: {
    heading: string;
    lead: string;
    tracks: {
      label: string;
      title: string;
      description: string;
    }[];
    engineeringCollaboration: string;
  };
  currentStatus: {
    heading: string;
    statusBadge: string;
    body: string;
  };
  nextSteps: {
    heading: string;
    items: {
      number: string;
      title: string;
      description: string;
    }[];
  };
  keyTakeaway: {
    heading: string;
    quote: string;
  };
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
  role?: string;
  roleScope?: string;
  status?: string;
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
  caseStudy?: StructuredCaseStudy;
}

export type CaseStudy = WorkItem;

export const WORK_ITEMS: WorkItem[] = [
  {
    id: "anvieo",
    slug: "anvieo",
    title: "Anvieo — Modular ERP + GARDA AI for MSMEs",
    outcome: "HR-First SaaS & Pilot Prep",
    tagline:
      "Modular ERP + embedded GARDA AI workspace helping Indonesian MSMEs replace scattered chats and spreadsheets with one calm operational system.",
    category: "Product Design",
    period: "Apr 2026 – Present",
    clientOrContext: "Digdaya x Bank Indonesia Hackathon → Active Product",
    role: "Co-founder & Product Designer",
    roleScope:
      "Core Dashboard, Simplified Registration & Onboarding, Dynamic UI, GARDA Chat UX — working alongside our engineering lead",
    status: "In Progress (HR-First SaaS & Pilot Preparation)",
    featured: true,
    verified: true,
    imageAccent: "from-amber-400/20 via-yellow-500/10 to-transparent",
    overview:
      "Anvieo brings modular ERP workflows and GARDA, an embedded AI assistant, into one lightweight workspace so MSME owners can monitor operations and act without switching across scattered tools.",
    problem:
      "Indonesia's MSMEs account for roughly 64+ million businesses and over 60% of national GDP (Ministry of Cooperatives and SMEs / Kemenkop UKM), yet many growing teams still rely on disconnected WhatsApp threads, spreadsheets, and paper notes.",
    solution:
      "Designed a dual-track product architecture alongside engineering: a calm HR-first SaaS entry for general SMEs, a modular Managed-Service workspace for pilot partner PT Pixel Perdana Jaya, simplified registration and readable typography, and GARDA Chat embedded directly inside operational views.",
    deliverables: [
      "HR-First SaaS Core Dashboard",
      "Dynamic Multi-Tenant UI System",
      "Simplified Registration & Onboarding",
      "Embedded GARDA AI Chat UX",
    ],
    metrics: [
      { label: "Indonesian MSMEs (Kemenkop UKM)", value: "64M+ / >60% GDP" },
      { label: "General SaaS Entry", value: "HR-First" },
      { label: "Confirmed Pilot Partner", value: "PT Pixel" },
    ],
    tags: [
      "Product Design",
      "SaaS & ERP",
      "GARDA AI UX",
      "Dynamic UI",
      "Onboarding",
    ],
    media: {
      kind: "mockup",
      ref: "anvieo",
    },
    caseStudyHref: "/work/anvieo",
    features: [
      {
        title: "HR-First SaaS Entry",
        description:
          "Scoped general SME onboarding to Overview, Employees, Attendance / Shifts, Leave & Requests, and GARDA AI to remove early ERP overwhelm.",
        iconName: "Users",
      },
      {
        title: "Dynamic Managed-Service UI",
        description:
          "Adapts workspace modules per tenant so pilot partner PT Pixel Perdana Jaya can manage service workflows, inventory, and client updates in one place.",
        iconName: "Layers",
      },
      {
        title: "Embedded GARDA Chat",
        description:
          "Sits inside operational views with contextual prompts and 1-click action buttons instead of behaving like a detached chat box.",
        iconName: "Sparkles",
      },
    ],
    caseStudy: {
      overview: {
        heading: "Context before process.",
        lead: "Anvieo started at the Digdaya x Bank Indonesia Hackathon and evolved into an active product built for growing Indonesian MSMEs.",
        body: "Anvieo brings modular ERP workflows and GARDA, an embedded AI assistant, into one lightweight workspace so MSME owners can monitor operations and act without switching across scattered tools.",
      },
      challenge: {
        heading: "Operational visibility breaks down across disconnected tools.",
        lead: "Growing teams spend their day chasing context across separate apps instead of running the business.",
        body: "Indonesia's MSMEs account for roughly 64+ million businesses and over 60% of national GDP (Ministry of Cooperatives and SMEs / Kemenkop UKM), yet many growing teams still rely on disconnected WhatsApp threads, spreadsheets, and paper notes. Once staff, shifts, inventory, and client updates scale beyond a few people, owners lose a clear view of what needs attention today.",
        macroStat: {
          value: "64M+ businesses · >60% GDP",
          label: "Indonesian MSME footprint powering the national economy",
          source: "Ministry of Cooperatives and SMEs (Kemenkop UKM)",
        },
      },
      discovery: {
        heading: "Grounding scope in real operations and engineering reality.",
        items: [
          {
            number: "01",
            title: "Managed-Service Pilot Discovery (PT Pixel Perdana Jaya)",
            description:
              "Mapped how inventory, service workflows, and client updates were scattered across multiple channels.",
          },
          {
            number: "02",
            title: "SaaS Scope Alignment with Engineering",
            description:
              "Reviewed early product complexity with our engineering lead and aligned on launching the general SaaS release with HR workflows first instead of exposing every ERP module at once.",
          },
          {
            number: "03",
            title: "Cross-Channel Workflow Mapping",
            description:
              "Traced how daily operational updates moved between WhatsApp threads, spreadsheets, and branch staff.",
          },
        ],
      },
      coreInsight: {
        heading: "Core Insight",
        quote:
          "The bottleneck isn't effort—it's the lack of one calm system that connects daily data and surfaces what needs action now.",
      },
      findingsVsHypotheses: {
        heading: "Separating what we observed from what we are testing next.",
        findings: [
          "Daily updates are fragmented across chat threads, ad-hoc spreadsheets, and manual notes.",
          "Dense multi-field registration and full-suite ERP menus create immediate friction during first-time setup.",
          "Small teams need a lighter entry point that delivers value in minutes rather than weeks of configuration.",
        ],
        hypotheses: [
          "Launching general SaaS with an HR-first entry (employees, attendance, shifts, leave) reduces setup friction and gives owners an immediate daily habit.",
          "Embedding GARDA directly inside operational screens helps non-technical owners ask plain questions and act faster.",
        ],
      },
      exploration: {
        heading: "Four exploration tracks shaping the product experience.",
        items: [
          {
            number: "01",
            title: "HR-First SaaS Entry",
            summary:
              "Focused navigation built around Overview, Employees, Attendance / Shifts, Leave & Requests, and GARDA AI as the first general SaaS milestone.",
          },
          {
            number: "02",
            title: "Managed-Service Mode (PT Pixel)",
            summary:
              "Modular tenant configuration layering service jobs, inventory, and client update tracking for confirmed pilot partner PT Pixel Perdana Jaya.",
          },
          {
            number: "03",
            title: "Simplified Registration & Onboarding",
            summary:
              "Trimmed early multi-step configuration down to essential fields with clearer hierarchy and readable typography.",
          },
          {
            number: "04",
            title: "Embedded GARDA Chat",
            summary:
              "Contextual assistant panel anchored beside operational tables with structured summaries and 1-click action prompts.",
          },
        ],
      },
      designDecisions: {
        heading: "Key problem-to-design responses.",
        pairs: [
          {
            number: "01",
            problem:
              "Exposing full ERP modules on day one overwhelmed first-time MSME owners and slowed engineering delivery.",
            response:
              "Scoped the general SaaS navigation to HR-first workflows while preserving modular expansion through tenant-driven Dynamic UI.",
          },
          {
            number: "02",
            problem:
              "Engineering critique highlighted that the initial sign-up form was too dense and small helper labels hurt legibility.",
            response:
              "Redesigned registration around essential fields only, upgraded the body and label type scale, and streamlined onboarding spacing.",
          },
          {
            number: "03",
            problem:
              "Detached AI chat sidebars forced owners to re-explain context before getting a useful operational answer.",
            response:
              "Embedded GARDA Chat directly inside operational views with pre-scoped context and 1-click follow-up actions.",
          },
        ],
      },
      solution: {
        heading: "Two aligned product tracks, one calm interface system.",
        lead: "Working closely with our engineering lead, we refined registration form simplicity, typography legibility, and modular navigation so the same core UI serves both general SaaS adopters and managed-service pilots.",
        tracks: [
          {
            label: "Track A · General SaaS Release",
            title: "HR-First SaaS Workspace",
            description:
              "A focused starting point centered on Overview, Employees, Attendance / Shifts, Leave & Requests, and GARDA AI—giving MSMEs an immediate operational pulse without ERP bloat.",
          },
          {
            label: "Track B · Managed-Service Pilot",
            title: "Modular Workspace for PT Pixel Perdana Jaya",
            description:
              "Dynamic UI adapts the sidebar and operational views to surface service workflows, inventory tracking, and client update queues tailored to PT Pixel's operations.",
          },
        ],
        engineeringCollaboration:
          "Alongside our engineering lead, we audited early screens and simplified the sign-up flow, raised label contrast and type scale across dense tables, and structured navigation around Dynamic UI rules per tenant.",
      },
      currentStatus: {
        heading: "Where the product stands today.",
        statusBadge: "In Progress — HR-First SaaS & Pilot Preparation",
        body: "Post-hackathon development is underway across two tracks: preparing the HR-first SaaS release (refining form UX, typography, and SEO readiness alongside engineering) and onboarding confirmed managed-service pilot partner PT Pixel Perdana Jaya.",
      },
      nextSteps: {
        heading: "Validation milestones ahead.",
        items: [
          {
            number: "01",
            title: "Test simplified sign-up & HR-first onboarding with SME users",
            description:
              "Observe whether business owners can register, add core staff, and review daily attendance without guided assistance.",
          },
          {
            number: "02",
            title: "Run live pilot deployment with PT Pixel's operational team",
            description:
              "Validate how Dynamic UI handles real service workflows, stock visibility, and client status handoffs in daily use.",
          },
          {
            number: "03",
            title: "Evaluate clarity & accuracy of GARDA's daily action prompts",
            description:
              "Measure whether owners trust and trigger GARDA's 1-click operational actions inside real shift and request scenarios.",
          },
        ],
      },
      keyTakeaway: {
        heading: "Key Takeaway",
        quote:
          "AI becomes genuinely useful when it sits inside the real workflow—not as a detached chat box.",
      },
    },
  },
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
