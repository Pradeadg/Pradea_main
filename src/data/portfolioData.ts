export interface CaseStudy {
  id: string;
  title: string;
  tagline: string;
  category: "Product Design" | "Design System" | "Mobile UX" | "Brand Identity";
  period: string;
  clientOrContext: string;
  featured: boolean;
  imageAccent: string;
  overview: string;
  problem: string;
  solution: string;
  deliverables: string[];
  metrics: { label: string; value: string }[];
  tags: string[];
  prototypeLink?: string;
  figmaMockupUrl?: string;
  features: {
    title: string;
    description: string;
    iconName: string;
  }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  isCurrent: boolean;
  badge: string;
  summary: string;
  keyAchievements: string[];
  tools: string[];
}

export interface SkillCategory {
  category: string;
  description: string;
  skills: { name: string; level: number; highlight?: boolean }[];
}

export const PERSONAL_INFO = {
  name: "Adam Teja",
  alias: "Pradea",
  fullName: "Adam Teja D",
  role: "Product & UI/UX Designer",
  experienceYears: "6+",
  location: "Bogor, West Java, Indonesia",
  tagline: "Crafting High-Conversion Digital Products & Scalable Design Systems with Kinetic Elegance.",
  bio: "Product & UI/UX Designer with 6+ years of experience transforming complex problem spaces into conversion-driven, scalable digital products for SaaS, Fintech, and high-growth ecosystems. Rooted in user-centered design, modern design systems, and hyper-dynamic visual storytelling.",
  philosophy: "I bridge the sweet spot between human empathy, business metrics, and engineering precision. Every pixel, motion curve, and state transition should solve a user goal and accelerate product growth.",
  contacts: {
    email: "pradea.dg@gmail.com",
    whatsapp: "+62 858-1969-9796",
    whatsappUrl: "https://wa.me/6285819699796",
    linkedin: "Pradea DG",
    linkedinUrl: "https://linkedin.com/in/pradea-dg",
    behance: "Pradea",
    behanceUrl: "https://behance.net/pradea",
  },
  stats: [
    { value: "6+", label: "Years Experience", description: "In Digital Product & Visual Systems" },
    { value: "80+", label: "Completed Projects", description: "Web, Mobile & Brand Interfaces" },
    { value: "73K+", label: "Community Reach", description: "Social Assets & Launch Campaigns" },
    { value: "150+", label: "Monthly Assets", description: "Canva, Freepik & CapCut Marketplace" },
  ]
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "ngelola-document-platform",
    title: "Ngelola — Smart Document Hub",
    tagline: "One-stop document management system simplifying document organization & workflow collaboration.",
    category: "Product Design",
    period: "2024 (Rakamin Capstone)",
    clientOrContext: "Rakamin Academy UI/UX Capstone",
    featured: true,
    imageAccent: "from-amber-500/20 via-orange-600/10 to-transparent",
    overview: "Ngelola is an end-to-end cloud document management platform engineered to resolve chaotic file archiving, lost attachments, and painful multi-stakeholder document approvals.",
    problem: "Users struggled with fragmented document storage across chat apps, cloud drives, and email attachments, resulting in an average 25 minutes lost per day searching for validated contracts.",
    solution: "Designed an intuitive 3-tier categorization engine with smart tag auto-suggestions, version history rollback, and 1-click legal approval flows with WCAG AA compliance.",
    deliverables: ["User Research & Empathy Maps", "Low-to-High Fidelity Prototypes", "Interactive Figma Design System", "Usability Testing Report"],
    metrics: [
      { label: "Task Completion Rate", value: "94.2%" },
      { label: "Search Time Reduction", value: "68%" },
      { label: "System Usability Score", value: "86.5 (A+)" }
    ],
    tags: ["Product Design", "Figma", "Design System", "User Testing", "Web App"],
    features: [
      {
        title: "Intelligent Folder Clusters",
        description: "Adaptive organization with live permission tiers and tag grouping.",
        iconName: "FolderKanban"
      },
      {
        title: "1-Click Approval Matrix",
        description: "Seamless review checkpoints with audit trails for cross-functional teams.",
        iconName: "CheckCircle2"
      },
      {
        title: "Universal Instant Search",
        description: "OCR & meta-attribute fuzzy search to find contracts in under 2 seconds.",
        iconName: "Search"
      }
    ]
  },
  {
    id: "shin-touchless-ecosystem",
    title: "Shin Tech — Touchless Product Ecosystem",
    tagline: "End-to-end visual identity, brand guidelines & conversion-focused digital launch strategy.",
    category: "Brand Identity",
    period: "2024 - Present",
    clientOrContext: "PT Shin Teknologi Indonesia",
    featured: true,
    imageAccent: "from-orange-500/25 via-amber-600/10 to-transparent",
    overview: "Spearheaded creative strategy and visual guidelines for revolutionary automotive touchless cleaning formulations and digital e-commerce presence.",
    problem: "Entering a saturated automotive care market required an authoritative, high-tech visual system to educate users on the safety of chemical touchless formulas.",
    solution: "Formulated complete brand architecture, high-impact packaging hierarchy for 5+ product tiers, and created 100+ conversion-optimized marketing assets.",
    deliverables: ["5+ Product Brand Guidelines", "Packaging & Label Engineering", "100+ High-Conversion Social Assets", "E-Commerce Landing Page UI"],
    metrics: [
      { label: "Community Growth", value: "73K+ Followers" },
      { label: "Ad Click-Through Rate", value: "+34.5%" },
      { label: "Brand Recall Lift", value: "4.8 / 5.0" }
    ],
    tags: ["Brand Identity", "Packaging", "Design Direction", "E-Commerce", "Adobe Suite"],
    features: [
      {
        title: "Dynamic Visual Hierarchy",
        description: "Engineered color-coded pH safety labels and clear dilution infographics.",
        iconName: "Layers"
      },
      {
        title: "Social Growth Engine",
        description: "Produced motion clips & editorial carousel layouts driving high engagement.",
        iconName: "TrendingUp"
      },
      {
        title: "Omnichannel Guidelines",
        description: "Unified print, digital ads, and apparel merchandise under one design manual.",
        iconName: "BookOpen"
      }
    ]
  },
  {
    id: "fintech-nexus-app",
    title: "Fintech Nexus — Wealth & Micro-Investment",
    tagline: "Frictionless financial dashboard with accessible data visualization and micro-investment triggers.",
    category: "Mobile UX",
    period: "2023 - 2024",
    clientOrContext: "Freelance Client / Fintech Product",
    featured: true,
    imageAccent: "from-sky-500/20 via-blue-600/10 to-transparent",
    overview: "Architected a next-generation mobile interface for young urban professionals to automate spare-change investing, asset allocation, and real-time portfolio analytics.",
    problem: "Traditional investment apps presented overwhelming financial jargon and dense tables, causing high onboarding churn among first-time millennial investors.",
    solution: "Constructed a progressive onboarding flow with personalized risk slider quizzes, digestible donut charts, biometric authorization, and goal-tracking milestones.",
    deliverables: ["Mobile iOS/Android Design System", "Interactive Prototype in Figma", "Micro-interactions & Lottie Handoff", "Design Tokens"],
    metrics: [
      { label: "Onboarding Conversion", value: "+42%" },
      { label: "Daily Active Engagement", value: "18 mins/day" },
      { label: "Error Rate Reduction", value: "54%" }
    ],
    tags: ["Mobile UX", "Fintech", "Design System", "Figma", "Micro-interactions"],
    features: [
      {
        title: "Visual Asset Breakdown",
        description: "Live interactive charts with responsive tooltips and currency switches.",
        iconName: "PieChart"
      },
      {
        title: "Smart Auto-Roundup",
        description: "Automated spare change savings rules with customizable multipliers.",
        iconName: "Zap"
      },
      {
        title: "WCAG AA Contrast",
        description: "Dark mode optimized palette compliant with accessibility standards.",
        iconName: "Eye"
      }
    ]
  },
  {
    id: "creator-asset-marketplace",
    title: "Creator Vault — 150+ Monthly Asset Engine",
    tagline: "Scalable modular templates and visual asset packs for Canva, Freepik & CapCut creator networks.",
    category: "Design System",
    period: "2022 - 2024",
    clientOrContext: "Dika's Studio - Bogor",
    featured: false,
    imageAccent: "from-orange-500/20 via-purple-600/10 to-transparent",
    overview: "Engineered scalable design templates, sticker packs, and social media layout engines calibrated for global creators and commercial marketplace appeal.",
    problem: "Meeting stringent monthly publishing quotas while maintaining distinct aesthetic quality and ease of user customization.",
    solution: "Developed an atomic asset pipeline and reusable vector grid system, standardizing typography, layout ratios, and color swatches.",
    deliverables: ["150+ Monthly Market Assets", "Canva & Freepik Verified Packs", "Motion Overlay Elements", "Vector Sticker Kits"],
    metrics: [
      { label: "Monthly Output", value: "150+ Assets" },
      { label: "Marketplace Approval Rate", value: "98.8%" },
      { label: "Global Downloads", value: "250K+" }
    ],
    tags: ["Template System", "Canva Creator", "Freepik", "Vector Illustration", "CapCut"],
    features: [
      {
        title: "Atomic Modular Grid",
        description: "Rapidly interchangeable typography and color schemes for creators.",
        iconName: "Grid"
      },
      {
        title: "Cross-Platform Fidelity",
        description: "Flawless rendering across SVG, PNG, EPS, and video overlay formats.",
        iconName: "Sparkles"
      },
      {
        title: "Trend Forecasting",
        description: "Data-informed aesthetic updates matching viral social design trends.",
        iconName: "BarChart3"
      }
    ]
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "exp-shin",
    role: "Creative Designer",
    company: "PT Shin Teknologi Indonesia",
    location: "Bogor, Indonesia",
    period: "2024 — Present",
    isCurrent: true,
    badge: "Current Role",
    summary: "Leading brand identity systems, product launch collateral, and high-impact digital social experiences for high-growth tech and consumer product lines.",
    keyAchievements: [
      "Designed and published 100+ high-quality social media assets for a 73K+ follower community.",
      "Conducted thorough market and visual research to establish viral launch strategies for Touchless Shampoo product lines.",
      "Created rigorous brand guidelines for 5+ product lines covering logos, packaging, labels, and apparel.",
      "Managed content editorial pipelines in synchronization with cross-functional marketing teams."
    ],
    tools: ["Adobe Creative Suite", "Figma", "Notion", "Excel"]
  },
  {
    id: "exp-freelance",
    role: "Freelance Graphic & UI/UX Designer",
    company: "Pradea Design Studio",
    location: "Remote / Indonesia",
    period: "2020 — Present",
    isCurrent: true,
    badge: "6+ Years Practice",
    summary: "Delivering end-to-end digital product designs, comprehensive brand identities, and high-conversion web/mobile interfaces for startups and enterprises.",
    keyAchievements: [
      "Completed 80+ client design projects across SaaS, Fintech, e-commerce, and lifestyle industries.",
      "Designed responsive UI/UX for web and mobile apps with strict focus on WCAG accessibility, intuitive user flows, and conversion paths.",
      "Conducted user research, wireframing, low-to-high fidelity interactive prototyping, and seamless developer handoff specs."
    ],
    tools: ["Figma", "Adobe Photoshop", "Adobe Illustrator", "Maze", "Figjam"]
  },
  {
    id: "exp-dika",
    role: "Creative Designer",
    company: "Dika's Studio",
    location: "Bogor, Indonesia",
    period: "2022 — 2024",
    isCurrent: false,
    badge: "2 Years",
    summary: "Spearheaded digital asset creation and marketplace publishing pipelines for global design distribution platforms.",
    keyAchievements: [
      "Designed 150+ digital assets monthly for Canva Creator, Freepik, and CapCut platforms.",
      "Collaborated with studio directors to ensure premium aesthetic standards and high marketplace conversion.",
      "Produced sticker packs, customizable templates, and motion visual elements."
    ],
    tools: ["Adobe Creative Suite", "Canva", "CapCut", "Illustrator"]
  },
  {
    id: "exp-sip",
    role: "Graphic & UI Design",
    company: "PT S.I.P Media",
    location: "Bogor, Indonesia",
    period: "2019 — 2022",
    isCurrent: false,
    badge: "3 Years",
    summary: "Designed UI interfaces for internal enterprise software, client mobile/web applications, and sensitive government-grade solutions.",
    keyAchievements: [
      "Crafted mobile and web UI interfaces focused on clarity, visual hierarchy, and frictionless user tasks.",
      "Created company visual identity systems, corporate presentations, and custom icon sets.",
      "Developed comprehensive user manuals, onboarding guidebooks, and presentation decks.",
      "Maintained strict data confidentiality for government-related projects under NDA workflows."
    ],
    tools: ["Adobe XD", "Adobe Creative Suite", "Excel", "Illustrator"]
  },
  {
    id: "exp-corona",
    role: "Printing Machine Operation & Graphic Design",
    company: "PT Corona Promo",
    location: "Bogor, Indonesia",
    period: "2018 — 2019",
    isCurrent: false,
    badge: "1 Year",
    summary: "Managed precision prepress design, large-format printing equipment, and custom commercial merchandise production.",
    keyAchievements: [
      "Designed custom promotional banners, vector stickers, and print marketing collaterals.",
      "Supervised finishing and cutting machinery for flawless high-volume output."
    ],
    tools: ["CorelDraw", "Printing Machinery", "Finishing Tools"]
  }
];

export const EDUCATION_LIST = [
  {
    id: "edu-dicoding",
    degree: "UX Design Fundamentals",
    institution: "Dicoding Indonesia",
    period: "2026",
    badge: "UX Certification",
    skillsLearned: ["User Research & Personas", "Empathy Mapping", "User Journey Mapping", "Usability Testing & Heuristics", "Collaborative Product Workflows"]
  },
  {
    id: "edu-rakamin",
    degree: "Fullstack UI/UX Bootcamp",
    institution: "Rakamin Academy — Bogor",
    period: "2024",
    badge: "Intensive Bootcamp",
    skillsLearned: ["Design Research", "Low-to-High Wireframing", "Figma Prototyping", "User Testing & Validation", "Capstone: Ngelola Document Hub"]
  },
  {
    id: "edu-amaliah",
    degree: "Vocational High School in Multimedia",
    institution: "SMK Amaliah 1 — Kab. Bogor",
    period: "2015 — 2018",
    badge: "Multimedia Major",
    skillsLearned: ["Graphic Design Fundamentals", "Digital Media & Typography", "Audio-Visual Editing", "Vector & Raster Systems"]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Product & UI/UX Design",
    description: "End-to-end user-centered product discovery, architecture, prototyping, and accessibility validation.",
    skills: [
      { name: "User Research & Interviews", level: 92, highlight: true },
      { name: "User Flow & Information Architecture", level: 95, highlight: true },
      { name: "Wireframing & Low-Fi Ideation", level: 98, highlight: true },
      { name: "High-Fidelity Interactive Prototyping", level: 96, highlight: true },
      { name: "Design Systems & Token Architecture", level: 94, highlight: true },
      { name: "Mobile App Design (iOS & Android)", level: 95, highlight: true },
      { name: "Responsive Web Design", level: 96, highlight: true },
      { name: "Usability Testing & Heuristic Review", level: 90, highlight: false },
      { name: "Accessibility Standards (WCAG 2.1)", level: 88, highlight: false },
    ]
  },
  {
    category: "Graphic & Brand Systems",
    description: "Visual identity engineering, marketing assets, and multi-channel campaign creative direction.",
    skills: [
      { name: "Brand Identity & Guidelines", level: 96, highlight: true },
      { name: "Social Media & Growth Creatives", level: 98, highlight: true },
      { name: "Presentation & Pitch Decks", level: 92, highlight: false },
      { name: "Vector Illustration & Iconography", level: 90, highlight: false },
      { name: "Packaging & Print Production", level: 88, highlight: false },
      { name: "Marketing Visual Systems", level: 94, highlight: true },
    ]
  }
];

export const TOOL_STACK = [
  { name: "Figma", category: "UI/UX & Prototyping", proficiency: "Expert", icon: "Figma" },
  { name: "Adobe Photoshop", category: "Graphic & Photo", proficiency: "Expert", icon: "Image" },
  { name: "Adobe Illustrator", category: "Vector & Branding", proficiency: "Expert", icon: "PenTool" },
  { name: "Adobe XD", category: "UI Design", proficiency: "Advanced", icon: "Layout" },
  { name: "Figjam", category: "Workflows & Flows", proficiency: "Expert", icon: "GitFork" },
  { name: "Notion", category: "Product & Project Docs", proficiency: "Expert", icon: "FileText" },
  { name: "Maze", category: "Usability Testing", proficiency: "Advanced", icon: "CheckSquare" },
  { name: "Canva Pro", category: "Rapid Templates", proficiency: "Expert", icon: "Palette" },
  { name: "CapCut", category: "Motion & Reels", proficiency: "Advanced", icon: "Video" },
  { name: "CorelDraw", category: "Print Production", proficiency: "Advanced", icon: "Printer" },
];

export const DESIGN_PRINCIPLES = [
  {
    num: "01",
    title: "Empathy-First Problem Solving",
    description: "Deep user research and heuristic insights precede any visual decision. We solve real user friction points before polishing surfaces."
  },
  {
    num: "02",
    title: "Atomic & Scalable Token Systems",
    description: "Design systems must be living, accessible, and structured with systematic tokens for effortless developer handoff and multi-platform consistency."
  },
  {
    num: "03",
    title: "Conversion-Oriented Aesthetics",
    description: "Beauty with measurable intent. Visual hierarchy, micro-interactions, and clear affordances drive key metrics and business success."
  },
  {
    num: "04",
    title: "Kinetic & Tactile Feedback",
    description: "Subtle micro-animations, purposeful physics, and delightful transitions give interfaces a living, responsive feel."
  }
];
