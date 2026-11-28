import { profile } from "../../data/profile";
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
}

export function getAIResponse(userPrompt: string): {
  text: string;
  whatsappButton?: boolean;
} {
  const q = userPrompt.toLowerCase().trim();

  // 1. Hold on case studies / unavailable project metrics
  if (
    q.includes("case study") ||
    q.includes("studi kasus") ||
    q.includes("metric") ||
    q.includes("sus") ||
    q.includes("ctr") ||
    q.includes("pilot") ||
    q.includes("proyek") ||
    q.includes("project") ||
    q.includes("portfolio") ||
    q.includes("portofolio")
  ) {
    return {
      text: `Detailed case study metrics and individual project breakdowns aren’t available through this assistant right now.\n\nYou can browse the Selected Work section on this page or reach out via the Contact section if you’d like Adam to walk through relevant work.`,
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
    q.includes("wa") ||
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
    q.includes("remote") ||
    q.includes("freelance") ||
    q.includes("service")
  ) {
    const serviceSummary = services
      .map((s) => `• **${s.name}:** ${s.description}`)
      .join("\n");

    return {
      text: `Adam is **open to remote Product & UI/UX roles** and select freelance projects.\n\n**Freelance Services:**\n${serviceSummary}\n\n**Direct Contact:**\n• **WhatsApp:** [${profile.whatsappLabel}](https://wa.me/${profile.whatsapp})\n• **Email:** ${profile.email}\n• **LinkedIn:** [Adam Teja Diwangsa](${profile.linkedin})\n• **Behance:** [Adam Teja Diwangsa](${profile.behance})`,
      whatsappButton: true,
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
