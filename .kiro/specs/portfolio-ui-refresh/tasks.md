# Implementation Plan — Portfolio UI Refresh (v2: Maria full reference)

> **Group 18 aktif hanya untuk relokasi section sesuai Req 30.** Checklist screening sebelumnya dan Group 0–17 adalah riwayat.

> Simpan di: `.kiro/specs/portfolio-ui-refresh/tasks.md` (ganti v1)
> **Satu group per iterasi.** Tiap task menunjuk requirement-nya. P0 wajib, P1 polish, P2 opsional.

## Aturan eksekusi
- Jangan ubah file di luar scope group yang sedang dikerjakan.
- Jangan ubah copy/teks milik Adam. Konten hanya dipindah ke data file.
- Nilai `[VERIFY]` / `[OPEN]` / `[REF-INFER]`: pakai default di spec dan tandai `// TODO(verify)`.
- Setelah tiap group: build lolos + centang Definition of Done (bagian akhir).
- **Jangan bangun komponen sebelum token dan primitive-nya ada** (Group 1–2 dulu).

---

## Group 0 — Cleanup & integritas konten (P0)

- [x] 0.1 Hapus teks sisa tool di Philosophy ("I'll read the conflict in the file…")
  - _Requirements: 1.4_
- [x] 0.2 Buat `data/work.ts` (`WorkItem`, `verified`); pindahkan 4 card; constructer.ai → `verified:false`/hapus; 3 lainnya `verified:false` sampai dikonfirmasi
  - Filter production hanya `verified:true`
  - _Requirements: 1.1, 1.2, 1.3, 1.6_
- [x] 0.3 Buat `data/profile.ts` sebagai sumber tunggal angka pengalaman; ganti semua kemunculannya
  - Nilai kanonik menunggu input (`[OPEN]` O2)
  - _Requirements: 1.5_

## Group 1 — Token, font, base styles (P0)

- [x] 1.1 Tambah `styles/tokens.css` dari design.md bagian 5 (termasuk 4 `@property`), import di root layout
  - _Requirements: 2.1, 2.2_
- [x] 1.2 Pasang Plus Jakarta Sans via `next/font` (300–700, `--font-sans`, fallback metrik)
  - _Requirements: 2.3_
- [x] 1.3 Buat `styles/base.css`: reset, html/body, selection, focus-visible, skip-link, sr-only, container (52/32/20), eyebrow, `.btn*`, `.tag`, reduced-motion
  - _Requirements: 3.1–3.8, 6.1, 6.2, 6.3, 6.7_
- [x] 1.4 Tambah alias token lama (design.md 5.1) + petakan token ke theme Tailwind
  - Cek versi Tailwind dan `globals.css` dulu `[OPEN]` O7
  - _Requirements: 2.4, 2.5, 2.6_
- [x] 1.5 Bungkus `<main>` dengan `.scroll-layer`; set irama section (210/105, 80 mobile) dan margin label 80px
  - _Requirements: 4.1, 4.2, 4.3_
- [x] 1.6 Visual regression cepat: pastikan section lama tetap terbaca setelah alias
  - _Requirements: 2.4_

## Group 2 — Primitive (P0)

- [x] 2.1 `useReducedMotion` dan `ScrollReveal` (`slow`, `fromLeft/Right`, `d1…d4`, `data-fast-entry`, mobile offset)
  - _Requirements: 5.1–5.7_
- [x] 2.2 `SmartBtn` (+ blob pointer, `btn-icon`, `hover:none`)
  - _Requirements: 6.4, 6.5, 6.6_
- [x] 2.3 `LenisProvider` + anchor handler; lepas `scroll-smooth` (P1)
  - _Requirements: 18.1, 18.2, 18.3_
- [ ] 2.4 `useScrolled(8)` dan `useScrollSpy(ids)`
  - _Requirements: 7.4, 7.11_

## Group 3 — Navigasi (P0)

- [x] 3.1 `Nav` desktop: pill melayang, `--nav-w` 860→720, state `scrolled` (blur, border, shadow)
  - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.10_
- [x] 3.2 Logo dua baris + roll hover; inisial saat `scrolled` (huruf `drop`)
  - _Requirements: 7.5, 7.6_
- [x] 3.3 Link menu dengan slot roll 44px, aktif `yellow-9`, CTA `SmartBtn` blob violet
  - _Requirements: 7.7, 7.8, 7.9_
- [x] 3.4 Entri **Services** di `data/site.ts` (`feature:'services'`)
  - _Requirements: 7.11, 21.1_
- [x] 3.5 Mode mobile: bottom pill, header 52px, caret, page label, menu `max-height 300px`, `inert`
  - Jangan buat `mobileBar` terpisah
  - _Requirements: 8.1–8.6_

## Group 4 — Hero & marquee (P0)

- [x] 4.1 `WordReveal` + `Hero.module.css`: eyebrow dua warna, padding `clamp(88px,11vw,140px) 0 clamp(48px,6vw,80px)`, headline `clamp(52px,6.8vw,88px)`, sub 24px, `100dvh`, versi mobile (utuh above-the-fold `1366x768` & `1440x900`)
  - Teks tetap milik Adam
  - _Requirements: 9.1–9.7_
- [x] 4.2 `Marquee`: track ×2, ticker 55s, mask, pause saat hover, `aria-hidden` + `sr-only`, reduced-motion
  - _Requirements: 11.1–11.8_
- [x] 4.3 `ParticleText` untuk 1 kata (default "Precision"), fallback, pause offscreen (P1)
  - _Requirements: 10.1–10.6_

## Group 5 — Work (P0)

- [x] 5.1 `Work` jadi list vertikal (gap 64); hapus filter tab dan carousel; baca `getVisibleWork()`
  - _Requirements: 12.1_
- [x] 5.2 `WorkCard`: media 16/9 (mockup/img/video, varian ≤480px), tags, judul + suffix slot
  - _Requirements: 12.2, 12.3, 12.5, 12.6, 12.7, 12.11_
- [x] 5.3 Hover: link `translateY(-4px) scale(1.015)`, media `scale(1.08)`, suffix naik; warna suffix 4n+1…4n
  - _Requirements: 12.4, 12.8_
- [x] 5.4 Versi mobile: suffix inline statis, tag ≤3, judul `clamp(16px,4.5vw,24px)`
  - _Requirements: 12.9_
- [x] 5.5 Option A: beri `caseStudyHref: "/work/<slug>"` pada semua card Work terverifikasi, hapus `ProjectModal` dari `#work`, aktifkan `WorkCursor` ("View case study"), dan bangun route `/work/[slug]` pola case study Maria dengan data proyek Adam + `generateStaticParams`
  - _Requirements: 12.10, 13.5_
- [x] 5.6 `WorkCursor` + `data-palette` mengikuti card (P1)
  - _Requirements: 13.1–13.5_

## Group 6 — Philosophy / PrinciplesStack (P0)

- [x] 6.1 `data/principles.ts` dari 4 Core Pillar (teks tidak diubah)
  - _Requirements: 14.1_
- [x] 6.2 `PrinciplesStack`: sticky header + counter, card bertumpuk z 1→4, scale card tertimpa
  - Cek tidak ada ancestor `overflow:hidden`
  - _Requirements: 14.2, 14.3, 14.4, 14.8_
- [x] 6.3 `LetterReveal` untuk judul card (P1)
  - _Requirements: 14.5_
- [ ] 6.4 Styling card (default `approachCard`); catat `[VERIFY]` di kode
  - _Requirements: 14.6_
- [x] 6.5 Pastikan blok Tier B Lifecycle utuh di bawahnya
  - _Requirements: 14.7_

## Group 7 — Services (P0, removable)

- [x] 7.1 `data/services.ts`: 2 item (Product & UI/UX Design `violet`, Graphic & Brand Systems `yellow`); deskripsi disalin dari grup Skills Adam; `audience` kosong
  - _Requirements: 15.11_
- [x] 7.2 `Services` + `ServiceCard` + `Services.module.css`: grid, padding, shadow, warna per kartu, struktur label→judul→desc→tombol
  - Sisipkan antara Philosophy dan Contact
  - _Requirements: 15.1–15.6_
- [x] 7.3 Tombol "Learn more" per palet (`SmartBtn sm`)
  - _Requirements: 15.6_
- [x] 7.4 Border glow `::before` + `usePointerGlow`; mobile conic `glimmer` 12s (card 2 delay −6s)
  - _Requirements: 15.7, 15.8_
- [ ] 7.5 `TiltCard` (perspective 900px) desktop (P1)
  - _Requirements: 15.9_
- [x] 7.6 "Learn more" → scroll `#contact` + preselect opsi layanan (cek implementasi form dulu `[VERIFY]`)
  - _Requirements: 15.12_
- [x] 7.7 Gate dengan `FEATURES.services` (section, nav, footer)
  - _Requirements: 21.1, 21.3_

## Group 8 — Footer (P0)

- [x] 8.1 `Footer`: nama besar 10.2vw + reveal per kata, tagline, links, divider, baris bawah
  - _Requirements: 16.1, 16.2, 16.3_
- [x] 8.2 Versi mobile: `19.3vw`, `mobileBreak`, link kolom, padding bawah `clamp(120px,20vh,180px)`
  - _Requirements: 16.4_
- [x] 8.3 Isi konten dari footer Adam; tambah link Services kondisional
  - _Requirements: 16.5, 16.6_

## Group 9 — Migrasi section lama (P1)

- [ ] 9.1 **About**: split teks + foto 280px, foto bertumpuk 4/5, hover fan (mobile `data-fanned`)
  - _Requirements: 17.1, 17.2_
- [x] 9.2 **Skills**: pill berwarna 4 aksen, statis `flex-wrap`; persentase disembunyikan, data dipertahankan (`[OPEN]` O8)
  - _Requirements: 17.3_
- [x] 9.3 **Experience & Education**: card `surface-2` dengan ikon bulat, pembagi `wine-3`
  - _Requirements: 17.4_
- [x] 9.4 **Contact**: grid 2 kolom, field `surface-2`, `SmartBtn`; fungsi form/WhatsApp/copy email tidak berubah
  - _Requirements: 17.5, 17.6_
- [x] 9.5 Terapkan `ScrollReveal`, container, dan irama section ke semua section di atas
  - _Requirements: 17.1_

## Group 10 — Opsional (P2)

- [x] 10.1 Lifecycle Tier B dengan pola `ArchSection` (geometri SVG `[VERIFY]`)
  - _Requirements: 19.1_
- [x] 10.2 `LoadingScreen` intro + `data-hero-exit`/`data-fast-entry`
  - _Requirements: 19.2_
- [x] 10.3 Tint grain `noise-overlay` ke `150,125,105`
  - _Requirements: 19.3_
- [ ] 10.4 Skills versi physics drag (JS `[VERIFY]`) — ON HOLD per decision
  - _Requirements: 17.3_
- [x] 10.5 `AboutBioScroll`: `max-width: 75%; margin: 0; text-align: left;`, gap atas rapat, translasi vertikal `.bioInner` mengikuti scroll + transisi kata `--color-wine-2` (`#1c1c1c`) → `--color-text-default-12` (`#dedede`)
  - _Requirements: 19.4_

## Group 11 — QA & Definition of Done

- [x] 11.1 Uji 375 / 768 / 978 / 1440px, `1366x768`, dan query `hover:none` / `pointer:coarse`
  - _Requirements: 9.1, 20.1, 20.2_
- [x] 11.2 Reduced-motion: Lenis, marquee, particle, glimmer, reveal, stack, AboutBioScroll
  - _Requirements: 20.3_
- [x] 11.3 Keyboard-only + screen reader dasar (nav, menu, marquee, ParticleText, `/work/[slug]`)
  - _Requirements: 20.4_
- [x] 11.4 Audit kontras teks & dokumentasi trade-off `#1c1c1c` `AboutBioScroll`
  - _Requirements: 19.4, 20.7_
- [x] 11.5 Lighthouse Accessibility ≥ 95 (atau dokumentasi dampak `#1c1c1c` jika ada), CLS ≈ 0
  - _Requirements: 20.6_
- [x] 11.6 Tes hapus Services: `FEATURES.services=false`, build lolos, tanpa anchor mati
  - _Requirements: 21.2, 21.3_
- [x] 11.7 Cek akhir konten: tidak ada teks sisa tool, tidak ada `verified:false` di production, tidak ada teks/gambar Maria yang kebawa
  - _Requirements: 1.2, 1.4_

## Group 12 — Copy v2 Content, Credentials, Technical SEO & AI Assistant Sync

- [x] 12.1 Ekstrak & verifikasi metadata 10 sertifikat prioritas dari PDF (tanpa menyalin PDF mentah ke repo)
  - _Requirements: 17.4_
- [x] 12.2 Update Technical SEO (`layout.tsx` title, meta description, OG, JSON-LD `Person`), `sitemap.ts`, `robots.ts` dengan `NEXT_PUBLIC_SITE_URL`
  - _Requirements: 22.1, 22.2, 22.3_
- [x] 12.3 Update Hero, `ParticleText` (`"shipped"`), single DOM accessible text pada `WordReveal`/headline, dan 12 item Marquee Copy v2 (`Work` tetap untouched)
  - _Requirements: 9.1–9.4, 10.2, 10.6, 11.8_
- [x] 12.4 Update About (potret `public/about.png` + frame gelap, 4 stats LinkedIn, 3 paragraf `AboutBioScroll` tanpa `"two pilot partners"`)
  - _Requirements: 17.2, 19.4_
- [x] 12.5 Update Skills (4 grup pill tanpa persentase, hapus istilah terlarang) & Primary Tool Stack (`Daily` tags, Brand & Motion compact row, explored/earlier tools)
  - _Requirements: 17.3_
- [x] 12.6 Update Experience (7 posisi LinkedIn 2018–Present, tanpa `"two pilot partners"`, dengan GARDA AI + pitch video) & Credentials (ID & URL verifikasi PDF terverifikasi, tanpa `"Verified Credentials"`/`"Mastered Competencies"`)
  - _Requirements: 17.4_
- [x] 12.7 Update Design Approach (4 pilar Copy v2), Current Workflow (`ArchSection` 5 langkah `01–05`), Services (2 card kompak), Contact (conditional Budget untuk opsi freelance), & Footer (`Adam Teja Diwangsa.`)
  - _Requirements: 14.1, 15.1–15.12, 16.1–16.5, 17.5, 19.1_
- [x] 12.8 Update `RetroAIBot`, `AIChatModal`, & `knowledgeBase.ts` ke `Adam Teja AI Assistant` berbasis fakta Copy v2 (nol `"Senior"`, nol metrik/persentase, nol `"two pilot partners"`, nol Ngelola/case studies)
  - _Requirements: 22.4_
- [x] 12.9 Update test suite, jalankan `tsc --noEmit`, `npm test`, `npm run build`, `NEXT_PUBLIC_SERVICES=false npm run build`, Chrome QA (`375/768/978/1440px`, reduced-motion), & Lighthouse
  - _Requirements: 20.1–20.7, 21.3, 22.1–22.4_

## Group 13 — Anvieo Data, Assets & Initial Route Setup (`/work/anvieo`)

- [x] 13.1 Copy aset Anvieo ke `public/projects/anvieo/` (`anvieo-mark-light.png`, `anvieo-mark-dark.png`, `anvieo-msme-couple.png`)
- [x] 13.2 Tambah item `anvieo` (`verified: true`, `caseStudyHref: "/work/anvieo"`, struktur `01–11`, aturan Copy v2) ke `src/data/work.ts` dengan mempertahankan 4 card yang sudah ada
- [x] 13.3 Tambah preview kartu `anvieo` di `WorkCard.tsx` dan komponen interaktif `AnvieoProductMockups.tsx` (HR-First SaaS vs Managed-Service PT Pixel Dynamic UI switcher, Embedded GARDA Chat, Before/After Simplified Registration & Type Scale; ditandai `TODO(verify)`)
- [x] 13.4 Integrasi awal pada `WorkDetail.tsx` & `WorkDetail.module.css` _(superseded by Group 14 Maria Case Study Rebuild)_
- [x] 13.5 Perbarui test suite (`portfolioUiRefresh.test.ts`, `copyV2.test.ts`), jalankan `tsc --noEmit`, `npm test`, `npm run build`, verifikasi HTTP 200, Lighthouse (`/work/anvieo`), dan screenshot preview

## Group 14 — Case Study Maria Rebuild (Replacing `WorkDetail.tsx`)

> **Phase 2:** Membangun ulang `/work/[slug]` dan `/work/anvieo` dengan sistem modul Case Study Maria (`2-x2e9y4fe-od.css`), serta memensiunkan `WorkDetail.tsx` & `WorkDetail.module.css`.

- [x] 14.1 Bangun `src/components/case-study/Prose.module.css`, `ResearchQuote.tsx` + `ResearchQuote.module.css`, `RevealSection.tsx` + `RevealSection.module.css`, dan `QuickServiceCta.tsx` + `QuickServiceCta.module.css` sesuai token & aturan `prose-module`, `ResearchQuote-module`, `RevealSection-module`, dan `QuickServiceCta-module` `[REF-CSS]` (dengan guard kontras WCAG AA ≥ 4.5:1 pada `surface`/`surface-2`)
  - _Requirements: 20.7, 23.4, 23.5, 23.7_
- [x] 14.2 Bangun `src/components/case-study/TableOfContents.tsx` + `TableOfContents.module.css` mengikuti `TableOfContents-module` `[REF-CSS]` dengan `IntersectionObserver` scroll-spy aktif (`--project-accent`, semibold) dan sticky `.tocCol` (`top: 250px`, tersembunyi pada `≤768px`)
  - _Requirements: 23.3_
- [x] 14.3 Bangun `src/components/case-study/CaseStudyHero.tsx` + `CaseStudyHero.module.css` (`.cover`, `.heroGrid`, `.heroLeft` + `.tags` + `h1.title`, `.heroRight` + `.description` + `.summary` + 2×2 `.meta`, `.coverContainer > .coverImg` 16/9 & `≤480px` `350/338`) serta `NextProject.tsx` + `NextProject.module.css` (`.backSection`, `.projectNav` 2 kolom, `.projectNavThumb` `576/300` / `16/9` mobile, hover `opacity: 0.6`) mengikuti `page-module__V1Eyiq__*` `[REF-CSS]`
  - _Requirements: 23.2, 23.7_
- [x] 14.4 Bangun `src/components/case-study/CaseStudyLayout.tsx` + `CaseStudyLayout.module.css` yang mengomposisikan `CaseStudyHero`, `TableOfContents`, `Prose` / `ResearchQuote` / `.outcomesStack`, `AnvieoProductMockups` (`// TODO(verify)`), `RevealSection` + `QuickServiceCta`, dan `NextProject` untuk `/work/anvieo` (`01–11`) sekaligus mempertahankan seluruh section 4 case study existing
  - _Requirements: 23.1, 23.6_
- [x] 14.5 Migrasikan `src/app/work/[slug]/page.tsx` ke `CaseStudyLayout`, pindahkan `AnvieoProductMockups` ke `src/components/case-study/` (atau import bersih), dan hapus `src/components/sections/WorkDetail.tsx` & `src/components/sections/WorkDetail.module.css`
  - _Requirements: 12.10, 23.1_
- [x] 14.6 Verifikasi integritas aset `public/projects/anvieo/` (`alt` deskriptif, dimensi eksplisit) dan aturan Copy v2 (nol `"Senior"`, `"GT Wash"`, `"4+ hours/day"`, `"90%"`, `"two pilot partners"`, `"Kompost"`, `"ISO 27001 / SOC 2 / SLA 99.9%"`, `"builds Anvieo with Next.js"`, tanpa link `anvieo.com`) di seluruh komponen baru
  - _Requirements: 12.12, 23.6_
- [x] 14.7 Perbarui test suite (`src/test/portfolioUiRefresh.test.ts`, `src/test/copyV2.test.ts`) untuk memverifikasi arsitektur `src/components/case-study/*`, peniadaan `WorkDetail.tsx`, serta aturan konten Anvieo
  - _Requirements: 23.1–23.7_
- [x] 14.8 Jalankan `npx tsc --noEmit`, `npm test`, `npm run build`, cek HTTP 200 pada `/` dan seluruh 5 route `/work/[slug]`, Chrome QA (`375/768/978/1440px`, reduced-motion, keyboard/TOC scroll-spy), serta Lighthouse (`Accessibility ≥ 95`, `CLS ≈ 0`)
  - _Requirements: 20.1–20.7, 23.1–23.7_

## Group 15 — Case Study Transitions, 4:3 Placeholder Frames, Spacing, CTA & Global Scrollable Chatbot

- [x] 15.1 Bangun `PageTransition` (`TransitionProvider`, `usePageTransition`, `TransitionLink`, dan overlay ekspansi cover) mengikuti pola `3d2wud318k1-9.js` Maria untuk kartu `#work` → `/work/[slug]` dan `NextProject` → `/work/[next]`, menangkap rect/background/border-radius `[data-work-img]`, mengaktifkan `data-hero-exit`, serta menyinkronkan reset scroll `(0, 0)` dengan `LenisProvider` (dan mendukung `prefers-reduced-motion: reduce`)
  - _Requirements: 18.1, 18.3, 23.8_
- [x] 15.2 Ganti `AnvieoProductMockups` di dalam `/work/[slug]` saja (pertahankan kartu `#work` di `/` tetap `16:9`) dengan frame placeholder gambar `4:3` (`aspect-ratio: 4 / 3`, status `"No image"`) yang bersih dan siap untuk unggahan gambar masa depan, lalu pensiunkan `AnvieoProductMockups` dari `/work/anvieo`
  - _Requirements: 23.6_
- [x] 15.3 Perbaiki jarak vertikal pada `CaseStudyLayout` / `Prose` (`.section`, `.outcomesStack`, grid kartu, dan blok sebelum `h2`) dengan `margin-bottom` / `margin-top` ≥ `var(--space-16)` / `var(--space-20)` agar heading seperti `07 — DESIGN DECISIONS` tidak berdesakan dengan kartu di atasnya
  - _Requirements: 23.4, 23.6_
- [x] 15.4 Perbaiki `QuickServiceCta` (`"Discuss a similar project"`) agar menaut ke `/#contact` dengan gaya tombol solid kontras tinggi aktif (`surface-12` background, `surface` text, bebas override `.prose a`, blob `violet-9` saat hover, fokus/hover jelas)
  - _Requirements: 23.7_
- [x] 15.5 Pindahkan `RetroAIBot` ke `src/app/layout.tsx` (hapus dari `src/app/page.tsx` dan `src/app/work/[slug]/page.tsx`) agar tampil global, serta perbaiki gulir riwayat chat di `AIChatModal.tsx` dan `RetroAIBot.tsx` dengan `data-lenis-prevent`, `overflow-y: auto`, `overscroll-behavior: contain`, dan `min-height: 0`
  - _Requirements: 22.4_
- [x] 15.6 Perbarui test suite (`portfolioUiRefresh.test.ts`, `copyV2.test.ts`), jalankan `npx tsc --noEmit`, `npm test`, `npm run build`, cek HTTP 200 di seluruh route, Chrome QA (transisi, `scrollY === 0`, frame `4:3`, spasi `07 — DESIGN DECISIONS`, tombol CTA, dan gulir mousewheel di chatbot), Lighthouse, serta restart preview port `3002`
  - _Requirements: 20.1–20.7, 22.4, 23.6–23.8_

## Group 16 — Replace Fintech Nexus with Credit Risk Management Dashboard (`/work/credit-risk-management`)

- [x] 16.1 Inspeksi dan salin aset UI & diagram Credit Risk yang paling jernih dan terbaca (Risk Overview, Queue Management, Decision Log, Decision Tree, serta Information Architecture) ke `public/projects/credit-risk/` dengan nama file deskriptif
  - _Requirements: 1.6, 23.6_
- [x] 16.2 Ganti `fintech-nexus-app` (`Fintech Nexus` / `wealth-management`) di `src/data/work.ts` dengan `credit-risk-management` (`Credit Risk Management Dashboard`, `verified: true`, `caseStudyHref: "/work/credit-risk-management"`), berlabel eksplisit **`Concept Case Study · Self-Initiated`** (`In Exploration`), narasi `01–11` berbahasa Inggris sesuai Copy v2 (`~30s` dibingkai ketat sebagai **Design Goal**, `09–10` jujur bahwa validasi risk analyst menyusul, nol `"Senior"`), serta data sistem (Risk Score 0–100 dari 6 sumber, Confidence Threshold, 4-Quadrant Matrix, Automation Guardrails, Manual Review & Override Rules, Role Permission Matrix 4 peran, 5-Branch Decision Tree, 5-Level IA)
  - _Requirements: 1.6, 23.1, 23.6_
- [x] 16.3 Perbarui `WorkCard.tsx`, `CaseStudyHero.tsx`, `NextProject.tsx`, dan `CaseStudyLayout.tsx` (+ CSS) untuk merender thumbnail UI Credit Risk (`16:9` di `#work`) serta seluruh modul `01–11` dan gambar UI/diagram `4:3` nyata dari `public/projects/credit-risk/` di `/work/credit-risk-management`, sambil tetap mempertahankan frame `4:3` `"No image"` untuk proyek tanpa aset unggahan (seperti `anvieo`)
  - _Requirements: 12.2, 23.2, 23.6_
- [x] 16.4 Pastikan `knowledgeBase.ts` / `RetroAIBot` bebas dari referensi `Fintech Nexus` atau metrik tak terbukti, lalu perbarui `src/test/portfolioUiRefresh.test.ts` dan `src/test/copyV2.test.ts`
  - _Requirements: 22.4, 23.6_
- [x] 16.5 Jalankan `npx tsc --noEmit`, `npm test`, `npm run build`, verifikasi HTTP 200 di `/` dan seluruh route `/work/[slug]`, Chrome QA (`1440px` & `375px`, `PageTransition`, frame `4:3`, nol `Fintech Nexus`), Lighthouse pada `/work/credit-risk-management` (`Accessibility ≥ 95`, `CLS ≈ 0`), tangkap screenshot di `scratch/`, dan restart preview port `3002`
  - _Requirements: 20.1–20.7, 23.6–23.8_

## Group 17 — Case Study Top Cover Placement & 3:2 Full-Width Image Frames

- [x] 17.1 Pindahkan `.coverContainer > .coverImg` di `CaseStudyHero.tsx` & `CaseStudyHero.module.css` agar tampil **di atas** `.heroGrid` (tepat di bawah `.backRow` `← Back to Selected Work`), turunkan padding atas `.cover` ke `clamp(96px, 10vw, 132px)`, tambahkan penanda `data-case-study-cover` / `data-cover-img`, serta set `.coverImg` ke `width: 100%; aspect-ratio: 3 / 2;` (desktop dan mobile konsisten `3:2`, tanpa override `350/338`)
  - _Requirements: 23.2_
- [x] 17.2 Perbarui `CaseStudyLayout.tsx` & `CaseStudyLayout.module.css` agar seluruh frame gambar dalam artikel (baik gambar UI/diagram `credit-risk-management` maupun placeholder `"No image"` pada `anvieo` dan proyek lain) tampil **1 kolom full-width** (`width: 100%`) dengan **`aspect-ratio: 3 / 2`** (menggantikan `4 / 3`), sementara kartu `#work` di `/` tetap `16:9`
  - _Requirements: 12.2, 23.6_
- [x] 17.3 Perbarui target bounding box `PageTransition.tsx` (`getTargetCoverBox`) agar mendarat mulus ke posisi `.coverImg` teratas (`clamp(96px, 10vw, 132px)` + `.backRow`, lebar penuh `.container`, rasio `3:2`) dengan `scrollY === 0` saat navigasi dari `#work` maupun `NextProject`
  - _Requirements: 23.8_
- [x] 17.4 Perbarui test suite (`src/test/portfolioUiRefresh.test.ts`, `src/test/copyV2.test.ts`), jalankan `npx tsc --noEmit`, `npm test`, `npm run build`, cek HTTP 200 di `/` dan seluruh 5 route `/work/[slug]`, Chrome QA (`1440px` & `375px`: urutan cover di atas `.heroGrid`, rasio `3:2` = `1.5`, lebar penuh kontainer, `PageTransition`, `scrollY === 0`), Lighthouse pada `/work/anvieo` & `/work/credit-risk-management` (`Accessibility ≥ 95`, `CLS ≈ 0`), tangkap screenshot `v2-anvieo-top-3x2.png` & `v2-credit-risk-top-3x2.png` di `scratch/`, dan restart preview port `3002`
  - _Requirements: 20.1–20.7, 23.2, 23.6, 23.8_

---

## Group 18 — Portfolio untuk screening HR (P0)

Checklist berikut untuk Builder. Gunakan commit spec sebagai dasar dan simpan perubahan aplikasi dalam commit kode terpisah. Preview build untuk QA berjalan di port lain yang tersedia. Biarkan preview port `3002` berjalan. Push fase akhir menunggu konfirmasi target GitHub. Label `pradeaiklan` belum terverifikasi.

- [x] **18.1 Audit bukti dan jaga katalog.** Catat sumber, izin, dan keterbacaan kandidat artefak. Buat pilihan tiga kartu yang hanya dipakai oleh Home dan pertahankan katalog terverifikasi untuk route/Prev–Next/sitemap. Set urutan berdasarkan bukti, status konsep Credit Risk, dan ringkasan kartu yang terbaca tanpa hover. Audit placeholder dan metrik Ngelola di kartu serta studi kasus. Catat materi yang masih menunggu pemilik dan fallback yang dipakai. _Req 25._
- [x] **18.2 Susun jalur recruiter di Home.** Render Hero, tiga Selected Work, ringkasan Experience dengan link detail, lalu Contact recruiter. Atur Hero untuk `375x812` sambil menjaga copy, Download CV, dan navigasi/visual desktop. Simpan materi asli yang dikeluarkan dari jalur Home. _Req 24._
- [x] **18.3 Pindahkan materi profil ke About.** Bawa About/bio/media, Skills/Tool Stack, Experience lengkap, dan Education/Credentials termasuk verifikasi yang sah. Ringkas How I work dari sumber yang ada dan tampilkan Shin Tech/Creator Vault sebagai karya tambahan. Jaga akses CV/recruiter dan link ke bagian yang dipindah. _Req 25.2, 26, 28.1._
- [x] **18.4 Pindahkan Services dan form.** Reuse `data/services.ts` dan `data/contact.ts`. Verifikasi preselect setiap kartu, conditional Budget, fokus/error dan draft WhatsApp pada form kanonik `/services#contact`. Gate route, menu, sitemap, form, dan CTA dengan flag yang sama serta tetapkan fallback yang ada di design §13.3. _Req 27, 28.5._
- [x] **18.5 Selaraskan route, anchor, dan interaksi.** Selaraskan nav/footer/CTA, metadata/sitemap, dan bookmark lama. Pertahankan case study layout, active state desktop/mobile, menu keyboard, reduced motion, serta chatbot global. Reproduksi jalur CTA dari studi kasus, lalu verifikasi pendaratan pada form setelah route selesai dirender. _Req 28, Req 22 yang masih berlaku._
- [x] **18.6 Perbarui dan jalankan pemeriksaan repo.** Periksa suite yang mereferensikan daftar Work Home, placeholder, atau target CTA lama (terutama `portfolioUiRefresh.test.ts` dan `copyV2.test.ts`). Sesuaikan assertion yang digantikan dan cakup regresi katalog, flag/fallback, serta opsi/payload form. Jalankan `npm run lint`, `npx tsc --noEmit`, `npm test`, dan `npm run build` sesuai toolchain yang tersedia. Jika script lint tidak bisa berjalan, catat hasilnya dan jalankan entry point alternatif hanya jika tersedia di repo/toolchain. Jalankan ulang build dengan `NEXT_PUBLIC_SERVICES=false` dan QA varian off dari artefak yang benar. Di PowerShell set `$env:NEXT_PUBLIC_SERVICES = 'false'` sebelum build varian off dan pulihkan nilai sebelumnya setelah rangkaian cek. _Req 29.1._
- [x] **18.7 Selesaikan QA browser dan bukti.** Jalankan matriks di bawah, simpan screenshot viewport pertama, laporkan hasil aktual dan item yang masih terbuka, lalu buat commit kode terpisah. _Req 24–29._

Bukti 18.6 tercatat dalam laporan audit dan QA Group 18 untuk revisi `4692321c49a6b1fc87cc9d3710ac119b7a78db8e`. Lint noninteraktif lulus (0 error, 8 peringatan), typecheck lulus, serta test dan build lulus pada konfigurasi default dan Services off. QA Chrome lulus 19/19 pada build default dan 14/14 pada build Services off.

### Matriks QA dan Definition of Done Group 18

| Cakupan | Langkah dan bukti lulus |
|---|---|
| Screening Home | Uji desktop `1366x768`/`1440x900`, breakpoint menengah dari Req 20, dan mobile `375x812` dengan pointer coarse. Muat `/` tanpa scroll, ambil screenshot desktop dan mobile, serta cek role, headline/proposisi, CTA Work utuh dan bisa diklik pada viewport awal mobile. Coba scan 10–30 detik untuk menemukan role, konteks pengalaman, Work dan akses CV. Klik Work dan cek ketiga kartu, konteks yang terlihat, label konsep, urutan sesuai bukti, dan alur ke Experience lalu Contact. |
| Route dan katalog | Buka `/`, `/about`, `/services` (default), dan semua lima `/work/[slug]` (slug di Req 25 dan O1). Coba tautan langsung dan navigasi UI. Verifikasi profil/media, Skills/Tool Stack, timeline penuh, link verifikasi sah, link Shin Tech/Creator Vault, metadata/sitemap, Back to Selected Work, TOC, Prev/Next, cover dan frame studi kasus pada desktop/mobile. |
| CV dan kontak recruiter | Uji Download CV dari Hero dan link di About sampai PDF dapat diunduh/dibuka. Klik Get in Touch dan menu Contact dari Home, About, Services, serta studi kasus; cek URL, section yang terlihat, fokus keyboard, `mailto:` dan tujuan LinkedIn. Cek juga link footer, About Skills/Credentials/Experience dan bookmark lama dari §13.3. |
| Regresi CTA lintas route | Dari CTA yang dirender pada studi kasus, tekan “Discuss a similar project” saat halaman sedang tergulir. Konfirmasi `/services#contact` dan posisi `#contact`/form yang terbaca setelah layout dan transisi stabil. Sertakan screenshot pendaratan atau hasil pengukuran posisi relatif terhadap nav. Coba akses langsung, reload, Back/Forward, dan klik dari desktop/mobile, dengan reduced motion normal dan aktif. Uji juga `/services#contact` dari CTA kartu Services dan `/#contact` dari Home serta dari studi kasus lewat nav. |
| Form | Pastikan satu form dan dua CTA layanan memilih opsi masing-masing (Product Design (Web App / SaaS) dan Brand Identity). Uji pilihan awal, switch freelance ↔ Full-time / Contract role, kemunculan/reset Budget, input invalid dan fokus error, serta draft valid dengan data dummy termasuk payload sesuai pilihan. Intersep `window.open` atau periksa draft prefill tanpa mengirim pesan WhatsApp nyata. |
| Services off | Jalankan preview dari build off pada port terpisah. Cek nav/footer/sitemap, akses langsung `/services` dan `/services#contact`, bookmark `/#services`, serta fallback CTA case study ke `/#contact`. Pastikan form tersembunyi, jalur recruiter terlihat, dan seluruh studi kasus/CV dapat dibuka. |
| Aksesibilitas dan regresi visual | Coba Tab/Enter/Escape, skip link, nav aktif dan label mobile, fokus, reduced motion, kontras, dan halaman tanpa overflow horizontal. Cek chatbot hanya satu, bisa dibuka/ditutup dan riwayat dapat digulir di Home/About/Services/studi kasus tanpa menutupi kontrol penting. Periksa target Lighthouse yang berlaku dari Req 20 dan catat pengukuran atau alasan `NOT RUN`. |

Catat perintah dan hasil `PASS`, `FAIL`, atau `NOT RUN` per cek, disertai konfigurasi flag, browser/viewport, path screenshot, dan masalah yang tersisa. Bukti lintas route membutuhkan URL **dan** posisi scroll/fokus aktual. Commit kode hanya berisi perubahan build yang terkait dengan group ini.

### Checklist aktif Group 18 — relokasi section

- Catat pembatalan scope pada tiga dokumen Kiro dalam commit terpisah sebelum implementasi.
- Pindahkan About/bio, Skills/Tool Stack dan Education/Certifications ke About; pindahkan Services dan Contact ke Services. Gunakan komponen dan struktur baseline. Pertahankan sisa Home, seluruh case study, nav/footer, form, flag, motion dan chatbot.
- Audit diff terhadap `c91f27f`, petakan perubahan, dan bandingkan seluruh section yang pindah serta contoh section yang tetap di `1440x900` dan `375x812`. Simpan tangkapan layar dan pengukuran struktur.
- Jalankan lint, typecheck, test dan build default serta flag off secara terisolasi. Verifikasi route, fragmen, menu, CTA dan form dengan intersepsi draft WhatsApp.
- Setelah lulus, verifikasi kepemilikan preview `3002` sebelum menggantinya. Gunakan terminal keep-open. Cek HTTP dan konten Home, About, Services serta case study. Catat bukti, SHA, perubahan fungsional dan URL. Pekerjaan berakhir di preview lokal.

## Template prompt (tempel ke agent, ganti `<G>`)

```
Baca requirements.md, design.md, tasks.md di .kiro/specs/portfolio-ui-refresh/.
Kerjakan HANYA Group <G> di tasks.md. Referensi visual = design system Maria (design.md bagian 5-6).
Stack: Next.js + Tailwind yang sudah ada. Komponen kompleks pakai CSS Modules (design.md 4.2).
Jangan ubah copy milik Adam. Jangan sentuh file di luar scope group ini.
Nilai [VERIFY]/[OPEN]/[REF-INFER] pakai default di spec dan tandai // TODO(verify).
Output: kode + daftar file yang diubah + hasil cek task di group ini.
```


## Group 19 — Irama section dan navigasi

- [ ] 19.1 Commit spesifikasi Req 31 sebelum kode. Ukur gap aktual pada baseline 66900cc.
- [ ] 19.2 Promosikan heading freelance dan rapatkan batas ke Contact. Keluarkan entri Approach dari navbar dan verifikasi fragmen lama serta state mobile.
- [ ] 19.3 Terapkan token responsif antar-section di empat jenis halaman. Audit aturan lokal dan total padding/margin, lalu dokumentasikan ukuran sebelum/sesudah pada 1440×900 dan 375×812.
- [ ] 19.4 Jalankan lint, typecheck, test, dan build default serta Services off secara terisolasi. Verifikasi route, anchor, keyboard, navbar, CTA Services, preselect dan form dengan intersepsi tanpa pengiriman. Simpan screenshot aktual dan buat commit kode terpisah.
- [ ] 19.5 Implementasikan keputusan item 42, opsi 1. Pakai ulang blok ajakan kontak untuk Home dan About tanpa form. Cek CTA di kedua konfigurasi. Setelah seluruh QA lulus, jalankan preview production default di terminal Orca keep-open pada 127.0.0.1:3002 jika kosong atau preview lama terverifikasi milik pekerjaan ini. Jika port dipakai layanan lain pilih port kosong. Verifikasi Build ID dan konten aktual keempat jenis halaman.

## Group 20 — Koreksi margin horizontal (Req 3.7)

- [x] 20.1 Catat baseline `5d4d9fa` dan koreksi cascade sebelum implementasi. Pakai aturan dan token `.container` bersama untuk border box terpusat selebar viewport hingga `1280px`. Pertahankan Hero (Req 9.1), dimensi dan rasio media, grid, kolom internal, nav, konten, serta spacing vertikal dan CTA Group 19.
- [x] 20.2 Uji Chrome pada build produksi untuk Home, About, Services, dan minimal satu Work detail di `375/480/481/640/768/978/979/1024/1280/1440px`. Cek computed `max-width: 1280px`, `box-sizing: border-box`, lebar dan kedua tepi box serta padding kiri dan kanan (`20px` hingga `480px`, `32px` pada `481–978px`, `52px` di atas `978px`). Cek cover sejajar dengan sisi dalam container dan transisi kartu ke cover (Req 23.2, 23.8). Simpan screenshot sebelum/sesudah pada `978/979px` dan cek desktop/mobile.
- [x] 20.3 Cek nav dan pendaratan anchor serta form dengan intersepsi draft. Jalankan lint, typecheck, test, build default dan smoke build `NEXT_PUBLIC_SERVICES=false` terisolasi. Verifikasi HTTP dan CSS yang disajikan pada preview produksi default terbaru di `127.0.0.1:3002` dalam terminal Orca keep-open. Ganti preview Group 19 setelah memverifikasi pemilik port. Catat commit, hasil cek dan lokasi screenshot.

## Group 21 — Card ajakan kontak dan wordmark akhir footer (Req 32)

- [x] 21.1 Verifikasi baseline `8725ca4` dan commit spesifikasi sebelum kode. Catat perubahan ketentuan footer Req 16 dan presentasi CTA Req 31.
- [x] 21.2 Terapkan card Home dan About menggunakan komponen CTA existing. Pindahkan wordmark ke akhir footer dengan crop dan fade lokal, wrap responsif dan nama aksesibel lengkap.
- [x] 21.3 Jalankan lint, typecheck, test dan build terisolasi. Cek Chrome 1440×900 dan 375×812 pada Home, About, Services dan Anvieo. Cek margin Req 3.7 pada 978/979px, wrap dan overflow pada viewport lebih sempit, reduced motion, kontras, fokus keyboard, tujuan CTA, akses CV, tautan footer, Back to Top dan lapisan navbar. Simpan screenshot sebelum dan sesudah.
- [x] 21.4 Setelah QA lulus, ganti preview Group 20 di port 3002 setelah terminal, proses dan Build ID cocok. Pakai port lain bila port ditempati pihak lain. Jalankan build baru dalam terminal Orca keep-open dan verifikasi Build ID serta konten aktual pada empat route.

## Group 22 — Wordmark footer satu baris (Req 33)

- [x] 22.1 Periksa worktree dan commit perubahan spesifikasi sebelum kode pada baseline Group 21 `b9dc5e4`.
- [x] 22.2 Terapkan wordmark visual satu baris, dengan skala proporsional terhadap area isi container dan nama aksesibel lengkap.
- [x] 22.3 Ukur tepi tinta setelah font siap di Chrome pada 320, 375, 768, 978, 979 dan 1440px serta saat resize. Cek crop, fade, overflow, reduced motion, navigasi keyboard dan Back to Top. Simpan screenshot footer desktop dan mobile.
- [x] 22.4 Jalankan lint, typecheck, test, build terisolasi dan tes HTTP untuk Home, About, Services dan Anvieo. Jalankan preview default dalam terminal Orca keep-open. Ganti preview Group 21 pada 3002 hanya setelah kepemilikan terbukti, atau gunakan port kosong lain.

## Group 23 — Footer identitas dan kontak (Req 34)

- [x] 23.1 Verifikasi baseline 02bd6cb dan tetapkan revisi Kiro sebelum kode. Group 8, 21 dan 22 tetap sebagai riwayat. Urutan lama, crop dan fade digantikan oleh wordmark utuh di awal.
- [x] 23.2 Terapkan footer lokal sesuai Req 34 dengan batas tinta Group 22, tanpa mengubah CTA, navbar atau layout global.
- [x] 23.3 Uji lint, tipe, test, build terisolasi, flag Services, tautan, keyboard, reduced motion dan Chrome 320/375/978/979/1440 pada Home, About, Services dan Anvieo. Simpan screenshot dan verifikasi preview lokal beserta Build ID.

## Group 24 — Req 35

- [x] 24.1 Catat revisi Req 30, 33 dan 34 sebelum kode.
- [x] 24.2 Terapkan wordmark, kolom profil dan tiga kartu Home.
- [x] 24.3 Jalankan lint, tipe, test, build terisolasi dan Chrome 320/375/768/978/979/1440/1901. Ukur tinta, scrollbar, margin, fokus, Back to Top, kartu dan rute tersembunyi. Simpan bukti dan cek Build ID preview.
- [x] 24.4 Koreksi Req 35.2. Pindahkan kelompok Email dan LinkedIn ke bawah lokasi dan verifikasi tampilan, DOM, fokus serta href di Chrome desktop dan mobile.

## Pembaruan FAZCH (20 Desember 2026, mengesampingkan aturan katalog sebelumnya)

- [x] Ganti slot kedua dengan FAZCH dan simpan arsip langsung. Verifikasi enam route, sitemap, tiga kartu, lima gambar, tautan produk, TOC, CTA, Back, Prev/Next dan reduced motion di Chrome 1440/375/320 serta lint, tsc, test dan build terisolasi.

## Group 25 — Run 1 · Fase 1 dan 4

- [x] 25.1 Hero dan navigasi sesuai Req 36.
- [x] 25.2 Metadata per rute dan resolver.
- [x] 25.3 Uji lokal, empat viewport, keyboard, motion, zoom, PDF, HTML dan DOM. Tahan untuk review manusia.

## Group 26 — Run 2A · Selected Work (Req 37, approved, verified locally)

- [x] 26.1 P0 Terapkan Pre-launch dan kontribusi mandiri Adam dari desain, pengembangan hingga shipping sesuai 28.1. Uji pilihan fit dengan aset yang diizinkan. Batasi seleksi di src/components/sections/Work.tsx tanpa mengubah data global.
- [x] 26.2 P0 Susun WorkCard.tsx dan Work.module.css, pertahankan WorkCursor, TransitionLink serta palet. Periksa media, satu CTA dan urutan fokus.
- [x] 26.3 P0 Perbarui hanya ekspektasi Home tiga → dua di src/test/portfolioUiRefresh.test.ts dan copyV2.test.ts bila relevan. Verifikasi dua slug, pengukuran dua kartu, Anvieo langsung, lima proyek aktif, arsip dan Next/Prev.

## Group 27 — Run 2B · Career Journey (Req 38, approved, verified locally)

- [x] 27.1 P0 Cocokkan tujuh record src/data/experience.ts. Terapkan Layout B di src/components/sections/Experience.tsx dan Sections.module.css tanpa perubahan data.
- [x] 27.2 P0 Tambahkan regresi 3+4, semua detail tertutup awal, empat field terbaca, lokasi dan fakta lengkap, dua periode freelance tetap berbeda. Uji keyboard, sentuh, buka semua, resize dan anchor setelah ekspansi.

## Group 28 — Run 2C · FAZCH (Req 39, approved, verified locally)

- [x] 28.1 P0 Persetujuan akhir Adam menetapkan peran Product Designer & AI-Assisted Developer. Terapkan Pre-launch dan atribusi tunggal kepada Adam untuk desain, pengembangan dan shipping. Pisahkan riwayat rilis 18 Desember 2026 dan label “Live Product” dari status komersial yang tidak disimpulkan. Gunakan screenshot publik FAZCH yang sudah diizinkan Adam sesuai inventaris 2C. Checkout belum diuji. Bukti dari Adam menyusul dan tidak menghambat implementasi. Jangan mengganti bukti yang hilang dengan mockup.
- [x] 28.2 P0 Setelah persetujuan implementasi, susun dua lapisan di src/data/fazch.ts serta src/components/case-study/CaseStudyHero.tsx, CaseStudyLayout.tsx dan modul CSS terkait khusus FAZCH.
- [x] 28.3 P0 Uji H1 tunggal, konsistensi badge, 01–11, TableOfContents, Back dan deep link, alt, caption, kecocokan sumber dan regresi template proyek lain.

### Gerbang QA setiap grup setelah persetujuan

- [x] Untuk masing-masing grup jalankan tsc --noEmit, lint, npm test dan build terisolasi. Bandingkan screenshot empat viewport Req 37–39, zoom 200%, keyboard, sentuh, normal dan reduced motion, kontras, overflow serta fokus. Periksa Hero dan CTA Req 36, menu/Escape, Resume dan Contact sembilan rute, hash CV, canonical, OG/Twitter, delapan URL sitemap dan noindex arsip. Catat hasil aktual sebelum mencentang. Skills, Certifications dan rekonsiliasi CV ditunda ke Run 3.

Verifikasi lokal 30 Desember 2026 (27 → 26 → 28). Empat viewport × dua mode gerak, zoom 200%, 571 tes kedua suite UI dan copy, lint 0 error dan 13 peringatan, build berhasil. Bukti Run2-QA.zip, verified/ dan report.md. Checkout, perangkat fisik dan review manusia belum diuji. Tanpa deploy.

- [x] Validasi akhir label FAZCH sesuai persetujuan Adam. Typecheck, lint (13 peringatan), tes, build, empat viewport dalam dua mode gerak, tujuh gambar, zoom 200% dan sembilan rute lulus lokal. Preview Git otomatis disetujui hanya untuk portfolio-refresh. Produksi tetap main. Review ponsel Adam dan checkout masih tertunda.


## Run 3 — Rencana implementasi

Audit pada portfolio-refresh 4f30bd6. Semua usulan menunggu persetujuan eksplisit Adam. Riwayat dan batas Run 1–2 tetap berlaku.

### Group 29 — Klaim dan bukti (Req 40)

- [x] 29.1 Rekonsiliasi klaim, minta bukti agregat berizin dan uji pencarian angka lama di seluruh rute serta sumber sekunder.

### Group 30 — Experience dan CV (Req 41)

- [x] 30.1 Konfirmasi tujuh baris terhadap CV, ringkas uraian, uji expand, collapse, fokus dan pembungkusan teks.

### Group 31 — Skills dan kredensial (Req 42)

- [x] 31.1 Kurasi About dan ticker, cocokkan sertifikat dengan penerbit, periksa tautan dan nama aksesibel.

### Group 32 — Narasi enam studi kasus (Req 43)

- [x] 32.1 Revisi enam narasi beserta teaser, periksa bukti dan izin, pertahankan semua deep link serta batas klaim pembayaran.

### Group 33 — Positioning dan kesiapan sosial (Req 44)

- [x] 33.1 Selaraskan Hero, About dan Services. Ulangi simulasi pada empat viewport, verifikasi canonical, OG, Twitter, sitemap, noindex dan regresi tanpa mengubah aset.

- [x] 33.2 Jalankan typecheck, lint, tes tanpa pelemahan, build, QA 1440×900, 768×1024, 390×844, 320×568, zoom 200%, keyboard, sentuh, reduced motion dan perbandingan screenshot. Verifikasi hash CV dan catat temuan terbuka. Hanya Git Preview diizinkan.

## Keputusan akhir Adam — Run 3

Grup 29–33 disetujui untuk implementasi dan Git Preview hanya di portfolio-refresh. Keputusan ini menggantikan status pending dan ketentuan copy lama yang bertentangan. Hapus metrik rekaan AI dan klaim tanpa bukti di seluruh permukaan termasuk arsip, metadata dan navigasi. Jabatan serta tanggal situs menjadi acuan. Jangan ubah PDF. Pertahankan desain, kepemilikan tunggal FAZCH, Product Designer & AI-Assisted Developer, Pre-launch dan batas checkout. Gambar sosial baru ditunda hingga persiapan rilis. Tanpa merge atau perubahan produksi.

### Hasil implementasi lokal Run 3

- 29–30. Adam mengonfirmasi angka dampak rekaan harus dihapus. Sembilan rute termasuk arsip, metadata, HTML dan navigasi diperiksa terhadap daftar klaim. Judul, tanggal dan perusahaan tujuh posisi sesuai 4f30bd6. Koreksi CV hanya usulan terpisah.
- 31. Rakamin, UX, Kiro, front-end, Digdaya Practitioner dan pendidikan dasar tampil. Empat entri sekunder disimpan di data. Enam halaman Dicoding memuat nama dan kursus terkait. Rakamin dan Digdaya tetap catatan pemilik, tanpa lencana terverifikasi. Bukti penghargaan tim tidak dipakai.
- 32–33. Enam narasi diperbarui. Simulasi 30 detik pada empat ukuran menunjukkan peran dan FAZCH di Hero, lalu status dan keputusan lewat CTA. Bukan uji recruiter. Header About tetap H2 seperti baseline. OG 731×731 dipertahankan. Untuk rilis, siapkan 1200×630 dengan nama, peran dan visual berizin di area aman serta periksa kontras dan crop.
- Typecheck, lint (13 peringatan), tes termasuk 47 UI dan 529 copy, build, 36 kombinasi rute dan ukuran tanpa overflow horizontal, dua mode gerak, zoom 200%, Resume dan Contact sembilan rute lulus. Bukti lokal di Perbandingan.zip dan QA.zip. Validasi perangkat fisik, checkout, izin publikasi aset baru dan persetujuan produksi tidak termasuk.

## Final Run — Implementasi preview dan tindak lanjut

Audit saja pada portfolio-refresh 53a7fcd. Ketentuan Run 1–3 tetap berlaku. Tidak ada izin implementasi, perubahan PDF atau aset, merge, publikasi atau deploy. Seluruh langkah berikut berupa usulan.

### Group 34 · Req 45 — Sinkronisasi CV dan ATS

- [x] 34.1 CV Inggris satu kolom, DOCX dan PDF, tujuh peran, render Word, dua parser dan unduhan lokal cocok.

### Group 35 · Req 46 — Preview sosial

- [x] 35.1 Potret berizin dan kartu 1200×630, MIME lokal, OG dan Twitter sembilan rute teruji.
- [ ] 35.2 Periksa cache crawler saat aset tersedia di domain publik.

### Group 36 · Req 47 — Uji pemahaman recruiter

- [ ] 36.1 Menunggu persetujuan Adam. Uji ponsel dan desktop dengan peserta yang setuju. Simpan temuan anonim dan minta keputusan Adam atas hambatan.

### Group 37 · Req 48 — QA kandidat rilis

- [x] 37.1 Typecheck, lint (13 peringatan), tes, build, 36 kombinasi rute, zoom 200%, dua flag, fokus dan motion lulus lokal. Transfer cover 7.905.081 → 522.352 byte. H1 About identik secara visual.
- [ ] 37.2 Pembaca layar dan smoke isi preview terautentikasi.

### Group 38 · Req 49 — Keputusan rilis dan pemulihan

- [ ] 38.1 Menunggu persetujuan Adam. Minta persetujuan eksplisit, jalankan checklist rilis sesuai prosedur pemilik lalu verifikasi produksi. Jika regresi, ikuti prosedur pemulihan yang diotorisasi dan uji ulang.

## Persetujuan Final Run Adam

Implementasi Req 45–49 disetujui hanya untuk Git Preview portfolio-refresh. CV Inggris satu kolom, PDF dan DOCX, dua cover Home, H1 About dan kartu sosial 1200×630. Contact menjadi bagian pertama /services dengan #contact tetap, tautan Explore freelance services ↓ menuju #services di bawahnya hanya bila layanan aktif. Pertahankan form, tautan penawaran, fokus dan reduced motion. Uji kedua flag. Uji manusia dan pelaksanaan rilis produksi tetap di luar izin.

## Dua revisi setelah e6e3647 — disetujui Adam

Hanya Req 45 dan 48 diperbarui. CV dua halaman mengikuti referensi asli sebelum Final Run, satu alur ATS, tujuh peran dan periode dari situs, tanpa metrik tak terbukti. Home FAZCH memakai artwork bersih dari Git, WebP 2400×1800 maksimal sasaran 400 KB tanpa bingkai atau penempatan khusus. Pertahankan studi kasus dan Credit Risk. Uji empat ukuran, dua ekstraktor, unduhan dan transfer. Hanya preview portfolio-refresh diizinkan.

### Bukti dua revisi • baseline e6e3647

- [x] Req 45 • Word dan PDF dua halaman. pypdf dan PDFium cocok dengan teks Word setelah normalisasi spasi. Tujuh pekerjaan cocok, dua URL HTTP 200 dan unduhan Hero identik di empat ukuran.
- [x] Req 48 • Home memakai katalog dari 5b75059, 2400×1800 WebP 195.264 byte. Transfer lokal 366.446 → 195.564 byte. Kotak gambar, tinggi kartu, Credit Risk dan studi kasus tetap. Versi awal f5f45ea sudah berisi perangkat, sehingga pemulihan memakai katalog asli tanpa bingkai.
- [x] Typecheck, lint (13 peringatan), tes, build, keyboard, sentuh, reduced motion, navigasi, Contact, metadata dan perbandingan 1440×900, 768×1024, 390×844, 320×568. Bukti di final-refinements-b513c4806c194bc5baaa04df9b1f0cfe.
- [ ] Tinjauan manusia pada perangkat nyata, validasi perekrut dan ATS eksternal. Bukti checkout tetap ditunda. Rilis produksi perlu persetujuan terpisah.

## Req 50–52 • Final UI disetujui

Gunakan hero Credit Risk bersama untuk enam detail termasuk arsip, Quick Overview dan bukti ponsel FAZCH terpisah. Pertahankan Home, metadata dan navigasi. Ikon lokal dekoratif mengikuti semua nama Tools. Tombol chat memakai gelembung biru transparan, gerak singkat dan reduced motion tanpa mengubah fokus atau posisi. Uji empat viewport, keyboard, sentuh, performa dan build sebelum Git Preview saja.

- [x] Req 50 • Enam detail memakai geometri Credit Risk di empat ukuran. Quick Overview, fokus #overview dan bukti produk terverifikasi. Home dan berkas kartu tidak diubah.
- [x] Req 51 • 18 ikon lokal untuk 17 label terdekode, termasuk dua ikon bahasa dan dua fallback PNG.
- [x] Req 52 • Chat, fokus, Escape, sentuh, menu, CTA unduhan, gerak normal dan reduced motion. Typecheck, lint (13 peringatan), tes dan build lulus. Bukti final-ui-473c6bffba5849e6bf00c12d6dfe82a3.
- [ ] Tinjauan manusia di perangkat fisik dan persetujuan produksi terpisah.

## Req 53 • Asisten portofolio, persetujuan Adam

Menggantikan warna Req 52. Pertahankan siluet, pakai token putih dan aksen situs, orb, salam dua baris, empat saran dan percakapan dengan input tetap. Panel desktop mengambang, ponsel mengikuti viewport visual dan safe area. Pertahankan mesin jawaban, tautan dan reset. Uji fokus, sentuh, keyboard, reduced motion serta tiga keadaan di empat ukuran. Hanya Git Preview.

- [x] Req 53 • Tiga keadaan di empat ukuran, keyboard, sentuh emulasi, navigasi sembilan rute, fokus, reduced motion, scroll, resize, axe dialog, typecheck, lint, tes dan build. Bukti chat-ui-133c175cf13841458a04f25a73b7faed.
- [ ] Uji keyboard virtual dan safe area pada perangkat fisik serta tinjauan visual Adam. Produksi di luar izin.

- [x] Req 53 lanjutan. Uji empat alur dan saran lanjutan, dua studi kasus, fokus, sentuh, keyboard, reduced motion dan overflow di 1440x900, 768x1024, 390x844 dan 320x568. Simpan gambar sebelum/sesudah dan rekaman tanpa suara. Jalankan typecheck, lint, tes dan build sebelum Git Preview.
