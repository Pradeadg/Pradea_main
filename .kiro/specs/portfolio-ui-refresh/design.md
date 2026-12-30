# Design Document — Portfolio UI Refresh (v2: Maria full reference)

> **Desain aktif Group 18 ada di bagian “Relokasi section”.** Desain screening di §13.1–13.4 disimpan sebagai riwayat.

> Simpan di: `.kiro/specs/portfolio-ui-refresh/design.md` (ganti v1)
> Tag sumber sama dengan `requirements.md`: `[REF-CSS]` `[REF-HTML]` `[REF-INFER]` `[OWN]` `[DECISION]` `[DEFAULT]` `[OPEN]` `[VERIFY]`.

## 1. Overview

Portfolio Adam (Next.js + Tailwind, dark, single page) dipasang **design system Maria** secara penuh. Strategi: (1) tulis ulang fondasi token dan base style, (2) bangun primitive reusable, (3) pasang section satu per satu, (4) migrasikan section lama ke sistem yang sama. Token lama dijadikan alias supaya halaman tidak rusak di tengah jalan.

## 2. Fakta yang diketahui

### 2.1 Website Adam — Baseline Pra-Refresh vs. State Terkini `[OWN]` `[DECISION]`
- **Baseline pra-refresh (historis):** Next.js + Tailwind; `<html class="dark scroll-smooth …">`; section id `hero, about, work, skills, experience, education, philosophy, contact`, `footer`; token lama `surface-canvas`, `surface-card`, `surface-hover`, `border-subtle`, `text-text-primary`, `accent-gold`; Work 4 card + filter tab + carousel; Skills dengan bar persentase; Contact form ke WhatsApp.
- **State terkini (Copy v2 + Maria Refresh):** `scroll-smooth` dilepas demi `LenisProvider`, `#services` ditambahkan kondisional (`FEATURES.services`), filter tab & carousel Work dihapus, Skills tanpa persentase + Primary Tool Stack, Experience 7 posisi LinkedIn (`2018 — Present`), Credentials 10 sertifikat PDF terverifikasi, `ArchSection` 5 langkah (`01–05`), `Adam Teja AI Assistant`, serta **5 verified Work items** (`anvieo`, `ngelola-document-platform`, `shin-touchless-ecosystem`, `credit-risk-management` — `Concept Case Study · Self-Initiated` menggantikan `Fintech Nexus` — dan `creator-asset-marketplace`) yang route `/work/[slug]`-nya direbuild mengikuti sistem Case Study Maria.

### 2.2 CSS Maria yang tersedia `[REF-CSS]`
Token global, base, Nav, SmartBtn, ScrollReveal, Footer, AnimatedText, Home (`page` hero/proof/work/services), WorkCursor, Case Study (`page-module__V1Eyiq__*`, `TableOfContents-module`, `prose-module`, `ResearchQuote-module`, `RevealSection-module`, `QuickServiceCta-module`), serta About, Contact, Services, ArchSection, AboutBioScroll, dan LoadingScreen.

### 2.3 Belum ada di CSS export Maria `[VERIFY]`
`HeroTitle`, `ParticleText`, `HeroCanvas`, `PrinciplesStack` (CSS), dan **semua JavaScript** Maria. Perilaku JS di bawah ditandai `[REF-INFER]`.

### 2.4 Stack terkonfirmasi `[OWN]`
Next.js 15 App Router, Tailwind CSS v3.4 (`src/app/globals.css` + `src/styles/tokens.css` + `src/styles/base.css`), TypeScript, `framer-motion`, `lenis`, `lucide-react`.

## 3. Mapping Maria → Adam

| Pola Maria | Dipasang di Adam | Catatan |
|---|---|---|
| Floating pill nav + bottom pill mobile | Header (`Nav`) | Page label = section aktif |
| Hero (`eyebrow` dua warna, `WordReveal`, `ParticleText`) | `#hero` | H1 `"From user research to shipped products."`, `ParticleText` `"shipped"`, single DOM accessible text |
| Proof bar marquee | Strip skill di `#hero` | 12 item Copy v2 (`Marquee`) |
| Work list vertikal + suffix + `WorkCursor` | `#work` | 5 item (`anvieo`, `ngelola-document-platform`, `shin-touchless-ecosystem`, `credit-risk-management` [Concept Case Study], `creator-asset-marketplace`); filter & carousel dihapus |
| Case Study (`V1Eyiq` + `TableOfContents` + `prose` + `ResearchQuote` + `RevealSection` + `QuickServiceCta`) | `/work/[slug]` | **Menggantikan `WorkDetail.tsx` & `WorkDetail.module.css` lama**; `.coverImg` `3:2` di atas `.heroGrid`; `/work/anvieo` & `/work/credit-risk-management` memuat `01–11` (Credit Risk menampilkan aset UI & diagram `3:2` full-width) |
| `PrinciplesStack` + `ArchSection` | `#philosophy` | Design Approach (4 pilar Copy v2) + Current Workflow (`ArchSection` 5 langkah `01–05`) |
| Services 2 card pastel | `#services` baru | Removable (`FEATURES.services`) |
| Footer nama besar | Footer | `"Adam Teja Diwangsa."`, Bogor, Indonesia |
| About `introSplit` + `AboutBioScroll` | `#about` | `public/about.png` (frame `4/5`), 4 stats LinkedIn, 3 paragraf Copy v2 |
| Skill pills + Primary Tool Stack | `#skills` | 4 grup pill tanpa persentase + kategori tools + badge `"Daily"` |
| Card `surface-2` | `#experience`, `#education` | 7 entri LinkedIn (`2018 — Present`) & 10 sertifikat PDF terverifikasi |
| Contact 2 kolom | `#contact` | `Full-time / Contract role` pertama; field `Budget (optional)` kondisional |
| `Adam Teja AI Assistant` | `RetroAIBot` / `AIChatModal` | Grounded pada fakta Copy v2 |
| Awwwards ribbon, Cookie, FAQ, Lightbox, Cal embed | — | Dilewati |

## 4. Arsitektur

### 4.1 Struktur folder `[OWN]` `[DECISION]`
```
src/
  styles/
    tokens.css            # :root token Maria (bagian 5)
    base.css              # reset, selection, focus, skip-link, sr-only, container, eyebrow, btn, tag
  app/
    layout.tsx            # font, SEO metadata, JSON-LD Person, LenisProvider, LoadingScreen, scroll-layer
    sitemap.ts            # dynamic XML sitemap (NEXT_PUBLIC_SITE_URL)
    robots.ts             # robots.txt (NEXT_PUBLIC_SITE_URL)
    page.tsx
    work/[slug]/page.tsx  # route case study statis (generateStaticParams -> CaseStudyLayout)
  components/
    motion/  ScrollReveal.tsx  WordReveal.tsx  LetterReveal.tsx  LenisProvider.tsx
             useReducedMotion.ts  useScrollSpy.ts  useScrolled.ts  usePointerGlow.ts
    ui/      SmartBtn.tsx  Marquee.tsx  TiltCard.tsx  LoadingScreen.tsx
    nav/     Nav.tsx  Nav.module.css
    case-study/                                  # Maria Case Study system (replaces retired WorkDetail.tsx)
      CaseStudyLayout.tsx  CaseStudyLayout.module.css
      CaseStudyHero.tsx    CaseStudyHero.module.css
      TableOfContents.tsx  TableOfContents.module.css
      ResearchQuote.tsx    ResearchQuote.module.css
      RevealSection.tsx    RevealSection.module.css
      QuickServiceCta.tsx  QuickServiceCta.module.css
      NextProject.tsx      NextProject.module.css
      Prose.module.css
      AnvieoProductMockups.tsx  AnvieoProductMockups.module.css
    sections/
      Hero.tsx  Hero.module.css  ParticleText.tsx
      Work.tsx  WorkCard.tsx  WorkCursor.tsx  Work.module.css
      Philosophy.tsx  PrinciplesStack.tsx  ArchSection.tsx  ArchSection.module.css
      Services.tsx  ServiceCard.tsx  Services.module.css           # removable
      About.tsx  AboutBioScroll.tsx  AboutBioScroll.module.css
      Skills.tsx  Experience.tsx  Education.tsx  Contact.tsx
      Footer.tsx  Footer.module.css
    RetroAIBot.tsx  ai-bot/AIChatModal.tsx  ai-bot/knowledgeBase.ts
  data/    site.ts  profile.ts  work.ts  principles.ts  services.ts  skills.ts  experience.ts  contact.ts
public/
  about.png
  projects/anvieo/
    anvieo-mark-light.png  anvieo-mark-dark.png  anvieo-msme-couple.png
  projects/credit-risk/
    credit-risk-overview.png  credit-risk-queue-decision-log.jpg
    credit-risk-decision-tree.jpg  credit-risk-information-architecture.jpg
```
> **Catatan migrasi:** `src/components/sections/WorkDetail.tsx` dan `src/components/sections/WorkDetail.module.css` **dipensiunkan/dihapus** pada Phase 2 dan digantikan seluruhnya oleh `src/components/case-study/*`.

### 4.2 Strategi styling `[DEFAULT]`
Maria memakai **CSS Modules + token CSS variable**. Banyak aturan bergantung pada `:has()`, pseudo-element, `@property`, dan media query pointer, yang canggung di utility class. Maka:
- Token: CSS variable di `tokens.css`, dipetakan ke theme Tailwind supaya section lama tetap bisa pakai utility.
- Komponen kompleks (Nav, SmartBtn, WorkCard, CaseStudy/*, ServiceCard, Marquee, Footer, Hero): **CSS Modules**, struktur selector mengikuti Maria.
- Section sederhana hasil migrasi: boleh Tailwind memakai token.

### 4.3 Server vs client
Client: `Nav`, `ScrollReveal`, `SmartBtn`, `LenisProvider`, `LoadingScreen`, `WorkCard`, `WorkCursor`, `ParticleText`, `PrinciplesStack`, `AboutBioScroll`, `TiltCard`, `ServiceCard`, `Contact`, `RetroAIBot`, `AIChatModal`, `TableOfContents`, `RevealSection`, `QuickServiceCta`, `AnvieoProductMockups`. Sisanya server component (`Hero`, `About`, `Work`, `Skills`, `Experience`, `Education`, `Philosophy`, `ArchSection`, `Services`, `Footer`, `CaseStudyHero`, `ResearchQuote`, `NextProject`, `CaseStudyLayout`).

### 4.4 Susunan halaman
- **Home (`/`):** `Nav → .scroll-layer > main#main-content > Hero (status chip, eyebrow, H1 + ParticleText "shipped", body, 3 CTAs, location) → Marquee (12 Copy v2 items) → About (introSplit + 4 stats + AboutBioScroll) → Work (5 verified cards incl. Anvieo & Credit Risk Management) → Skills (4 groups + Primary Tool Stack) → Experience (7 LinkedIn entries) → Education/Credentials (10 verified PDFs) → Philosophy (Design Approach 4 pillars + Current Workflow ArchSection 5 steps 01–05) → Services (conditional) → Contact (conditional Budget) → Footer + Adam Teja AI Assistant`.
- **Case Study (`/work/[slug]`):** `Nav → .scroll-layer > main#main-content > CaseStudyLayout (CaseStudyHero [.backRow → coverImg 3/2 full-width → heroGrid] → divider → articleLayout [sticky TableOfContents + prose/ResearchQuote/outcomesStack/3:2 full-width frames] → RevealSection + QuickServiceCta → divider → NextProject) → Footer + Adam Teja AI Assistant`.

## 5. Token (`styles/tokens.css`)  `[REF-CSS]`

```css
@property --nav-w { syntax: "<length>"; inherits: false; initial-value: 860px }
@property --bx { syntax: "<percentage>"; inherits: true; initial-value: 50% }
@property --by { syntax: "<percentage>"; inherits: true; initial-value: 50% }
@property --border-angle { syntax: "<angle>"; inherits: false; initial-value: 0deg }

:root {
  /* neutral "wine" */
  --color-wine-1:#141414; --color-wine-2:#1c1c1c; --color-wine-3:#242424; --color-wine-4:#2d2d2d;
  --color-wine-5:#393939; --color-wine-6:#484848; --color-wine-7:#5a5a5a; --color-wine-8:#707070;
  --color-wine-9:#8a8a8a; --color-wine-10:#a6a6a6; --color-wine-11:#c2c2c2; --color-wine-12:#dedede;
  /* surface-N & text-default-N = alias wine-N (N = 1..12) */
  --color-surface: var(--color-wine-1);
  --color-surface-1: var(--color-wine-1);  /* ... sampai --color-surface-12: var(--color-wine-12) */
  --color-text-default-1: var(--color-wine-1); /* ... sampai --color-text-default-12: var(--color-wine-12) */
  /* accent-N = wine terbalik: accent-1 = wine-12 ... accent-12 = wine-1 */

  /* aksen */
  --color-yellow-1:#181501; --color-yellow-2:#322a01; --color-yellow-3:#524500; --color-yellow-4:#7a6800;
  --color-yellow-5:#a88f00; --color-yellow-6:#dbba00; --color-yellow-7:#ffdd1a; --color-yellow-8:#ffe657;
  --color-yellow-9:#ffef93; --color-yellow-10:#fff3ad; --color-yellow-11:#fff7c7; --color-yellow-12:#fefae1;

  --color-blue-1:#00101a; --color-blue-2:#001f33; --color-blue-3:#003252; --color-blue-4:#004b7a;
  --color-blue-5:#0068a8; --color-blue-6:#0087db; --color-blue-7:#1aa7ff; --color-blue-8:#57bfff;
  --color-blue-9:#aee0ff; --color-blue-10:#c2e8ff; --color-blue-11:#d6efff; --color-blue-12:#ebf7ff;

  --color-green-1:#05100a; --color-green-2:#082110; --color-green-3:#0c361a; --color-green-4:#105125;
  --color-green-5:#137132; --color-green-6:#159d43; --color-green-7:#16ca52; --color-green-8:#4af382;
  --color-green-9:#9bfcb7; --color-green-10:#bcfbd1; --color-green-11:#d6fae2; --color-green-12:#effbf3;

  --color-violet-1:#0b0812; --color-violet-2:#110b1e; --color-violet-3:#190f2e; --color-violet-4:#221443;
  --color-violet-5:#2b1561; --color-violet-6:#37148a; --color-violet-7:#4710c6; --color-violet-8:#9060fb;
  --color-violet-9:#c2a8ff; --color-violet-10:#d4c2ff; --color-violet-11:#e2d6ff; --color-violet-12:#f1ebff;

  /* turunan */
  --color-nav-scrolled-bg: color-mix(in srgb, var(--color-wine-2) 70%, transparent);
  --color-nav-mobile-bg:  color-mix(in srgb, var(--color-surface) 85%, transparent);
  --color-card-glow: var(--color-yellow-9);
  --color-canvas-grain-rgb: 150, 125, 105;
  --shadow-card-light: #15120f29 1px 10px 48px 4px;
  --shadow-work-card:  #0000002e 1px 5px 40px 0px;
  --mask-gradient-border: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);

  /* tipografi */
  --font-display: var(--font-sans), sans-serif;  --font-body: var(--font-sans), sans-serif;
  --weight-light:300; --weight-regular:400; --weight-medium:500; --weight-semibold:600; --weight-bold:700;
  --tracking-tighter:-.05em; --tracking-tight:-.03em; --tracking-snug:-.02em; --tracking-normal:0;
  --tracking-wide:.01em; --tracking-wider:.06em; --tracking-widest:.14em;
  --text-2xs:12px; --text-xs:12px; --text-sm:14px; --text-base:16px; --text-lg:18px; --text-xl:20px; --text-2xl:24px;
  --text-3xl: clamp(28px, calc(1.326vw + 23.03px), 40px);
  --text-4xl: clamp(40px, calc(2.21vw + 31.71px), 60px);
  --text-5xl: clamp(56px, calc(3.536vw + 42.74px), 88px);
  --leading-display:.9; --leading-none:1; --leading-tight:1.1; --leading-snug:1.25;
  --leading-normal:1.5; --leading-relaxed:1.65; --leading-loose:1.78;

  /* spacing, radius, layout */
  --space-1:4px; --space-2:8px; --space-3:12px; --space-4:16px; --space-5:20px; --space-6:24px; --space-7:28px;
  --space-8:32px; --space-9:36px; --space-10:40px; --space-12:48px; --space-14:56px; --space-16:64px;
  --space-20:80px; --space-24:96px; --space-28:112px; --space-40:160px; --space-section:105px;
  --radius-xs:4px; --radius-sm:8px; --radius-md:12px; --radius-lg:20px; --radius-xl:28px; --radius-2xl:40px; --radius-full:9999px;
  --container-max:1280px; --container-pad:52px; --nav-height:60px;

  /* z-index */
  --z-base:0; --z-raised:1; --z-sticky:10; --z-ribbon:990; --z-overlay:1000; --z-cursor:9000;
  --z-modal:10000; --z-lightbox:10055; --z-nav:10050; --z-curtain:10060; --z-max:99999; --z-loading:100000;

  /* measure */
  --measure-xs:20ch; --measure-sm:34ch; --measure-body:44ch; --measure-lg:52ch; --measure-xl:64ch;

  /* motion */
  --ease-out-expo: cubic-bezier(.16,1,.3,1);
  --ease-in-out: cubic-bezier(.4,0,.2,1);
  --ease-in-out-strong: cubic-bezier(.76,0,.24,1);
  --ease-spring: cubic-bezier(.34,1.56,.64,1);
  --duration-fast:.15s; --duration-base:.2s; --duration-medium:.3s; --duration-slow:.5s; --duration-slower:.7s;

  --background: var(--color-surface);  --foreground: var(--color-text-default-12);
}
```

### 5.1 Alias token lama Adam `[DEFAULT]`
| Token lama | Alias ke |
|---|---|
| `surface-canvas` | `--color-surface` |
| `surface-card` | `--color-surface-2` |
| `surface-hover` | `--color-surface-3` |
| `border-subtle` | `--color-wine-4` |
| `text-text-primary` | `--color-text-default-12` |
| `accent-gold` | `--color-yellow-9` |

### 5.2 Font `[REF-CSS]`
`next/font/google` `Plus_Jakarta_Sans`, weight `300–700`, `variable: '--font-sans'`, `display: 'swap'`, subsets `latin`, `latin-ext`, `vietnamese`, `cyrillic-ext` (ekspos resmi `next/font/google` untuk Plus Jakarta Sans). Fallback `local(Arial)` dengan `ascent-override 98.88%`, `descent-override 21.15%`, `line-gap-override 0%`, `size-adjust 104.98%`.

## 6. Desain komponen

### 6.1 Base (`base.css`) `[REF-CSS]`
`*{box-sizing:border-box;margin:0;padding:0}`; `html{background:var(--background);overflow-x:hidden;max-width:100vw;height:100%}`; `body{min-height:100%;display:flex;flex-direction:column;overflow-x:clip;font-family:var(--font-body);color:var(--foreground);-webkit-font-smoothing:antialiased}`; `a,button{color:inherit;text-decoration:none;cursor:pointer}`; `img,video{max-width:100%;display:block}`; `.scroll-layer{position:relative;z-index:1;background:var(--color-surface)}`. Sisanya sesuai Requirement 3.

`styles/base.css` dan `styles/tokens.css` mengatur `.container` bersama. Nonaktifkan plugin `container` Tailwind yang menghasilkan selector global sama dengan `max-width` responsif. Pada build `5d4d9fa`, aturan tersebut membatasi lebar menjadi `768px` pada `978px` dan `979px`, serta `1024px` pada `1024px`. CSS produksi harus mempertahankan satu batas `1280px` dan token padding `52/32/20px`. Hero memakai aturan padding lokal `26px` dan `20px` pada `≤768px`. Uji tepi horizontal dan rasio cover terhadap target PageTransition setelah koreksi.

### 6.2 ScrollReveal `[REF-CSS]` `[REF-INFER]`
Komponen client dengan `IntersectionObserver` (`once`, threshold ±0.15 `[DEFAULT]`). Class: `reveal` (`opacity:0; transform:translateY(56px); transition: opacity .9s, transform .9s var(--ease-out-expo)`), `visible`, `slow` (1.2s), `fromLeft/fromRight` (±40px), `d1…d4`. Aturan `≤768px`, `data-fast-entry`, dan reduced-motion mengikuti Requirement 5.

### 6.3 SmartBtn `[REF-CSS]` `[REF-INFER]`
Struktur `root > content + blob`. Pointer enter: hitung titik masuk relatif root, set `left/top` blob, ukuran blob = `2 × jarak terjauh ke sudut`, `scale(1)`; pointer leave: `scale(0)` dari titik keluar `[REF-INFER]`. `.btn-icon` lebar `0 → 1em` (spring). Variasi warna lewat `--btn-blob-color` (nav: `violet-9`; kartu service: lihat 6.8).

### 6.4 Nav `[REF-CSS]` `[REF-HTML]`
- Elemen `<nav data-site-nav>`; state `scrolled` dan `menuOpen` lewat class. `useScrolled(8)` `[DEFAULT]`.
- Struktur: `navHeader > logo > a.name > nameClip > nameSlot > nameRow×2` ; `pageLabel`; `caret` ; `menu > ul.links > li > a > span.slot > span×2` ; `actions > SmartBtn` ; `mobileMenu > ul`.
- Nama: tiap huruf `span.ch`; huruf selain huruf pertama tiap kata punya `drop`, dengan `transition-delay` bertahap ±17ms per huruf `[REF-HTML]`. Saat `scrolled`, `.drop` runtuh ke inisial.
- Transisi nav: `background, border-color, backdrop-filter, box-shadow` `0.5s ease-out-expo`; `width, padding` `0.5s ease-in-out`; `opacity .2s`.
- Scroll-spy: `useScrollSpy(['work','about','services','contact'])` → set `aria-current="true"` dan isi page label `[REF-INFER]`.
- Page label (mobile): kelas `Entering/Exiting` memicu animasi `pageLabelIn/Out` (`8px`).
- `html[data-hero-exit]` menyembunyikan nav dan `.scroll-layer` `[REF-CSS]`; dipakai hanya jika curtain/loader dibuat (P2).

### 6.5 Hero `[REF-CSS]` `[REF-HTML]`
- Struktur: `section.hero > .container > ScrollReveal > p.heroTag(eyebrow: span + "·" + span) ; h1.heroHed > baris(span display:block) > kata(wordClip>wordInner) ; p.heroSub > kata`. Padding desktop `clamp(88px, 11vw, 140px) 0 clamp(48px, 6vw, 80px)` agar status chip, eyebrow, headline `"From user research to shipped products."`, body, 3 CTA (`View Selected Work`, `Get in Touch`, `Download CV`), dan location line tampil utuh above-the-fold di `1366x768` dan `1440x900`.
- `WordReveal` & `ParticleText`: mengekspos **satu teks bersih** di DOM (`aria-label` pada `<h1>` atau `<span className="sr-only">` tunggal di tingkat kalimat/heading + `aria-hidden="true"` pada span per-kata yang teranimasi) sehingga screen reader & crawler tidak pernah membaca huruf terpecah atau baris ganda.
- Satu kata di headline (`"shipped"`) memakai `ParticleText`.
- Mapping eyebrow Copy v2: bagian 1 `"Co-founder, Anvieo"` (violet-9) · bagian 2 `"Bogor, Indonesia"` (yellow-9).

### 6.6 ParticleText `[REF-HTML]` `[VERIFY]`
Sampling piksel teks (offscreen canvas) → partikel (≤ ~2000 `[DEFAULT]`); pointer repel radius ±80px `[DEFAULT]`; spring kembali; `IntersectionObserver` untuk pause; fallback teks. Canvas di wrapper `position:absolute; top/left:-32px`, ukuran = kata + 64px.

### 6.7 Marquee `[REF-CSS]`
`proofBar` (mask) > `proofTrack` (max-content, `ticker 55s linear infinite`) > `proofItem`×(N×2). Mask desktop: `linear-gradient(90deg, #0000 0 100px, #000 200px calc(100% - 200px), #0000 calc(100% - 100px) 100%)`; mobile: `#0000 0 20px, #000 calc(20px + 10%) calc(90% - 20px), #0000 calc(100% - 20px)`. Duplikat dan `sr-only` list sesuai Requirement 11.

### 6.8 Services `[REF-CSS]` `[REF-HTML]`
```css
.serviceCard { border-radius: var(--radius-lg); padding: var(--space-10); box-shadow: var(--shadow-work-card); isolation: isolate; position: relative; display:flex; flex-direction:column; height:100% }
.serviceCard::before {            /* border glow */
  content:""; position:absolute; inset:0; padding:1px; border-radius:inherit; z-index:0; pointer-events:none; opacity:0;
  background: radial-gradient(ellipse 100% 100% at var(--bx,50%) var(--by,50%),
    color-mix(in srgb, var(--color-card-glow) 90%, transparent) 0%,
    color-mix(in srgb, var(--color-card-glow) 55%, transparent) 35%,
    color-mix(in srgb, var(--color-card-glow) 8%, transparent) 60%, transparent 75%);
  -webkit-mask: var(--mask-gradient-border); -webkit-mask-composite: xor;
  mask: var(--mask-gradient-border); mask-composite: exclude;
  transition: opacity var(--duration-medium) var(--ease-out-expo);
}
@media (pointer:fine){ .serviceCard:hover::before{ opacity:.55 } }
@media (max-width:768px){
  .serviceCard::before{ opacity:1; padding:1.5px; transition:none;
    background: conic-gradient(from var(--border-angle) at 50% 50%, transparent 0deg,
      color-mix(in srgb, var(--color-card-glow) 30%, transparent) 60deg,
      color-mix(in srgb, var(--color-card-glow) 20%, transparent) 120deg,
      color-mix(in srgb, var(--color-wine-7) 12%, transparent) 180deg, transparent 240deg, transparent 360deg) }
  .card:nth-child(1) .serviceCard::before{ animation: glimmer 12s linear infinite }
  .card:nth-child(2) .serviceCard::before{ animation: glimmer 12s linear -6s infinite }
}
@keyframes glimmer { to { --border-angle: 360deg } }
```
- Warna per kartu: card 1 bg `violet-9`, title `violet-1`, label `violet-4`, kanan `violet-1`, tombol bg `violet-11` teks `violet-2` blob `violet-10`; card 2 bg `yellow-9`, title `yellow-1`, label `yellow-4`, kanan `yellow-1`, tombol bg `yellow-6` teks `yellow-2` blob `yellow-7`.
- `usePointerGlow(ref)`: pada `pointermove` set `--bx/--by` (persen posisi pointer di card) `[REF-INFER]`.
- `TiltCard`: `transform: perspective(900px) rotateX(a) rotateY(b)` (maks ±6° `[DEFAULT]`), reset saat leave; inline `box-shadow` seperti HTML; nonaktif `(hover:none)` dan reduced-motion `[REF-HTML]`.
- Overlay glow tambahan di HTML (`opacity 0→1`, `.35s`) **tidak wajib**: ::before sudah menutup kebutuhan; implementasikan hanya jika terlihat kurang `[DEFAULT]`.
- Tata letak: `servicesGrid` (`gap 32`, `repeat(auto-fit, minmax(min(390px,100%),1fr))`); `serviceRow` (kolom, gap 16, padding-bottom 40, z 1); `serviceCardRight` (kolom, gap 24, z 1); `serviceReadMore` (`padding-top:112px; margin-top:auto`).
- Data: lihat bagian 7; konten dari section Skills Adam.

### 6.9 Work & Case Study System (`/work/[slug]`, Maria Architecture) `[DECISION]` `[REF-CSS]` `[OWN]`
- **Work List (`#work`):** `workGrid` (kolom, gap 64) > `ScrollReveal slow` > `workCard` > `a.workImgLink aria-label href={item.caseStudyHref}` > `div.workImg` (media 16/9; untuk `anvieo` memakai preview HTML HR-First SaaS + aset `anvieo-mark-light.png` & `anvieo-msme-couple.png`; untuk `credit-risk-management` memakai gambar UI `/projects/credit-risk/credit-risk-overview.png`) ; `workBody` > `workTags` + `h3.workTitle` (`judul` + `span.workTitleSuffix > span.workTitleSlot`).
- Semua 5 item terverifikasi di `work.ts` memiliki `caseStudyHref: "/work/" + slug`, tanpa pop-up `ProjectModal` di `#work`. (`fintech-nexus-app` / `wealth-management` digantikan oleh `credit-risk-management` sebagai `Concept Case Study · Self-Initiated`.)
- Suffix reveal: `.workCard:has(.workImgLink:hover) .workTitleSlot { transform: translateY(0) }`; warna slot `4n+1 yellow-9`, `4n+2 violet-9`, `4n+3 green-9`, `4n blue-9`.
- `WorkCursor`: satu pill global; `pointermove` → `transform: translate(x,y)` dengan lerp `[REF-INFER]`; `data-palette` mengikuti `index % 4`; hanya `(hover: hover)`.
- **Case Study Page (`/work/[slug]` — menggantikan `WorkDetail.tsx` & `WorkDetail.module.css`):** dibangun dari modul-modul Maria (`2-x2e9y4fe-od.css`) di `src/components/case-study/`:
  1. **`CaseStudyHero` (`page-module__V1Eyiq__*` `[REF-CSS]`):** `.cover` (`padding: clamp(96px, 10vw, 132px) 0 calc(var(--space-28) + var(--space-2))`, `≤768px` `var(--space-20) 0 var(--space-14)`), menempatkan `.coverContainer > .coverImg` (`width: 100%`, `aspect-ratio: 3 / 2` pada desktop dan mobile tanpa override `350/338`, `radius-md`, `surface-2`, `data-cover-img` + `data-case-study-cover`) **di atas** `.heroGrid` (tepat di bawah `.backRow` `← Back to Selected Work`) agar mendarat bersih di bawah navbar melayang dan menjadi target langsung `PageTransition`; diikuti `.heroGrid` (`1fr 1fr`, gap `var(--space-20)`, mobile `1fr` gap `var(--space-8)`), `.heroLeft` (`.tags` + `h1.title` `--text-2xl` / `leading-display` / `tracking-snug`), dan `.heroRight` (`.description` `--text-xl` + `.summary` `--measure-lg` + 2×2 `.meta` grid `gap: var(--space-12)`).
  2. **`CaseStudyLayout` (`page-module__V1Eyiq__*` `[REF-CSS]`):** `.divider` (`1px solid wine-3`), `.article` (`padding: calc(var(--space-28) + var(--space-2)) 0 150px`, `≤768px`: `clamp(48px, 12vw, 120px) 0 clamp(48px, 12vw, 100px)`), `.articleLayout` (`grid-template-columns: 180px 1fr; gap: var(--space-20)`), `.tocCol` (`position: sticky; top: 250px`, `≤768px`: `display: none`), `.articleDivider` (`margin: 150px 0`), `.section` (`margin-bottom: var(--space-20)`).
  3. **`TableOfContents` (`TableOfContents-module__lDGcSG__*` `[REF-CSS]`):** `.toc` (`flex-direction: column; gap: 2px; font-size: var(--text-xs)`), `.item` (`--text-sm`, medium, `padding: 6px 0`, `text-default-9` → guard WCAG AA `text-default-10` bila perlu, hover `text-default-10`), `.item.active` (`color: var(--project-accent); font-weight: var(--weight-semibold)`) yang digerakkan oleh scroll-spy `IntersectionObserver` pada section IDs.
  4. **`Prose` (`prose-module__gcjeKG__*` `[REF-CSS]`):** `.prose` (`--text-lg`, `leading-loose`, `text-default-12`; `≤768px`: `--text-base`), `h2` (`--text-base` semibold uppercase `tracking-widest` `margin: var(--space-16) 0 var(--space-8)`, `first-child` `margin-top: 0`, contrast guard `text-default-10` agar lolos WCAG AA), `h4` (`--text-lg` semibold `text-default-10` `margin: var(--space-14) 0 var(--space-2)`), `p` & `li` (`max-width: var(--measure-body)`, mobile `100%`), `blockquote` (`--text-3xl` italic `leading-snug`), `table`/`th`/`td` (`surface-2` header, border `wine-4`/`wine-2`).
  5. **`ResearchQuote` (`ResearchQuote-module__A1R4EG__*` `[REF-CSS]`):** `.quote` (`background: var(--color-surface-2); border-radius: var(--radius-sm); padding: var(--space-10); margin: var(--space-10) 0`), `.text` (`--text-lg`, `text-default-11`, `leading-relaxed`, mobile `--text-base`), `.attribution` (`--text-sm`, contrast guard `text-default-10` di atas `surface-2`). Dipakai pada Core Insight (`04`) dan Key Takeaway (`11`) di `/work/anvieo`.
  6. **`OutcomesStack`, `3:2` Full-Width Frames & Vertical Rhythm:** `.outcomesStack` (`repeat(3, 1fr)`, gap `var(--space-4)`, `margin-top: var(--space-12)`, mobile `1fr`) dengan `.outcomeItem` (`surface-2`, `radius-sm`, `padding: var(--space-8)`), `.kpiMetric` (`--text-2xl`, `--project-accent`), `.outcomeLabel` (contrast guard `text-default-10`). Di dalam `/work/[slug]` saja (kartu `#work` di `/` tetap `16:9`), seluruh frame gambar & placeholder (`.coverImg` di `CaseStudyHero`, `.placeholderGrid` 1 kolom full-width & `.placeholderSingle` di `CaseStudyLayout`) memakai rasio **`3:2` landscape (`aspect-ratio: 3 / 2`, `width: 100%`)** sejajar margin `.container`/kolom konten. Proyek tanpa gambar unggahan (`anvieo`, `ngelola-document-platform`, `shin-touchless-ecosystem`, `creator-asset-marketplace`) merender frame placeholder `"No image"` `3:2` full-width, sementara `/work/credit-risk-management` merender gambar UI & Decision Tree nyata dari `public/projects/credit-risk/` di dalam frame `3:2` full-width bersama struktur `01–11` (termasuk `Design Goal ~30s`, Risk Score, Confidence Threshold, 4-Quadrant Matrix, Guardrails, Role Permission Matrix, 5-Branch Decision Tree, dan 5-Level IA). Untuk ritme vertikal, `.section` di `CaseStudyLayout` tidak lagi menghapus `margin-bottom` akibat `<ScrollReveal>` wrapper (`:last-of-type`), dan jarak antar-grid/kartu dengan `h2` berikutnya dijaga `>= var(--space-16)` / `var(--space-20)`.
  7. **`RevealSection` & `QuickServiceCta` (`RevealSection-module__BiCRKG__*`, `QuickServiceCta-module__3nPeAW__*` `[REF-CSS]`):** `.ctaHed` (`--text-2xl` `medium` `tracking-tight` `leading-snug` `max-width: var(--measure-sm)` `margin-bottom: var(--space-9)`), `.ctaDivider` (`border-top: 1px solid wine-3; margin-top: var(--space-20)`), dan tombol `"Discuss a similar project"` menaut ke `/#contact` dengan gaya solid kontras tinggi aktif (`background: var(--color-surface-12)`, `color: var(--color-surface)`, `text-decoration: none` agar tidak tertimpa `.prose a`, serta `.blob` `--cta-blob-color: var(--color-violet-9)`, `scale(0)→1` `duration-slow` `ease-out-expo`, nonaktif pada `(hover: none)`).
  8. **`NextProject` (`page-module__V1Eyiq__*` `[REF-CSS]`):** `.backSection` (`padding: var(--space-20) 0`), `.projectNav` (`1fr 1fr`, gap `var(--space-6)`, `margin-bottom: var(--space-16)`, mobile `1fr`), `.projectNavItem` (`gap: var(--space-8)`, hover `opacity: 0.6`), `.projectNavThumb` (`aspect-ratio: 576/300`, `surface-2`, `radius-sm`, mobile `16/9`, bertanda `data-work-img` untuk `PageTransition`), `.projectNavLabel` (`--text-2xs` uppercase `tracking-wider`), `.projectNavTitle` (`--text-2xl` medium `tracking-snug`).
  9. **`PageTransition` (`TransitionProvider` / `usePageTransition` / `TransitionLink` `[REF-JS]`):** Dipasang di root layout membungkus halaman. Saat tautan `#work` card atau `NextProject` diklik, komponen menangkap `getBoundingClientRect()`, `backgroundColor`, dan `borderRadius` dari `[data-work-img]`, mengaktifkan `data-hero-exit` pada `<html>`, menganimasikan overlay fixed (`z-index: var(--z-curtain)`) ke bounding box `.coverImg` teratas yang baru (di bawah `.backRow`, lebar penuh `.container`, rasio `3:2`, padding atas `clamp(96px, 10vw, 132px)`) sambil memanggil `router.push(href)`, dan mereset posisi gulir ke `(0, 0)` via `window.__lenis.scrollTo(0, { immediate: true })` & `window.scrollTo(0, 0)` saat `pathname` berubah. Pada `prefers-reduced-motion: reduce`, navigasi berlangsung instan dengan reset gulir ke `(0, 0)`.
- Catatan: di CSS Maria, aturan `.workTags .tag:nth-child(n+4){display:none}` memakai nama modul yang berbeda dari kelas `.tag` global. Implementasikan sebagai niat desain (≤3 tag di mobile), bukan bug-for-bug `[DEFAULT]`.

### 6.10 PrinciplesStack `[REF-HTML]` `[VERIFY]`
- Struktur: `section > .container > labelWrapper(--card-count:4) > stickyHeader(label + numWrapper(num "0" + num dinamis))` ; daftar `card`×4 (`z-index` 1→4, inline `opacity`, `transform: scale()`), isi `h3.title` (per huruf) + `p.body`.
- Progres scroll menentukan card aktif dan skala card sebelumnya; counter berganti dengan transisi opacity/translate.
- Gaya card `[VERIFY]`; `[DEFAULT]`: `surface-2`, `radius-md`, padding `40px`, judul `text-12`, body `text-default-10` (meminjam `approachCard`).

### 6.11 Footer `[REF-CSS]`
Posisi awal wordmark, padding bawah dan perlakuan visual di bawah adalah riwayat. Gunakan desain Group 21 untuk implementasi aktif.

`footer(padding 48 0 120) > container > bigNameWrapper > bigName(10.2vw) > kata(wordClip>wordInner)` ; `top(kolom gap 48)` > `brand(tagline)` + `links` ; `hr.divider` ; `bottom(copy + legalLinks)`. Mobile: `mobileBreak` aktif, nama `19.3vw`.

### 6.12 Migrasi section lama `[REF-CSS]` `[DEFAULT]`
| Section | Pola Maria | Nilai kunci |
|---|---|---|
| About | `introSplit` + `photoStack` + `AboutBioScroll` | potret cutout `public/about.png` di frame `4/5` gelap (`surface-2`/`surface-3`, `object-cover object-top`), `AboutBioScroll` `max-width: 75%; margin: 0; text-align: left;` dengan 3 paragraf naratif Copy v2 & reveal `--color-wine-2` → `--color-text-default-12` |
| Skills | `skillPill` + Tool Stack terstruktur | 4 grup (`Product & UX`, `UI & Design Systems`, `Build & AI Workflow`, `Graphic & Brand` lebih ringkas); tanpa persentase; Tool Stack kategori `Design & Research`, `Build & Cloud`, `AI & Spec-Driven`, baris ringkas `Brand & Motion`, `Also explored`, `Earlier tools`, serta tag `"Daily"` |
| Experience / Credentials | `approachCard` | 7 entri pengalaman LinkedIn (`2018 — Present`, tanpa `"two pilot partners"`); Credentials dengan ID sertifikat terverifikasi dari PDF, link verifikasi opsional hanya jika URL asli ada di PDF, dan link LinkedIn |
| Contact | `grid 1fr 1fr gap 80` | `Full-time / Contract role` pertama; field `Budget (optional)` kondisional hanya tampil saat opsi freelance dipilih; tanpa istilah teknis `"serialize"`/`"parameters"` |
| Current Workflow | `ArchSection` | 5 langkah (`01–05`: Discover, Specify, Design, Build, Review & Ship), 5 titik pada lengkung SVG 1440×406 |
| SEO & AI Assistant | Next Metadata + `RetroAIBot` | Title/Desc/OG/JSON-LD `Person`, `sitemap.ts`, `robots.ts` (`NEXT_PUBLIC_SITE_URL`); `Adam Teja AI Assistant` terpasang global di `layout.tsx` + panel chat memakai `data-lenis-prevent`, `overscroll-behavior: contain`, `min-height: 0` |

Physics pill (drag) pada Skills = P2; implementasinya `[VERIFY]` (tidak ada JS-nya).

## 7. Data model
```ts
// data/site.ts
export const FEATURES = { services: true }
export const NAV = [
  { id: 'work', label: 'Work' }, { id: 'about', label: 'About' },
  { id: 'philosophy', label: 'Approach' },
  { id: 'services', label: 'Services', feature: 'services' }, { id: 'contact', label: 'Contact' },
]
// data/work.ts (diperluas untuk mendukung structured 01-11 case study pada /work/anvieo)
export interface WorkItem {
  slug: string; title: string; outcome: string; tags: string[]
  category?: string; verified: boolean
  role?: string; roleScope?: string; status?: string
  media: { kind: 'mockup' | 'image' | 'video'; ref: string; mobileRef?: string }
  caseStudyHref?: string
  caseStudy?: StructuredCaseStudy
}
// data/principles.ts
export interface Principle { id: 1|2|3|4; title: string; body: string }
// data/services.ts
export interface ServiceItem {
  id: string; name: string; title: string; description: string; audience?: string
  contactOption: string; palette: 'violet' | 'yellow'
}
// data/experience.ts
export interface CredentialItem {
  id: string; year: string; type: string; group: string; title: string; school: string
  credentialId?: string; verifyUrl?: string; featured?: boolean; skills: string[]
}
```

## 8. Motion ringkas `[REF-CSS]`
| Elemen | Durasi | Easing |
|---|---|---|
| ScrollReveal | .9s / 1.2s | out-expo |
| Nav (bg/border/blur) | .5s | out-expo |
| Nav (width/padding) | .5s | in-out |
| Nav logo/link roll | .3s | in-out-strong |
| SmartBtn blob | .5s | out-expo |
| btn-icon | .3s | spring |
| Work link hover | .3s | in-out |
| Work media zoom | .5s | out-expo |
| Work suffix | .3s | in-out-strong |
| Service glow | .3s | out-expo |
| Marquee | 55s | linear |
| Hero eyebrow | .5s (+.15s) | out-expo |
| QuickServiceCta blob | .5s | out-expo |
| TableOfContents link | .2s | linear |
| NextProject card hover | .2s (`opacity: .6`) | linear |
| PageTransition hero expand | .75s | in-out-strong |

## 9. Aksesibilitas
Skip link ke `#main-content`; `aria-current` pada link aktif; `aria-hidden` pada dekorasi (blob, pill, marquee track, animasi split kata); `inert` + `aria-hidden` pada menu mobile tertutup; focus ring `text-12`. Untuk `AboutBioScroll`, span visual idle menggunakan `--color-wine-2` (`#1c1c1c`) agar identik dengan pola reveal Maria (disertai `<div class="sr-only">` berisi paragraf penuh serta `#dedede` langsung pada `prefers-reduced-motion`; dicatat sebagai trade-off apabila Lighthouse/Axe mengevaluasi span idle secara statis). Untuk token lain (`text-default-8/9`, `surface-9`, yellow card label) tetap dicek terhadap rasio WCAG AA.

## 10. Performa
`will-change` hanya pada elemen yang beranimasi; animasi hanya `transform/opacity` (kecuali nav); canvas dijeda offscreen; split per huruf hanya untuk judul pendek; `backdrop-filter` hanya di nav.

## 11. Panduan penghapusan Services `[DECISION]`
1. `FEATURES.services = false` (menyembunyikan section, nav, footer), atau permanen:
2. Hapus `Services.tsx`, `ServiceCard.tsx`, `Services.module.css`.
3. Hapus `data/services.ts`.
4. Hapus entri `services` di `NAV` dan nav footer.
5. Hapus `<Services />` dari `page.tsx`.
6. Build, lalu cek tidak ada anchor `#services` tersisa.

## 12. Risiko
| Risiko | Mitigasi |
|---|---|
| Token baru menimpa section lama | Alias token lama (5.1) + migrasi bertahap |
| JS Maria tidak ada | Semua perilaku `[REF-INFER]` diberi default dan TODO |
| Sticky stack rusak bila ancestor `overflow` | Jangan beri `overflow:hidden` pada wrapper stack; ingat `html/body` Maria memakai `overflow-x: clip` |
| Lenis vs `scroll-smooth` | Lepas `scroll-smooth` |
| Konten tidak terverifikasi tampil | Flag `verified` + filter production |
| `:has()` belum didukung | Fallback state |

## 13. Desain screening HR (Group 18)

### 13.1 Susunan halaman

Gunakan `Nav`, `Footer`, `.scroll-layer`, `main#main-content`, token dan CSS Modules yang sudah dipakai di route aktif. `src/app/layout.tsx` tetap menjadi tempat provider motion dan satu instans `RetroAIBot`. Terapkan satu H1, judul route, dan canonical per halaman sesuai Req 22; tambahkan About dan Services aktif ke sitemap, serta pertahankan semua entri studi kasus. Services off tidak masuk sitemap.

| Route | Susunan dan keputusan |
|---|---|
| `/` | `#hero` → `#work` → `#experience` → `#contact`. Hero tetap memakai headline dan intro dari `profile` dengan satu teks aksesibel. Atur ulang hierarki dan spasi mobile agar role, proposisi, dan CTA Work muat pada `375x812`. Kelompokkan Work dan CV sebagai aksi yang mudah ditemukan. Status, lokasi, caption, dan `Get in Touch` tetap boleh berada lebih bawah di Hero agar bagian awal ringkas. Pertahankan efek visual yang tidak menunda atau menutupi informasi untuk screening, termasuk saat reduced motion aktif. |
| `/` setelah Hero | Gunakan WorkCard untuk tiga proyek terpilih. Experience menampilkan ringkasan dari data existing (utamakan role produk saat ini dan transisi karier, dengan peran/periode yang dapat diverifikasi) dan tautan ke riwayat lengkap. Contact memakai judul rekrutmen serta link Email dan LinkedIn dari `profile`. Aksi salin email yang ada dapat dipertahankan di dekat link email. Proof bar keluar dari render Home; simpan komponen/data dan audit cakupan istilah di Skills/Tool Stack. |
| `/about` | `#about` (profil, media, bio, data yang disetujui, CV dan kontak) → `#skills` (Skills dan Tool Stack) → `#experience` (timeline penuh) → `#education` (Education dan Credentials) → `#how-i-work` (ringkasan Approach dan Current Workflow dari sumber yang ada) → `#additional-work` (link berjudul ke dua studi kasus sekunder). Pertahankan seluruh isi bio. Presentasi bio bisa statis supaya teks terbaca dan bagian berikutnya mudah dicapai. Letakkan Behance dan detail lokasi pada profil dan simpan jalur WhatsApp untuk Services. |
| `/services` | Saat aktif, `#services` (judul dan kartu dari `data/services.ts`) → `#contact` (form yang sekarang memakai `data/contact.ts`, beserta jalur WhatsApp). Pisahkan presentasi rekrutmen Home dari form Services dan pakai ulang logika validasi serta pembentukan draft. CTA kartu di halaman yang sama memakai `#contact` dan preselect opsi melalui kontrak `select-service` yang sekarang atau state bersama yang setara. URL langsung `/services#contact` tetap membuka form kosong yang siap dipakai. |
| `/work/[slug]` | Pertahankan cover dan frame `3:2` ketika media ada, TOC, struktur artikel, dan Prev/Next. Gunakan CTA proyek dan resolusi anchor pada §13.3–13.4. |

### 13.2 Katalog dan ketergantungan konten

Tambahkan seleksi yang khusus dipakai `Work` di Home. `getVisibleWork()` saat ini dipakai juga oleh `generateStaticParams`, lookup metadata/route, Prev/Next, dan sitemap. Pemanggil tersebut tetap mengakses katalog terverifikasi lengkap. Link sekunder About memakai slug katalog yang sama. Kartu memberi konteks singkat berdampingan dengan judul/media, tanpa outcome yang hanya muncul saat hover.

| Proyek | Isi kartu dan keputusan media |
|---|---|
| Anvieo | HR-first SaaS, peran Co-founder & Product Designer dengan scope yang didukung Copy v2. Logo dan ilustrasi di `public/projects/anvieo/` mendukung branding. Mockup saat ini masih ditandai `TODO(verify)` dan tidak diperlakukan sebagai bukti. Minta persetujuan pemilik untuk ekspor asli dari kontribusi yang dapat diperlihatkan, misalnya dashboard atau onboarding. Sebelum tersedia, gunakan konteks yang disetujui dan presentasi teks atau branding berizin. |
| Ngelola | Konteks dokumen digital/capstone dan kontribusi yang didukung materi. Audit `outcome`, `metrics`, cover, dan body untuk nilai `94.2%` dan klaim terkait agar tidak tampil sebagai bukti tanpa konteks. Minta artefak berizin serta sumber dan rincian metode sebelum mempromosikan angka. Gunakan copy kualitatif yang bersumber selama materi belum tersedia. |
| Credit Risk Management | Konsep dashboard untuk review risiko, dengan status **Concept Case Study · Self-Initiated** / **In Exploration**. Aset `public/projects/credit-risk/credit-risk-overview.png` dan diagram Risk/Decision Tree tersedia untuk dicek izin dan keterbacaannya. Ini pilihan slot pertama sebelum Anvieo siap, disusul Anvieo dan Ngelola. Dengan artefak Anvieo yang disetujui dan terbaca, urutan menjadi Anvieo → FAZCH → Credit Risk. |

Catat untuk setiap calon aset sumber, izin pemilik, bagian/kontribusi yang diperlihatkan, dan hasil cek keterbacaan. Pakai alt deskriptif untuk media yang membawa informasi. Audit juga cover dan thumbnail Prev/Next agar placeholder tidak tampak sebagai hasil proyek. Simpan narasi, data metrik, file sumber, dan materi proses yang belum dipublikasikan untuk pemakaian setelah verifikasi, sambil menjaga larangan klaim Copy v2. Jika aset belum pasti, laporkan kebutuhan persetujuan dan representasi publik yang dipakai.

### 13.3 Tujuan link dan feature flag

Gunakan tujuan bersama yang dipakai link aktif di `src/data/site.ts`, `Nav`, `Footer`, About, Services, dan CTA studi kasus. Audit konsumen konfigurasi serta komponen lama, lalu perbarui link yang benar-benar dapat dirender. Untuk link halaman yang sama, fragmen lokal boleh dipakai. Link lintas route memakai path dan fragmen eksplisit.

| Link atau URL lama | Default | `NEXT_PUBLIC_SERVICES=false` |
|---|---|---|
| Work / View Selected Work / Back to Selected Work | `/#work` | `/#work` |
| About (menu dan footer) | `/about` | `/about` |
| `/#about`, Skills/`/#skills`, Credentials/`/#education` | `/about#about`, `/about#skills`, `/about#education` | Sama |
| Experience (footer) / detail Experience | `/#experience` / `/about#experience` | Sama |
| Bookmark `/#philosophy` atau `/#workflow` | `/about#how-i-work` | Sama |
| Additional Work | `/about#additional-work` | Sama |
| Contact (menu/footer), Get in Touch dan Let’s Connect | `/#contact` | `/#contact` |
| Services (menu/footer) | `/services` | Disembunyikan |
| `/#services` lama | `/services#services` | `/#contact` |
| URL langsung `/services` atau `/services#contact` | Halaman Services, dengan form pada `#contact` | Alihkan ke `/#contact` |
| Discuss a similar project (CTA yang sudah tampil di studi kasus) | `/services#contact` | `/#contact` dengan label umum seperti `Get in Touch` |
| Learn more pada kartu Services | `/services#contact` dengan preselect dari `contactOption` | Kartu tidak dirender |
| Logo / Back to Top | Logo → `/#hero`. Back to Top → `#main-content` di route saat ini. | Sama |

Pertahankan kontrak `FEATURES.services = process.env.NEXT_PUBLIC_SERVICES !== "false"`. Pemetaan bookmark Home perlu membaca hash di browser karena fragmen tidak dikirim ke server. Jalankan hanya untuk fragmen lama yang dipindah dan ganti entry history saat mengalihkannya agar Back tidak kembali ke alias yang sama. Buat build default dan off secara terpisah karena flag dibaca dari `NEXT_PUBLIC_*`.

### 13.4 State aktif, scroll, dan fokus

- Pada Home, gunakan scroll-spy untuk Work dan Contact. Hero memakai label Home. Bila bagian Experience aktif, label Experience boleh tampil tanpa memaksa Contact aktif. Pada `/about` dan `/services`, gunakan pathname sebagai sumber navigasi aktif (`aria-current="page"`), termasuk saat tiba di fragmen. Studi kasus memakai Work sebagai konteks aktif. Target fragmen Home yang aktif memakai `aria-current="location"`.
- Audit koordinasi `QuickServiceCta` (Next `Link`), `LenisProvider` dan `PageTransition`. Saat ini link lokal ditangani melalui delegasi `a[href^="#"]`, sedangkan lintas route mengandalkan perubahan pathname dan satu frame untuk mencari target. Pastikan hash tujuan diselesaikan setelah route dan target siap, memakai offset nav yang sesuai. Sinkronkan reset scroll dan pemulihan history agar keduanya tidak menimpa pendaratan hash. Hindari mengandalkan URL atau timer tetap sebagai bukti scroll selesai.
- Pastikan scroll memindahkan viewport dan navigasi keyboard dapat meneruskan fokus dari target. Pertahankan tautan nyata untuk open-in-new-tab, reload, dan akses langsung. Reduced motion memakai pendaratan instan. Navigasi ke cover studi kasus tanpa hash tetap mendarat di atas. Cek tombol nav mobile, skip link, fokus terlihat, serta chatbot agar kontrolnya tidak menutupi CTA, form, atau menu.

### Relokasi section Group 18

Gunakan shell baseline `c91f27f` dengan Nav, `.scroll-layer`, `main#main-content`, dan Footer. Render komponen sebagai anak langsung dari main dengan wrapper internal, heading, copy, media, spacing dan reveal asli. Provider dan chatbot tetap di root layout. Route baru memakai metadata dan entri sitemap.

| Route | Komposisi |
|---|---|
| `/` | Hero — Marquee — Work (kelima kartu baseline) — Experience — Philosophy (Approach dan Current Workflow). |
| `/about` | About (termasuk bio) — Skills (termasuk Tool Stack) — Education/Certifications. |
| `/services` | Services (Also available for freelance, ketika flag aktif) — Contact utuh. |
| `/work/[slug]` | Semua studi kasus baseline dengan href CTA kontak sesuai relokasi. |

Nav dan Footer memakai label, urutan, markup dan gaya baseline. Tujuan Work, Experience, dan Approach tetap di Home. About, Skills, Credentials, Services dan Contact menuju route serta fragmen masing-masing. Fragmen Home lama untuk section yang pindah mengarah ke lokasi baru tanpa menambah entri history. State aktif mengikuti route dan scroll-spy. Contact tetap tersedia ketika flag Services off, sesuai cakupan flag baseline. Bookmark Services lama menuju Contact pada varian ini. Kartu Services memakai fragmen lokal dan event preselect yang sudah ada. Pertahankan scroll, keyboard, reduced motion dan transisi studi kasus.


### Group 19 — Irama section dan navigasi

Gunakan revisi 66900cc sebagai baseline Group 19. Req 31 menggantikan aturan spacing lama dan entri Approach pada navbar sesuai requirements. Ambil nilai token khusus section dari skala spacing yang ada. Padankan padding awal dan akhir agar total jarak terkendali. Jaga ruang awal About dan Services terhadap navbar atas. Terapkan token bersama pada aturan lokal di batas Services/Contact, Approach/Workflow dan studi kasus.

Gunakan h1 dan kelas judul section untuk “Also available for freelance”. Contact menjadi judul berikutnya, atau judul halaman saat flag Services dimatikan. Hapus entri Approach dari sumber daftar link bersama. Pertahankan tujuan fragmen serta alur scroll-spy, fokus dan keyboard.

CTA Home dan About memakai ulang blok ajakan kontak Services sebagai section mandiri sebelum Footer. Home mempertahankan ajakan kontak existing dan menawarkan tautan ke /services#contact atau kanal existing. About memakai heading “Open to Product & UI/UX roles”, body rekrutmen, Email me dan akses Download CV bila dibutuhkan. Form, preselect dan kartu freelance tetap di Services.

### Group 21 — Card ajakan kontak dan wordmark akhir footer

Ganti presentasi CTA Req 31.5 pada `ContactInvitation` saja. Bungkus isi `ContactLead` dan aksi di dalam satu card selebar area isi container. Pusatkan heading, paragraf dan tombol dengan measure teks serta padding responsif dari token. Gunakan gaya tombol serta focus ring existing.

Footer merender informasi, navigasi dan baris copyright/Back to Top sebelum wordmark. Tempatkan teks aksesibel lengkap di luar lapisan visual yang dipotong. Pertahankan pembungkusan nama per kata, font dan aksen titik. Potong kira-kira setengah tinggi huruf baris terakhir dan terapkan mask gradien di bawah wordmark saja. Akhiri footer pada garis crop dan pakai shared container Req 3.7. Tautan dan navbar tetap berada di luar efek wordmark.

### Group 22 — Wordmark footer satu baris

Gunakan teks visual tunggal `ADAM TEJA D` dan ukuran font relatif terhadap lebar konten bersama. Ukur batas tinta dengan metrik font setelah pemuatan dan gunakan hasilnya untuk skala proporsional dan koreksi posisi kiri. Sediakan ukuran awal responsif yang terbaca sebelum pengukuran. Crop dan mask terbatas pada wordmark, dengan crop vertikal mengikuti ukuran font. Pertahankan teks aksesibel lengkap, reveal yang mendukung reduced motion, dan ruang aman mobile Group 21.

### Group 23 — Footer identitas dan kontak (Req 34)

Ganti susunan §6.11 dan Group 21–22 hanya untuk footer. Ukur seluruh tinta dengan TextMetrics setelah font siap, lalu gunakan cqi dan koreksi tepi Group 22 tanpa mask atau crop. Gunakan campuran wine-12 dan violet-9 pada surface. Pisahkan nama lengkap sr-only dari teks visual aria-hidden.
Di bawahnya, sejajarkan tagline profil dan lokasi dengan dua SmartBtn border. Tumpuk kolom pada ≤768px. Setelah garis wine-3, letakkan nav fleksibel di kiri dan Back to Top di kanan, copyright sekunder di bawah. Gunakan grid tautan ringkas pada mobile. Pertahankan rute dan flag dari data situs.

### Group 24 — Req 35

Tempatkan wrapper wordmark sebelum container dalam footer. Gunakan inline-size footer, TextMetrics dan gutter 1% per sisi tanpa 100vw. Dalam kolom rata kiri di semua layar, letakkan profil (nama dan peran, lalu lokasi) sebelum kelompok Email dan LinkedIn di DOM. Pertahankan gaya, href dan urutan fokus alami tanpa CSS order. Saring hasil getVisibleWork di Home dengan indeks katalog asal untuk menjaga palet.

## Pembaruan FAZCH (20 Desember 2026, mengesampingkan aturan katalog sebelumnya)

Gunakan data EN Portfolio/src/data/fazch.ts dan lima aset publik sesuai CaseStudyFramework dan portfolioData. Petakan 01–11 ke template terstruktur dan 12 More Work ke NextProject. Pisahkan eksplorasi awal, uji lokal sintetis, staging dan pemeriksaan produksi. Pertahankan margin, warna berdasarkan indeks katalog aktif, PageTransition, Lenis, TOC, CTA dan footer. Static params mencakup lima slug aktif dan arsip Ngelola yang noindex.

## Group 25 — Run 1 · Fase 1 dan 4

Req 36. Hero mengikuti konten, target desktop 585–675px, partikel dengan fallback solid. Nav Work, Experience, About, Resume dan Contact, Services di footer. Menu adaptif dengan Escape, inert dan safe area. Gunakan resolver origin pradeaiklan.vercel.app, localhost hanya pengembangan, metadata per path, Person, robots dan delapan URL XML. Ngelola tetap noindex. about.png 731×731, Twitter summary.

## 14. Run 2 — Desain usulan, belum diimplementasikan

### 14.1 Group 26 / Req 37 — Selected Work

Pertahankan Plus Jakarta Sans, token gelap, aksen violet/kuning dan identitas tiap proyek. Seleksi lokal di Work.tsx setelah pemetaan indeks katalog agar palet tidak bergeser. Jangan mengubah getVisibleWork atau getRoutableWork. WorkCard memakai satu TransitionLink yang mengaitkan media dan label CTA, nama aksesibel mencakup judul. Pertahankan target animasi gambar, WorkCursor hanya pelengkap. Kelompokkan status → judul → kontribusi di kiri, CTA di kanan, bertumpuk di ponsel. Label usulan “I designed, built and shipped FAZCH on my own.” dan “UI/UX · Design system”, tanpa klaim hasil.

Wireframe 2A menguji slot 2,25:1 desktop, 1,8:1 tablet, 1,35:1 ponsel dengan contain dan latar token, jarak 40/40/28/28px. Ini hipotesis, bukan rasio wajib. Periksa keterbacaan media asli dan ruang kosong di samping, utamakan isi yang terbaca. Bandingkan tinggi artikel tanpa transform, bukan seluruh section tiga vs dua proyek.

### 14.2 Group 27 / Req 38 — Career Journey

Experience.tsx dan Sections.module.css tetap memakai data/experience.ts tanpa perubahan fakta. Ganti grid kartu dengan baris berseparator. Desktop dan tablet memakai kolom role/company, dates/type, ikon +/− dekoratif. Ponsel menumpuk empat field dengan ruang ikon terpisah. Gunakan details/summary native untuk rincian dan grup terdahulu, tanpa kontrol interaktif bersarang di summary. Kunci stabil berdasarkan perusahaan dan tanggal. Jangan memakai tinggi maksimum tetap. Uji perubahan ukuran konten dengan Lenis dan ScrollReveal, fokus terlihat setelah grup berubah. Tidak memaksa tiga pekerjaan masuk satu layar 320.

### 14.3 Group 28 / Req 39 — FAZCH

Gunakan cabang khusus FAZCH pada CaseStudyHero dan CaseStudyLayout. Ringkasan kiri dan bukti kanan pada desktop, ringkasan dahulu di tablet/ponsel. Satu H1. Tampilkan konteks belanja keluarga dan publikasi koleksi, serta peran Product Designer & AI-Assisted Developer. Adam menangani sendiri desain, pengembangan dan shipping FAZCH. Gunakan “I designed, built and shipped FAZCH on my own.” Pertahankan tautan #overview untuk proses 01, beri ringkasan ID berbeda. Pertahankan TableOfContents, offset Req 36 dan deep link lain.

Keputusan Adam untuk 2A dan 2C adalah Pre-launch. Catatan historis terpisah mencakup “18 December 2026 release” dan label “Live Product” di data/fazch.ts. Jangan menarik kesimpulan tentang peluncuran komersial. Adam mengizinkan penggunaan screenshot publik FAZCH untuk implementasi portofolio mendatang. Pilihan dari inventaris 30 Desember 2026 di folder store adalah 390pdp.png untuk Quick Overview, lalu 1440catalog.png dan 390variant.png untuk Detailed Design Process. Tampilkan gambar utuh dengan alt dan caption inventaris. Pertahankan pemberitahuan foto varian Cokelat Tanah belum tersedia. Keranjang kosong hanya menunjukkan keadaan kosong. Checkout belum diuji. Adam akan menambahkan buktinya kemudian tanpa menghambat implementasi. Jangan menyimpulkan transaksi, pembayaran atau hasil bisnis.


## 15. Run 3 — Usulan editorial

Audit pada portfolio-refresh 4f30bd6. Semua usulan menunggu persetujuan eksplisit Adam. Riwayat dan batas Run 1–2 tetap berlaku.

### 15.1 Group 29 / Req 40 — Klaim dan bukti

Gunakan tabel klaim internal. Untuk rasio catat pembilang, penyebut, metode dan pembanding. Pisahkan volume, audiens, target, uji sintetis dan dampak. Angka tanpa dasar dikeluarkan dari copy setelah disetujui, termasuk kutipan silang.

### 15.2 Group 30 / Req 41 — Experience dan CV

Utamakan peran, keputusan dan hasil kerja. Pisahkan freelance dari produk pribadi dan kerja paralel dari lama pengalaman. Pertahankan kontribusi GARDA dan kolaborasi engineering. Jangan menghitung ganda masa kerja.

### 15.3 Group 31 / Req 42 — Skills dan kredensial

Gunakan slot dan komponen lama. Dahulukan desain alur, UI, prototipe dan sistem desain. Tautkan AI-assisted development ke FAZCH. Pisahkan pelatihan, penghargaan tim dan pendidikan. Hindari duplikasi level dan label Daily tanpa konfirmasi.

### 15.4 Group 32 / Req 43 — Narasi enam studi kasus

FAZCH tetap pertama. Dahulukan pilihan ukuran dan warna serta pratinjau publikasi. Pisahkan rilis teknis dari peluncuran komersial. Credit Risk tetap konsep dengan target belum diuji. Anvieo tetap kolaboratif. Arsip tetap noindex sesuai cakupan sebelumnya.

### 15.5 Group 33 / Req 44 — Positioning dan kesiapan sosial

Satu identitas utama Product & UI/UX Designer. AI sebagai cara kerja. Pertahankan CTA, animasi, ukuran kartu dan navigasi. Siapkan brief sosial dengan nama, peran, kontras, area aman dan izin gambar. Pembuatan serta pemasangan aset memerlukan persetujuan tersendiri.

## Keputusan akhir Adam — Run 3

Grup 29–33 disetujui untuk implementasi dan Git Preview hanya di portfolio-refresh. Keputusan ini menggantikan status pending dan ketentuan copy lama yang bertentangan. Hapus metrik rekaan AI dan klaim tanpa bukti di seluruh permukaan termasuk arsip, metadata dan navigasi. Jabatan serta tanggal situs menjadi acuan. Jangan ubah PDF. Pertahankan desain, kepemilikan tunggal FAZCH, Product Designer & AI-Assisted Developer, Pre-launch dan batas checkout. Gambar sosial baru ditunda hingga persiapan rilis. Tanpa merge atau perubahan produksi.

## 16. Final Run — Rancangan dan checklist

Audit saja pada portfolio-refresh 53a7fcd. Ketentuan Run 1–3 tetap berlaku. Tidak ada izin implementasi, perubahan PDF atau aset, merge, publikasi atau deploy. Seluruh langkah berikut berupa usulan.

### 16.1 · Req 45 — Sinkronisasi CV dan ATS

- [ ] Satu kolom dengan urutan identitas profesional, ringkasan, kompetensi, pengalaman, proyek dan pendidikan. Simpan kontak sebagai teks. Hindari tabel tata letak, ikon tunggal, pemenggalan kata dan elemen penting di header.

### 16.2 · Req 46 — Preview sosial

- [ ] Usulan gambar 1200×630, latar #141414, tulisan #dedede, aksen #c2a8ff, margin 72 px, identitas kiri dan potret berizin kanan. Pertahankan /about.png saat audit.

### 16.3 · Req 47 — Uji pemahaman recruiter

- [ ] Mulai dari Home tanpa petunjuk. Catat jawaban spontan, waktu dan hambatan. Jangan menyimpulkan data pengguna dari simulasi.

### 16.4 · Req 48 — QA kandidat rilis

- [ ] Pertahankan layout. Usulkan koreksi semantik About dan evaluasi bobot gambar secara terpisah. Bandingkan sebelum dan sesudah, ukur di jaringan representatif.

### 16.5 · Req 49 — Keputusan rilis dan pemulihan

- [ ] Pisahkan persetujuan implementasi, rilis dan pemulihan. Simpan referensi deployment dan SHA sebelum rilis. Tidak ada bypass proteksi, force push atau perubahan konfigurasi tersirat.

## Persetujuan Final Run Adam

Implementasi Req 45–49 disetujui hanya untuk Git Preview portfolio-refresh. CV Inggris satu kolom, PDF dan DOCX, dua cover Home, H1 About dan kartu sosial 1200×630. Contact menjadi bagian pertama /services dengan #contact tetap, tautan Explore freelance services ↓ menuju #services di bawahnya hanya bila layanan aktif. Pertahankan form, tautan penawaran, fokus dan reduced motion. Uji kedua flag. Uji manusia dan pelaksanaan rilis produksi tetap di luar izin.

## Dua revisi setelah e6e3647 — disetujui Adam

Hanya Req 45 dan 48 diperbarui. CV dua halaman mengikuti referensi asli sebelum Final Run, satu alur ATS, tujuh peran dan periode dari situs, tanpa metrik tak terbukti. Home FAZCH memakai artwork bersih dari Git, WebP 2400×1800 maksimal sasaran 400 KB tanpa bingkai atau penempatan khusus. Pertahankan studi kasus dan Credit Risk. Uji empat ukuran, dua ekstraktor, unduhan dan transfer. Hanya preview portfolio-refresh diizinkan.

## Req 50–52 • Final UI disetujui

Gunakan hero Credit Risk bersama untuk enam detail termasuk arsip, Quick Overview dan bukti ponsel FAZCH terpisah. Pertahankan Home, metadata dan navigasi. Ikon lokal dekoratif mengikuti semua nama Tools. Tombol chat memakai gelembung biru transparan, gerak singkat dan reduced motion tanpa mengubah fokus atau posisi. Uji empat viewport, keyboard, sentuh, performa dan build sebelum Git Preview saja.

### Final UI • sumber dan batas

- Detail memakai cover 3:2 bersama. Ekspor baru FAZCH berasal dari 1440catalog.png ditambah ruang putih 30 px atas dan bawah. Gunakan media standar untuk proyek berikutnya. Quick Overview menyusul metadata. Bukti 390pdp hadir di Solution.
- Empat belas SVG monokrom berasal dari simple-icons 11.15.0, sumber merek per berkas dalam brands.json paket QA. FigJam dari ikon navigasi https://www.figma.com/figjam/ dan Kiro dari https://kiro.dev/icon.svg. Fallback PNG berasal dari ikon aplikasi Orca.exe lokal dan favicon resmi CapCut lv_web-2.ico. Ikon dekoratif mengikuti label, tanpa unduhan eksternal.
- Animasi SVG chat berhenti dalam 4,6 detik, hanya untuk no-preference. Tombol, dialog, bidang input dan pemulihan fokus tetap dapat digunakan.

## Req 53 • Asisten portofolio, persetujuan Adam

Menggantikan warna Req 52. Pertahankan siluet, pakai token putih dan aksen situs, orb, salam dua baris, empat saran dan percakapan dengan input tetap. Panel desktop mengambang, ponsel mengikuti viewport visual dan safe area. Pertahankan mesin jawaban, tautan dan reset. Uji fokus, sentuh, keyboard, reduced motion serta tiga keadaan di empat ukuran. Hanya Git Preview.

Panel mengambang 414×670 maksimum pada desktop. Dialog modal melalui lebar 768 px agar navigasi bawah tidak menutup form. Orb dan gelembung memakai token white, violet dan wine. Animasi hanya pada no-preference. Riwayat terpisah dari sambutan, tautan hasil menuju /#work atau /about#skills. Jawaban tetap dari getAIResponse.

Req 53 lanjutan. Pertahankan panel putih dan token ungu. Gunakan cahaya latar lembut, lapisan gradien orb bergerak, kartu 2x2 adaptif, waktu sekunder dan satu indikator fokus form. Bedakan animasi menunggu, masuk, tekan dan kirim. Matikan gerak saat reduced motion. Gunakan mesin lokal dan tautan internal tetap.
