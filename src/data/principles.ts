export const principles = [
  {
    id: 1,
    title: "Research-led",
    body: "I start with the task, the available evidence and the questions that still need answers.",
  },
  {
    id: 2,
    title: "Systems thinking",
    body: "Reusable components, clear typography, and shared naming keep products consistent and make collaboration with engineers straightforward.",
  },
  {
    id: 3,
    title: "Buildable by default",
    body: "I design with real layout constraints, states, and data in mind. Building with Next.js and Supabase helps me spot edge cases early.",
  },
  {
    id: 4,
    title: "Clear and inclusive",
    body: "High contrast, legible hierarchy, and low cognitive load matter most when designing for non-technical users and everyday workflows.",
  },
] as const;

export const approachClosingNote =
  "I use AI for early drafts and check the result against the design brief.";

export const lifecycle = [
  {
    title: "Discover",
    body: "Clarify the problem, user goals, constraints, and real content before jumping into layout or code.",
  },
  {
    title: "Specify",
    body: "Write clear requirements, design decisions, and task lists up front so nothing gets lost in translation.",
  },
  {
    title: "Design",
    body: "Explore structure, components, and interactive states in Figma with accessibility and build feasibility in mind.",
  },
  {
    title: "Build",
    body: "Use AI agents like AWS Kiro and Orca against the spec to generate clean Next.js, Tailwind, and Supabase implementation.",
  },
  {
    title: "Review & Ship",
    body: "Audit copy, responsiveness, keyboard access, and visual polish by hand before shipping.",
  },
] as const;

export const workflowMeta = {
  eyebrow: "Current Workflow",
  title: "Spec-Driven Product Workflow",
  subtitle:
    "How I take a product from idea to shipped, with AI agents doing the building and me reviewing every step.",
  honestNote:
    "I recently moved to a spec-first workflow, and this portfolio was built with it.",
  closing: "Spec first. Agent-built. Human-reviewed.",
} as const;
