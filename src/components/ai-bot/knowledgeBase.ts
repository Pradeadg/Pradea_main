import { profile, PROFILE_EXPERIENCE } from "../../data/profile";
import {
  brandMotionTools,
  earlierTools,
  exploredTools,
  skillGroups,
  toolCategories,
} from "../../data/skills";
import { experience, education } from "../../data/experience";
import { principles, lifecycle, workflowMeta } from "../../data/principles";
import { services } from "../../data/services";

/* ==========================================================================
   AI KNOWLEDGE BASE & COPY V2 RESPONSE ENGINE
   Strictly grounded on Copy v2 portfolio facts only.
   ========================================================================== */

export interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
  whatsappButton?: boolean;
  followUp?: string;
}

export function getAIResponse(userPrompt: string): {
  text: string;
  whatsappButton?: boolean;
  followUp?: string;
} {
  const q = userPrompt.toLowerCase().trim();

  if (q === "what did adam build for fazch?") {
    return {
      text: "Adam designed the storefront in Figma and built it with Next.js. Shoppers can check sizes, stock and shipping on mobile, and the owner can publish collections. FAZCH is **Pre-launch**.",
      followUp: "How does Credit Risk work?",
    };
  }
  if (q === "how does credit risk work?") {
    return {
      text: "The dashboard concept shows why a case was flagged, how confident the model is and who can act. A decision log keeps the review traceable.",
      followUp: "Skills & experience",
    };
  }

  if (/\b(metrics?|sus|ctr|pilots?)\b/.test(q)) {
    return { text: "I can walk you through the designs, but I can’t verify those results from the portfolio.", followUp: "Explore Adam's projects" };
  }

  if (/fazch|credit risk|case stud|studi kasus|proyek|project|port[o]?folio/.test(q)) {
    return {
      text: "Here are two of Adam’s projects:\n\n[FAZCH](/work/fazch) · **Pre-launch**\nA mobile storefront for Muslim clothing, including matching outfits for fathers and sons.\n\n[Credit Risk Management Dashboard](/work/credit-risk-management) · **Concept**\nA dashboard that helps reviewers see why a case was flagged and who can act.",
      followUp: "What did Adam build for FAZCH?",
    };
  }

  if (q === "skills & experience") {
    return {
      text: `Adam has **${PROFILE_EXPERIENCE.yearsLabel}** and has focused on product and UI/UX design since ${PROFILE_EXPERIENCE.uiuxFocusStartYear}. He designs in Figma and builds with Next.js, Tailwind CSS and Supabase.`,
      followUp: "Explore Adam's projects",
    };
  }

  if (/freelance|services?/.test(q)) {
    return {
      text: services.map(s => `**${s.name}**\n${s.description}`).join("\n\n"),
      followUp: "Contact Adam",
    };
  }

  // 2. Identity, Background & Who is Adam Teja Diwangsa
  if (
    q.includes("background") ||
    q.includes("siapa") ||
    q.includes("who is") ||
    q.includes("tentang") ||
    q.includes("about") ||
    q.includes("biodata") ||
    q.includes("profil") ||
    q.includes("profile") ||
    q.includes("nama") ||
    q.includes("anvieo")
  ) {
    return {
      text: `**${profile.name}** is a **${profile.role}** based in ${profile.location}.\n\nHe has **7+ years in creative design** (starting in 2018) and shifted his focus to **UI/UX and product design in 2024**. He designs in Figma and builds with Next.js, Tailwind CSS, and Supabase.\n\nHe is also **Co-founder & Product Designer at Anvieo**, an ERP + AI platform for grassroots communities, working alongside the engineering lead.`,
    };
  }

  // 3. Contact, WhatsApp & Hiring
  if (
    q.includes("contact") ||
    q.includes("kontak") ||
    q.includes("whatsapp") ||
    /\bwa\b/.test(q) ||
    q.includes("telepon") ||
    q.includes("phone") ||
    q.includes("email") ||
    q.includes("hubungi") ||
    q.includes("hire") ||
    q.includes("rekrut") ||
    q.includes("kolaborasi") ||
    q.includes("kerjasama") ||
    q.includes("reach") ||
    q.includes("role") ||
    q.includes("remote")
  ) {
    return {
      text: `Email Adam at [${profile.email}](mailto:${profile.email}) or message him on WhatsApp. For a project, a short brief and your timeline are a good start.`,
      whatsappButton: true,
      followUp: "Freelance services",
    };
  }

  // 4. How he works: Workflow & Design Approach
  if (
    q.includes("how does he work") ||
    q.includes("workflow") ||
    q.includes("spec") ||
    q.includes("kiro") ||
    q.includes("orca") ||
    q.includes("approach") ||
    q.includes("filosofi") ||
    q.includes("philosophy") ||
    q.includes("proses") ||
    q.includes("process") ||
    q.includes("metode") ||
    q.includes("prinsip")
  ) {
    const pillars = principles
      .map((p) => `• **0${p.id} ${p.title}:** ${p.body}`)
      .join("\n");
    const steps = lifecycle
      .map((s, i) => `• **0${i + 1} ${s.title}:** ${s.body}`)
      .join("\n");

    return {
      text: `**Design Approach:**\n${pillars}\n\n**${workflowMeta.title}:**\n_${workflowMeta.honestNote}_\n${steps}\n\n${workflowMeta.closing}`,
    };
  }

  // 5. Work Experience & Career History
  if (
    q.includes("pengalaman") ||
    q.includes("experience") ||
    q.includes("karir") ||
    q.includes("career") ||
    q.includes("kerja") ||
    q.includes("riwayat") ||
    q.includes("perusahaan")
  ) {
    const expList = experience
      .map((e) => `• **${e.role}** — ${e.company} (${e.dates})`)
      .join("\n");

    return {
      text: `Adam brings **7+ years in creative design** (2018 – Present), with a formal focus on UI/UX and product design since 2024:\n\n${expList}`,
    };
  }

  // 6. Skills & Tools
  if (
    q.includes("skill") ||
    q.includes("keahlian") ||
    q.includes("kemampuan") ||
    q.includes("kompetensi") ||
    q.includes("alat") ||
    q.includes("tool") ||
    q.includes("software") ||
    q.includes("figma") ||
    q.includes("next") ||
    q.includes("supabase")
  ) {
    const groups = skillGroups
      .map((g) => `• **${g.name}:** ${g.skills.join(", ")}`)
      .join("\n");
    const toolSummary = toolCategories
      .map((c) => `• **${c.category}:** ${c.tools.map((t) => t.name).join(", ")}`)
      .join("\n");

    return {
      text: `**Skills:**\n${groups}\n\n**Tools:**\n${toolSummary}\n• **Brand & Motion:** ${brandMotionTools.join(", ")}\n• **Also explored:** ${exploredTools.join(", ")} · **Earlier tools:** ${earlierTools.join(", ")}`,
    };
  }

  // 7. Education & Credentials
  if (
    q.includes("sertifikat") ||
    q.includes("sertifikasi") ||
    q.includes("certificate") ||
    q.includes("certification") ||
    q.includes("credential") ||
    q.includes("pendidikan") ||
    q.includes("education") ||
    q.includes("rakamin") ||
    q.includes("dicoding") ||
    q.includes("digdaya") ||
    q.includes("smk")
  ) {
    const credList = education
      .map((c) => `• **${c.title}** — ${c.school} (${c.year})`)
      .join("\n");

    return {
      text: `**Education & Credentials:**\n${credList}`,
    };
  }

  // 8. LinkedIn-verified Stats
  if (
    q.includes("statistik") ||
    q.includes("stats") ||
    q.includes("berapa") ||
    q.includes("numbers")
  ) {
    const statsText = profile.stats
      .map((s) => `• **${s.value}** — ${s.label} (${s.detail})`)
      .join("\n");
    return {
      text: `Portfolio highlights:\n\n${statsText}`,
    };
  }

  // 9. Greetings
  if (
    q === "halo" ||
    q === "hello" ||
    q === "hi" ||
    q === "hey" ||
    q.startsWith("halo") ||
    q.startsWith("hello") ||
    q.startsWith("hi ") ||
    q.startsWith("hey ") ||
    q.includes("good morning") ||
    q.includes("good afternoon") ||
    q.includes("good evening") ||
    q.includes("selamat")
  ) {
    return {
      text: `Hi! I’m **Adam Teja AI Assistant**.\n\nAsk me about Adam’s background, skills and tools, spec-driven workflow, experience, credentials, or how to get in touch.`,
    };
  }

  // 10. Unknown / Out-of-scope fallback
  return {
    text: `That information isn’t available in this portfolio assistant. Feel free to ask about Adam’s background, skills, workflow, experience, or credentials — or reach out directly in the Contact section.`,
  };
}
