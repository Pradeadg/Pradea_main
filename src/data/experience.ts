export interface ExperienceEntry {
  dates: string;
  role: string;
  company: string;
  employmentType: string;
  location: string;
  isCurrent: boolean;
  description: string;
  tools: readonly string[];
  outcomes: readonly string[];
}

export const experience: readonly ExperienceEntry[] = [
  {
    dates: "Apr 2026 – Present",
    role: "Co-founder & Product Designer",
    company: "Anvieo",
    employmentType: "Co-founder",
    location: "Bogor, West Java, Indonesia",
    isCurrent: true,
    description:
      "Co-founder and Product Designer for Anvieo, an ERP + AI platform designed for grassroots communities, working alongside our engineering lead.",
    tools: ["Figma", "FigJam", "Notion", "AWS Kiro"],
    outcomes: [
      "Designed light, responsive, inclusive interfaces with low cognitive load for grassroots community workflows.",
      "Created the GARDA AI module experience and produced the product pitch video for the Digdaya x Bank Indonesia hackathon.",
      "Defined shared design specs and component patterns for smooth handoff with our engineering lead.",
    ],
  },
  {
    dates: "Nov 2024 – Present",
    role: "Product & UI/UX Designer",
    company: "Self-employed",
    employmentType: "Freelance, Remote",
    location: "Bogor, West Java",
    isCurrent: true,
    description:
      "Delivering user research, wireframes, interactive prototypes, and buildable web and mobile interfaces for startups and independent clients.",
    tools: ["Figma", "Maze", "Next.js", "Tailwind CSS", "Supabase"],
    outcomes: [
      "Designed web and mobile user flows from discovery and wireframing through interactive Figma prototypes.",
      "Built and shipped personal web and e-commerce projects with Next.js, Tailwind CSS, and Supabase.",
      "Documented structured requirements and handoff specs so design translates cleanly into code.",
    ],
  },
  {
    dates: "Oct 2024 – Present",
    role: "Creative Designer",
    company: "PT Shin Teknologi Indonesia",
    employmentType: "Contract, On-site",
    location: "Bogor Regency",
    isCurrent: true,
    description:
      "Leading brand identity systems, product launch collateral, and social media visuals across consumer and automotive product lines.",
    tools: ["Figma", "Adobe Illustrator", "Adobe Photoshop", "Notion"],
    outcomes: [
      "Designed and published 100+ social media assets for a 73K+ follower community.",
      "Created cohesive brand guidelines covering logos, packaging, labels, and launch materials.",
      "Aligned editorial content schedules closely with marketing and product teams.",
    ],
  },
  {
    dates: "Nov 2019 – Nov 2024",
    role: "Graphic Designer",
    company: "Self-employed",
    employmentType: "Freelance, Remote",
    location: "Remote",
    isCurrent: false,
    description:
      "Delivered branding, visual identity, presentation, and marketing design projects for small businesses and startup brands.",
    tools: ["Adobe Illustrator", "Adobe Photoshop", "CorelDRAW", "Canva Pro"],
    outcomes: [
      "Completed 80+ client projects across branding, marketing collateral, and digital campaigns.",
      "Translated business briefs into clean brand guidelines and reusable asset kits.",
    ],
  },
  {
    dates: "Jun 2022 – Aug 2024",
    role: "Graphic Designer",
    company: "Dika’s Studio",
    employmentType: "Full-time, On-site",
    location: "Bogor",
    isCurrent: false,
    description:
      "Produced high-volume digital templates and marketplace assets for global creative distribution platforms.",
    tools: ["Adobe Illustrator", "Adobe Photoshop", "Canva Pro", "CapCut"],
    outcomes: [
      "Created 150+ assets per month for Canva Creator, Freepik, and CapCut marketplaces.",
      "Produced modular layout templates, vector illustration packs, and motion visual elements.",
    ],
  },
  {
    dates: "Jan 2019 – Jan 2022",
    role: "Graphic Designer",
    company: "PT S.I.P Media",
    employmentType: "Full-time, On-site",
    location: "Bogor",
    isCurrent: false,
    description:
      "Transitioned into interface work alongside corporate branding, designing mobile and web applications with clear visual hierarchy.",
    tools: ["Adobe XD", "Adobe Illustrator", "Adobe Photoshop"],
    outcomes: [
      "Designed mobile and web application interfaces with a focus on clear visual hierarchy.",
      "Created company visual identity systems, presentation decks, icon sets, and user guidebooks.",
    ],
  },
  {
    dates: "Jul 2018 – Jan 2019",
    role: "Graphic Designer",
    company: "PT Corona Promo",
    employmentType: "Full-time, On-site",
    location: "Kota Bogor",
    isCurrent: false,
    description:
      "Started in graphic design and print production, handling prepress layouts, large-format print, and custom merchandise output.",
    tools: ["CorelDRAW", "Print Production"],
    outcomes: [
      "Designed promotional banners, vector graphics, and print marketing collateral.",
      "Managed prepress setup and finishing workflows for commercial print production.",
    ],
  },
];

export type CredentialGroup =
  | "Featured"
  | "Digdaya x Hackathon"
  | "Design & Product"
  | "Build & AI"
  | "Foundation";

export interface CredentialItem {
  id: string;
  group: CredentialGroup;
  year: string;
  type: string;
  title: string;
  school: string;
  subtitle?: string;
  credentialId?: string;
  secondaryCredentialId?: string;
  verifyUrl?: string;
  featured?: boolean;
  skills: readonly string[];
}

export const LINKEDIN_CREDENTIALS_URL =
  "https://www.linkedin.com/in/adamtejadiwangsa";

export const education: readonly CredentialItem[] = [
  {
    id: "cred-rakamin",
    group: "Featured",
    year: "Jan – May 2024",
    type: "UI/UX Bootcamp",
    title: "UI/UX Full Stack Bootcamp",
    school: "Rakamin Academy",
    subtitle: "Runner-Up Best Final Project Team (Team Angelo) · Capstone: Ngelola",
    credentialId: "432UIUX1352024-BG",
    secondaryCredentialId: "432UIUX1352024",
    featured: true,
    skills: [
      "User Research & Synthesis",
      "Wireframing & User Flows",
      "Figma Prototyping",
      "Usability Testing",
      "Capstone: Ngelola (Team Angelo)",
    ],
  },
  {
    id: "cred-digdaya-practitioner",
    group: "Digdaya x Hackathon",
    year: "Aug 2026",
    type: "Practitioner Training",
    title: "Practitioner Training Program — Digdaya x Hackathon",
    school: "Pusat Inovasi Digital Indonesia (Bank Indonesia & partners)",
    credentialId: "1986/PLT2260383/PRACTITIONER/2026",
    skills: [
      "RAG Frameworks & LLM MVP Implementation",
      "Startup Business Development",
      "AI-Powered PaaS Prototyping",
      "Designing Financial Experience at Scale",
    ],
  },
  {
    id: "cred-digdaya-essential",
    group: "Digdaya x Hackathon",
    year: "Jun 2026",
    type: "Essential Training",
    title: "Essential Training Program — Digdaya x Hackathon",
    school: "Pusat Inovasi Digital Indonesia (Bank Indonesia & partners)",
    credentialId: "0486/PLT2260383/ESSENTIAL/2026",
    skills: [
      "Design Thinking",
      "Project Management Execution",
      "Startup Journey & Impact",
      "Applied AI Solutions",
    ],
  },
  {
    id: "cred-dicoding-ux",
    group: "Design & Product",
    year: "May 2026",
    type: "Design & Product",
    title: "UX Design Basics",
    school: "Dicoding Indonesia",
    credentialId: "6RPN772OQX2M",
    verifyUrl: "https://www.dicoding.com/certificates/6RPN772OQX2M",
    skills: [
      "Design Thinking Framework",
      "Empathy & Journey Mapping",
      "Wireframes & High-Fidelity Prototypes",
      "Usability Study & UX Case Study",
    ],
  },
  {
    id: "cred-dicoding-pm",
    group: "Design & Product",
    year: "Jul 2026",
    type: "Design & Product",
    title: "Project Management Basics",
    school: "Dicoding Indonesia",
    credentialId: "GRX5W7Q12Z0M",
    verifyUrl: "https://www.dicoding.com/certificates/GRX5W7Q12Z0M",
    skills: [
      "Project Lifecycle & Planning",
      "Waterfall, Agile & Lean Workflows",
      "Cross-Functional Collaboration",
    ],
  },
  {
    id: "cred-dicoding-kiro",
    group: "Build & AI",
    year: "Nov 2026",
    type: "AWS AI Academy 2026",
    title: "Spec-Driven Development with Kiro",
    school: "Dicoding Indonesia",
    credentialId: "0LZ0JR0GQX65",
    verifyUrl: "https://www.dicoding.com/certificates/0LZ0JR0GQX65",
    skills: [
      "Spec-Driven Development (SDD)",
      "Structured Requirements & Design Docs",
      "Prompt Engineering for AI-Assisted Builds",
      "Automated Code Review & Quality",
    ],
  },
  {
    id: "cred-dicoding-frontend",
    group: "Build & AI",
    year: "Oct 2026",
    type: "Build & AI",
    title: "Front-End Web Development Fundamentals",
    school: "Dicoding Indonesia",
    credentialId: "07Z6Q4MDMZQR",
    verifyUrl: "https://www.dicoding.com/certificates/07Z6Q4MDMZQR",
    skills: [
      "Modern JavaScript & Async REST APIs",
      "CSS Grid & Responsive Layouts",
      "Reusable Web Components",
    ],
  },
  {
    id: "cred-dicoding-genai",
    group: "Build & AI",
    year: "Jul 2026",
    type: "Build & AI",
    title: "Generative AI Fundamentals",
    school: "Dicoding Indonesia",
    credentialId: "GRX5W5N8RZ0M",
    verifyUrl: "https://www.dicoding.com/certificates/GRX5W5N8RZ0M",
    skills: [
      "Text, Image & Audio Generation",
      "Open-Weight Models",
      "Stable Diffusion & Multimodal Workflows",
    ],
  },
  {
    id: "cred-dicoding-dl",
    group: "Build & AI",
    year: "Jul 2026",
    type: "Build & AI",
    title: "Deep Learning Fundamentals",
    school: "Dicoding Indonesia",
    credentialId: "81P2OE9QQZOY",
    verifyUrl: "https://www.dicoding.com/certificates/81P2OE9QQZOY",
    skills: [
      "Neural Networks & TensorFlow",
      "NLP & Image Classification",
      "Model Evaluation & Deployment",
    ],
  },
  {
    id: "cred-smk-amaliah",
    group: "Foundation",
    year: "2015 – 2018",
    type: "Vocational Foundation",
    title: "Vocational High School, Multimedia",
    school: "SMK Amaliah 1, Kab. Bogor",
    skills: [
      "Graphic Design Fundamentals",
      "Typography & Layout",
      "Vector & Raster Production",
      "Audio-Visual Editing",
    ],
  },
];
