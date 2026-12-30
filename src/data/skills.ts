export const proofItems = [
  "Product Design",
  "UI/UX Design",
  "Information Architecture",
  "Wireframing",
  "Prototyping",
  "Design Systems",
  "Figma",
  "Responsive Web Design",
  "Accessibility",
  "Next.js",
  "Supabase",
  "Spec-Driven Development",
] as const;

export interface SkillGroup {
  name: string;
  description: string;
  secondary?: boolean;
  skills: readonly string[];
}

export const skillGroups: readonly SkillGroup[] = [
  {
    name: "Product & UX",
    description: "From user flows to prototypes.",
    skills: [
      "Information Architecture",
      "User Flows",
      "Wireframing",
      "Prototyping",
    ],
  },
  {
    name: "UI & Design Systems",
    description: "Clear, consistent, accessible interfaces.",
    skills: [
      "UI Design",
      "Visual Design",
      "Design Systems",
      "Responsive Web Design",
      "Mobile App Design",
      "Accessibility basics",
    ],
  },
  {
    name: "Build & AI Workflow",
    description: "From Figma to AI-assisted implementation.",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "Next.js",
      "Tailwind CSS",
      "Supabase",
      "Spec-Driven Development",
      "AI-Assisted Software Development",
    ],
  },
  {
    name: "Graphic & Brand",
    description: "Where my career started.",
    secondary: true,
    skills: [
      "Brand Identity",
      "Brand Guidelines",
      "Social Media Design",
      "Presentation Design",
      "Vector Illustration",
      "Print Production",
    ],
  },
];

export interface ToolItem {
  name: string;
  role: string;
  daily?: boolean;
}

export interface ToolCategory {
  category: string;
  tools: readonly ToolItem[];
}

export const toolCategories: readonly ToolCategory[] = [
  {
    category: "Design & Research",
    tools: [
      { name: "Figma", role: "UI/UX & prototyping" },
      { name: "FigJam", role: "Flows & workshops" },
      { name: "Notion", role: "Docs & project notes" },
    ],
  },
  {
    category: "Build & Cloud",
    tools: [
      { name: "Next.js", role: "Front-end framework" },
      { name: "TypeScript / JavaScript", role: "Front-end logic" },
      { name: "Node.js", role: "Server-side JavaScript" },
      { name: "Supabase", role: "Database & auth" },
    ],
  },
  {
    category: "AI & Spec-Driven",
    tools: [
      { name: "AWS Kiro", role: "Spec-driven development" },
      { name: "Orca", role: "Multi-agent task & workspace orchestration" },
    ],
  },
];

export const brandMotionTools: readonly string[] = [
  "Illustrator",
  "Photoshop",
  "After Effects",
  "Premiere Pro",
  "CorelDRAW",
  "Canva Pro",
  "CapCut",
];

export const exploredTools: readonly string[] = [
  "Adobe XD",
];

export const earlierTools: readonly string[] = ["CorelDRAW"];

export const tools = toolCategories.flatMap((cat) =>
  cat.tools.map((t) => [t.name, t.role] as const),
);
