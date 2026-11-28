export const proofItems = [
  "Product Design",
  "UI/UX Design",
  "User Research",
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
    description: "From research to prototypes.",
    skills: [
      "User Research",
      "User Flows",
      "Wireframing",
      "Prototyping",
      "Usability Testing",
      "Design Thinking",
      "Journey Mapping",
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
      "Accessibility (WCAG)",
    ],
  },
  {
    name: "Build & AI Workflow",
    description: "Design that is buildable, and workflows that ship faster.",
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
      "Prompt Engineering",
      "LLM Orchestration",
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
      { name: "Figma", role: "UI/UX & prototyping", daily: true },
      { name: "FigJam", role: "Flows & workshops", daily: true },
      { name: "Miro", role: "Mapping & collaboration" },
      { name: "Maze", role: "Usability testing" },
      { name: "Notion", role: "Docs & project notes", daily: true },
      { name: "Google Analytics", role: "Behavior data" },
    ],
  },
  {
    category: "Build & Cloud",
    tools: [
      { name: "Next.js", role: "Front-end framework", daily: true },
      { name: "TypeScript / JavaScript", role: "Front-end logic", daily: true },
      { name: "Node.js", role: "Server-side JavaScript" },
      { name: "Supabase", role: "Database & auth", daily: true },
      { name: "AWS", role: "Cloud" },
    ],
  },
  {
    category: "AI & Spec-Driven",
    tools: [
      { name: "AWS Kiro", role: "Spec-driven development", daily: true },
      { name: "Orca", role: "Multi-agent task & workspace orchestration" },
      { name: "LLM Orchestration", role: "Multi-step AI workflows" },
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
  "TensorFlow",
  "Stable Diffusion",
];

export const earlierTools: readonly string[] = ["Adobe XD"];

export const tools = toolCategories.flatMap((cat) =>
  cat.tools.map((t) => [t.name, t.role] as const),
);
