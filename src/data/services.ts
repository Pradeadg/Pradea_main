import { skillGroups } from "./skills";

export const services = [
  {
    id: "product",
    name: skillGroups[0].name,
    title: "From early ideas to products ready to ship.",
    description: skillGroups[0].description,
    audience: "",
    contactOption: "Product Design (SaaS / Web App)",
    palette: "violet",
  },
  {
    id: "brand",
    name: skillGroups[1].name,
    title: "Crafted for Precision & Scalable Impact.",
    description: skillGroups[1].description,
    audience: "",
    contactOption: "Brand Identity & Visual Strategy",
    palette: "yellow",
  },
] as const;
