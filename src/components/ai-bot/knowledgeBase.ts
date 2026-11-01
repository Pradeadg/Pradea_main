import {
  PERSONAL_INFO,
  CASE_STUDIES,
  SKILL_CATEGORIES,
  TOOL_STACK,
  EXPERIENCES,
  EDUCATION_LIST,
  DESIGN_PRINCIPLES,
} from "@/data/portfolioData";

/* ==========================================================================
   AI KNOWLEDGE BASE & STRICT RESPONSE ENGINE
   Copyright (c) Rendy Ariawindana - 081805040354 - rendy.ariawindana@gmail.com
   ========================================================================== */

export interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
  whatsappButton?: boolean;
}

// Function to determine response strictly based on website content
export function getAIResponse(userPrompt: string): { text: string; whatsappButton?: boolean } {
  const q = userPrompt.toLowerCase().trim();

  // 1. Identity & Who is Adam Teja
  if (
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
      text: `**${PERSONAL_INFO.name} (${PERSONAL_INFO.alias})** adalah seorang **${PERSONAL_INFO.role}** dengan pengalaman lebih dari **${PERSONAL_INFO.experienceYears} tahun** yang berbasis di ${PERSONAL_INFO.location}.\n\nAdam berspesialisasi dalam mengubah ruang masalah kompleks menjadi produk digital yang menghasilkan konversi tinggi, seperti platform SaaS, Fintech, dan ekosistem desain berkinerja tinggi. Hingga saat ini, ia telah menyelesaikan lebih dari **80+ proyek** desain web, mobile, dan sistem visual.`
    };
  }

  // 2. Contact & WhatsApp & Hiring
  if (
    q.includes("kontak") ||
    q.includes("contact") ||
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
    q.includes("kerja sama")
  ) {
    return {
      text: `Anda dapat langsung menghubungi Adam Teja melalui:\n\n• **WhatsApp:** [${PERSONAL_INFO.contacts.whatsapp}](https://wa.me/6285819699796)\n• **Email:** pradea.dg@gmail.com / rendy.ariawindana@gmail.com\n• **Nomor Telepon:** 081805040354 / +62 858-1969-9796\n• **LinkedIn:** [Pradea DG](${PERSONAL_INFO.contacts.linkedinUrl})\n• **Behance:** [Pradea](${PERSONAL_INFO.contacts.behanceUrl})\n\nAdam terbuka untuk peluang Lead UI/UX, konsultasi sistem desain, dan proyek produk digital skala enterprise.`,
      whatsappButton: true
    };
  }

  // 3. Portofolio & Proyek / Studi Kasus
  if (
    q.includes("portofolio") ||
    q.includes("portfolio") ||
    q.includes("studi kasus") ||
    q.includes("case study") ||
    q.includes("proyek") ||
    q.includes("project") ||
    q.includes("karya") ||
    q.includes("ngelola") ||
    q.includes("shin") ||
    q.includes("fintech") ||
    q.includes("quantum")
  ) {
    const list = CASE_STUDIES.map(
      (c, i) => `**${i + 1}. ${c.title}** (${c.category})\n_${c.tagline}_\n• **Klien/Konteks:** ${c.clientOrContext} (${c.period})\n• **Metrik Utama:** ${c.metrics.map(m => `${m.label}: ${m.value}`).join(", ")}`
    ).join("\n\n");

    return {
      text: `Berikut adalah studi kasus & portofolio unggulan Adam Teja:\n\n${list}\n\nAnda dapat melihat detail lengkap dan metrik tiap proyek di bagian **Selected Portfolio** pada website ini!`
    };
  }

  // 4. Pengalaman Kerja / Experience / Career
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
      e => `• **${e.role}** di **${e.company}** (${e.period})\n  ${e.summary}\n  _Pencapaian: ${e.keyAchievements[0]}_`
    ).join("\n\n");

    return {
      text: `Adam Teja memiliki pengalaman profesional lebih dari **6+ tahun** di bidang UI/UX & Product Design:\n\n${expList}`
    };
  }

  // 5. Skill, Keahlian & Tools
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
      cat => `• **${cat.category}:** ${cat.skills.map(s => s.name).join(", ")}`
    ).join("\n");

    const tools = TOOL_STACK.map(t => `${t.name} (${t.proficiency})`).join(", ");

    return {
      text: `Keahlian & Toolkit yang dikuasai Adam Teja:\n\n**Kompetensi Utama:**\n${categories}\n\n**Primary Tool Stack:**\n${tools}`
    };
  }

  // 6. Sertifikasi & Edukasi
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
      e => `• **${e.degree}** — ${e.institution} (${e.period})\n  _Topik: ${e.skillsLearned.slice(0, 3).join(", ")}_`
    ).join("\n\n");

    return {
      text: `Pendidikan & Sertifikasi Terverifikasi Adam Teja:\n\n${eduList}`
    };
  }

  // 7. Filosofi & Prinsip Desain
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
      p => `• **${p.num}. ${p.title}**\n  _${p.description}_`
    ).join("\n\n");

    return {
      text: `Filosofi Desain Adam Teja:\n_${PERSONAL_INFO.philosophy}_\n\n**Prinsip Desain Utama:**\n${principles}`
    };
  }

  // 8. Statistik & Angka
  if (
    q.includes("statistik") ||
    q.includes("stats") ||
    q.includes("berapa lama") ||
    q.includes("berapa proyek") ||
    q.includes("berapa tahun")
  ) {
    const statsText = PERSONAL_INFO.stats
      .map(s => `• **${s.value}**: ${s.label} (${s.description})`)
      .join("\n");
    return {
      text: `Statistik Kunci Portofolio Adam Teja:\n\n${statsText}`
    };
  }

  // 9. Greeting / Salam
  if (
    q === "halo" ||
    q === "hello" ||
    q === "hi" ||
    q === "hai" ||
    q.startsWith("halo") ||
    q.startsWith("hi ") ||
    q.startsWith("hai ") ||
    q.includes("selamat pagi") ||
    q.includes("selamat siang") ||
    q.includes("selamat malam")
  ) {
    return {
      text: `Halo! 👋 Saya adalah asisten virtual resmi untuk portofolio **Adam Teja (Pradea)**.\n\nSaya dapat memberikan informasi lengkap seputar:\n1. 👤 Profil & Biografi Adam Teja\n2. 💼 Portofolio & Studi Kasus Proyek (Ngelola, Shin Tech, Fintech Nexus, dll)\n3. 🛠️ Skill UI/UX & Tool Stack (Figma, Design System, Prototyping)\n4. 📈 Riwayat Pengalaman Kerja (6+ Tahun)\n5. 🎓 Sertifikasi & Edukasi (Dicoding, Rakamin)\n6. 📱 Kontak Langsung & WhatsApp\n\nAda yang ingin Anda tanyakan?`
    };
  }

  // 10. STRICT BOUNDARY CHECK: Deny any query outside the website
  return {
    text: `Maaf, saya adalah asisten AI khusus portofolio **Adam Teja (Pradea)**. Saya diprogram untuk **hanya menjawab pertanyaan seputar konten yang ada di website ini** (profil Adam, portofolio proyek, keahlian UI/UX, pengalaman kerja, sertifikasi, serta kontak/kolaborasi).\n\nSaya tidak dapat memberikan jawaban untuk topik di luar portofolio web ini. Silakan tanyakan hal seputar proyek desain atau profil Adam Teja ya!`
  };
}
