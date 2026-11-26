import {
  PERSONAL_INFO,
  CASE_STUDIES,
  SKILL_CATEGORIES,
  TOOL_STACK,
  EXPERIENCES,
  EDUCATION_LIST,
  DESIGN_PRINCIPLES,
} from "@/data/portfolioData";
import { PROFILE_EXPERIENCE } from "@/data/profile";

/* ==========================================================================
   AI KNOWLEDGE BASE & EDITORIAL RESPONSE ENGINE
   Refined for Editorial Retro AI Assistant (RetroAIBot)
   ========================================================================== */

export interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
  whatsappButton?: boolean;
}

// Function to determine response strictly based on portfolio content
export function getAIResponse(userPrompt: string): { text: string; whatsappButton?: boolean } {
  const q = userPrompt.toLowerCase().trim();

  // 1. Specific Case Study: Ngelola
  if (q.includes("ngelola")) {
    const ngelola = CASE_STUDIES.find((c) => c.title.toLowerCase().includes("ngelola"));
    if (ngelola) {
      return {
        text: `**${ngelola.title}** (${ngelola.category})\n_${ngelola.tagline}_\n\n${ngelola.overview}\n\n• **Context:** ${ngelola.clientOrContext} (${ngelola.period})\n• **Key Metrics:** ${ngelola.metrics.map((m) => `${m.label}: ${m.value}`).join(", ")}\n• **Core Focus:** ${ngelola.tags.join(", ")}\n\nYou can explore the full case study breakdown in the Selected Projects section on this page!`,
      };
    }
  }

  // 2. Identity, Background & Who is Adam Teja
  if (
    q.includes("background") ||
    q.includes("siapa") ||
    q.includes("who is") ||
    q.includes("tentang") ||
    q.includes("about") ||
    q.includes("biodata") ||
    q.includes("profil") ||
    q.includes("profile") ||
    q.includes("nama")
  ) {
    return {
      text: `**${PERSONAL_INFO.name} (${PERSONAL_INFO.alias})** is a **${PERSONAL_INFO.role}** with over **${PERSONAL_INFO.experienceYears} years** of experience based in ${PERSONAL_INFO.location}.\n\nAdam specializes in transforming complex enterprise problem spaces into high-converting digital products, design systems, SaaS, and Fintech applications. He has shipped over **80+ digital projects** across web and mobile platforms with a focus on conversion metrics, design systems, and user empathy.`,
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
    q.includes("how can i contact")
  ) {
    return {
      text: `You can reach Adam Teja directly through:\n\n• **WhatsApp:** [${PERSONAL_INFO.contacts.whatsapp}](https://wa.me/6285819699796)\n• **Email:** ${PERSONAL_INFO.contacts.email}\n• **LinkedIn:** [Pradea DG](${PERSONAL_INFO.contacts.linkedinUrl})\n• **Behance:** [Pradea](${PERSONAL_INFO.contacts.behanceUrl})\n\nAdam is currently open for Senior / Lead UI/UX Product Designer opportunities, Design System consulting, and enterprise product engagements.`,
      whatsappButton: true,
    };
  }

  // 4. Portfolio & Selected Case Studies
  if (
    q.includes("portofolio") ||
    q.includes("portfolio") ||
    q.includes("studi kasus") ||
    q.includes("case study") ||
    q.includes("proyek") ||
    q.includes("project") ||
    q.includes("karya") ||
    q.includes("shin") ||
    q.includes("fintech") ||
    q.includes("quantum")
  ) {
    const list = CASE_STUDIES.map(
      (c, i) =>
        `**${i + 1}. ${c.title}** (${c.category})\n_${c.tagline}_\n• **Context:** ${c.clientOrContext} (${c.period})\n• **Metrics:** ${c.metrics.map((m) => `${m.label}: ${m.value}`).join(", ")}`
    ).join("\n\n");

    return {
      text: `Here are Adam Teja's featured case studies:\n\n${list}\n\nYou can explore deep dives and design artifacts for each project in the Selected Projects section above!`,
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
    const expList = EXPERIENCES.map(
      (e) =>
        `• **${e.role}** at **${e.company}** (${e.period})\n  ${e.summary}\n  _Key Result: ${e.keyAchievements[0]}_`
    ).join("\n\n");

    return {
      text: `Adam Teja brings **${PROFILE_EXPERIENCE.yearsText}** of professional experience in Product Design, UI/UX, and Design Systems:\n\n${expList}`,
    };
  }

  // 6. Skills, Tools & Toolkit
  if (
    q.includes("skill") ||
    q.includes("keahlian") ||
    q.includes("kemampuan") ||
    q.includes("kompetensi") ||
    q.includes("alat") ||
    q.includes("tool") ||
    q.includes("software") ||
    q.includes("figma") ||
    q.includes("framer")
  ) {
    const categories = SKILL_CATEGORIES.map(
      (cat) => `• **${cat.category}:** ${cat.skills.map((s) => s.name).join(", ")}`
    ).join("\n");

    const tools = TOOL_STACK.map((t) => `${t.name} (${t.proficiency})`).join(", ");

    return {
      text: `Adam Teja's core competencies and primary toolkit:\n\n**Core Capabilities:**\n${categories}\n\n**Primary Tool Stack:**\n${tools}`,
    };
  }

  // 7. Certifications & Education
  if (
    q.includes("sertifikat") ||
    q.includes("sertifikasi") ||
    q.includes("certificate") ||
    q.includes("certification") ||
    q.includes("pendidikan") ||
    q.includes("education") ||
    q.includes("kuliah") ||
    q.includes("rakamin") ||
    q.includes("dicoding")
  ) {
    const eduList = EDUCATION_LIST.map(
      (e) =>
        `• **${e.degree}** — ${e.institution} (${e.period})\n  _Focus: ${e.skillsLearned.slice(0, 3).join(", ")}_`
    ).join("\n\n");

    return {
      text: `Verified Education & Professional Accreditations:\n\n${eduList}`,
    };
  }

  // 8. Design Philosophy & Process
  if (
    q.includes("filosofi") ||
    q.includes("philosophy") ||
    q.includes("proses") ||
    q.includes("process") ||
    q.includes("metode") ||
    q.includes("metodologi") ||
    q.includes("tahap") ||
    q.includes("prinsip") ||
    q.includes("lifecycle")
  ) {
    const principles = DESIGN_PRINCIPLES.map(
      (p) => `• **${p.num}. ${p.title}**\n  _${p.description}_`
    ).join("\n\n");

    return {
      text: `Adam Teja's Design Philosophy:\n_${PERSONAL_INFO.philosophy}_\n\n**Core Design Pillars:**\n${principles}`,
    };
  }

  // 9. Key Statistics
  if (
    q.includes("statistik") ||
    q.includes("stats") ||
    q.includes("berapa lama") ||
    q.includes("berapa proyek") ||
    q.includes("berapa tahun") ||
    q.includes("numbers")
  ) {
    const statsText = PERSONAL_INFO.stats
      .map((s) => `• **${s.value}**: ${s.label} (${s.description})`)
      .join("\n");
    return {
      text: `Key Portfolio Metrics:\n\n${statsText}`,
    };
  }

  // 10. Greetings & Friendly Inquiries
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
      text: `Hello! 👋 I am the AI Assistant for **Adam Teja (Pradea)**'s portfolio.\n\nI can answer questions regarding:\n1. 👤 Adam's background, bio, and role\n2. 💼 Case studies (Ngelola, Shin Tech, Fintech Nexus, etc.)\n3. 🛠️ UI/UX skills, tokens, and design systems\n4. 📈 ${PROFILE_EXPERIENCE.yearsText} career trajectory and achievements\n5. 📱 Direct contact info and WhatsApp collaboration\n\nWhat would you like to know?`,
    };
  }

  // 11. Strict Boundary Fallback
  return {
    text: `I am specialized specifically in **Adam Teja's** portfolio. I can answer questions regarding his design background, case studies (such as Ngelola), UI/UX skills, career timeline, and contact information.\n\nPlease feel free to pick one of the suggestion chips or ask about any project!`,
  };
}
