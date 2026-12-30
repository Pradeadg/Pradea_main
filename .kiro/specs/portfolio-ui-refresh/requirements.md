# Requirements Document — Portfolio UI Refresh (v2: Maria full reference)

> **Group 18 hanya memindahkan section.** Req 30 menggantikan keputusan Group 18 pada Req 24–29 yang bertentangan. Baseline UI/UX adalah main `c91f27f`.

> Simpan di: `.kiro/specs/portfolio-ui-refresh/requirements.md` (ganti v1)
> Referensi: mariajoaoabrantes.work (HTML + CSS yang di-upload) · Target: portfolio Adam Teja (Pradea), Next.js + Tailwind, single page.

## Introduction

Menerapkan **design system dan pola UI Maria secara penuh** (palet, font, token, layout, motion) ke portfolio Adam. **Konten, copy, dan karya tetap milik Adam**; yang dipinjam hanya sistem visual dan interaksinya.

### Legenda sumber (anti-halusinasi)

| Tag | Arti |
|-----|------|
| `[REF-CSS]` | Nilai terkonfirmasi dari CSS Maria yang di-upload |
| `[REF-HTML]` | Struktur terkonfirmasi dari HTML Maria |
| `[REF-INFER]` | Perilaku JS yang **tidak ada sumbernya**; disimpulkan dari CSS/HTML (mis. tilt, posisi blob, scroll-spy) |
| `[OWN]` | Terlihat di HTML website Adam |
| `[DECISION]` | Keputusan eksplisit Adam |
| `[DEFAULT]` | Asumsi, boleh dibalik |
| `[OPEN]` | Belum diketahui, butuh input |
| `[VERIFY]` | Sumber belum ada (CSS modul belum di-upload) |

### Keputusan yang sudah dikunci

- `[DECISION]` Referensi Maria dipakai **penuh**: palet wine + 4 aksen, Plus Jakarta Sans, token spacing/radius/motion. Palet amber-gold dan font lama Adam **digantikan**.
- `[DECISION]` Halaman utama tetap **single page** (anchor), **ditambah route case study `/work/[slug]`** (Option A, mengikuti pola case study Maria) tanpa modal pop-up pada Work card.
- `[DECISION]` Section **Services ditambahkan** dan harus mudah dihapus.
- `[DECISION]` Card Work **constructer.ai bukan proyek Adam** → tidak boleh tampil sebagai karya Adam.
- `[DECISION]` **Copy v2 & Truth Source**: LinkedIn final menjadi sumber kebenaran. **ZERO occurrences of `"Senior"`** di seluruh situs, chatbot, dan metadata. Tidak ada klaim metrik yang belum terbukti (SUS, CTR, 94.2%, dll.) di About, Experience, Workflow, maupun Chatbot.
- `[DECISION]` Setiap penyebutan `"7+ years"` wajib berpasangan dengan `"creative design"`. Fokus formal pada UI/UX & product design dimulai sejak `2024`. Identitas utama selalu **Product & UI/UX Designer**; spec-driven adalah workflow terkini.
- `[DECISION]` **Anvieo**: Co-founder & Product Designer (Core Dashboard, Simplified Registration & Onboarding, Dynamic UI, GARDA Chat UX — working alongside our engineering lead; jangan pernah menulis `"builds Anvieo with Next.js"`). Klaim `"two pilot partners"`, `"GT Wash"`, `"4+ hours/day"`, `"90%"`, `"Kompost ERP"`, `"ISO 27001 / SOC 2 / SLA 99.9%"`, dan tautan eksternal `anvieo.com` **DILARANG** tampil di mana pun. Confirmed managed-service pilot partner: **PT Pixel Perdana Jaya**. Macro stat terverifikasi: Indonesia MSMEs ~`64+ million` businesses / `>60%` national GDP (Kemenkop UKM). Pertahankan modul GARDA AI + pitch video untuk hackathon Digdaya x Bank Indonesia. Kemampuan `"design + build"` dibuktikan melalui proyek pribadi (portfolio, e-commerce, Pradea WB), bukan Anvieo.
- `[DECISION]` **Case Study Maria Rebuild (`/work/[slug]`, `/work/anvieo` & `/work/credit-risk-management`)**: Route `/work/[slug]` (termasuk `/work/anvieo` dengan 11 bagian terstruktur + frame `3:2` full-width, dan `/work/credit-risk-management` sebagai **`Concept Case Study · Self-Initiated`** (`In Exploration`) yang menggantikan `wealth-management` / `Fintech Nexus` dengan narasi `01–11` serta gambar UI & Decision Tree `3:2` full-width di `public/projects/credit-risk/`) direbuild mengikuti sistem visual Case Study Maria (`CaseStudyHero`, `CaseStudyLayout`, `TableOfContents`, `ResearchQuote`, `RevealSection`, `QuickServiceCta`, `prose`, `NextProject`), **menggantikan dan memensiunkan `WorkDetail.tsx` & `WorkDetail.module.css` lama**. Ketiga case study existing lainnya (`ngelola-document-platform`, `shin-touchless-ecosystem`, `creator-asset-marketplace`) tetap utuh dan berjalan mulus pada arsitektur baru ini. Aturan integritas Copy v2 (`lang="en"`, nol `"Senior"`, target kejelasan keputusan `~30s` dibingkai ketat sebagai **Design Goal** bukan hasil teruji, serta `09–10` jujur bahwa validasi dengan risk analyst adalah tahap berikutnya) wajib dipatuhi.

### Di luar scope
- Route baru selain `/work/[slug]`, halaman 404/Privacy.
- Awwwards ribbon (penghargaan milik Maria), Cookie banner, Lightbox, FAQ, Testimonials, Cal embed `[DEFAULT]`.
- Menyalin teks, gambar, video, atau branding Maria.

### Modul CSS Maria yang belum ada (nilainya `[VERIFY]`)
`HeroTitle`, `ParticleText`, `HeroCanvas`, `PrinciplesStack`. Perilaku keempatnya hanya dari HTML + inline style.

---

## Requirements

### Requirement 1 — Integritas konten  `P0`  `[DECISION]` `[OWN]`

**User Story:** Sebagai pelamar kerja, saya ingin semua konten benar-benar karya saya.

#### Acceptance Criteria
1. WHEN data Work dimuat THEN sistem SHALL membaca dari file data bertipe dengan field `verified: boolean`.
2. WHEN `verified` = `false` THEN card SHALL TIDAK dirender di production.
3. THE card "constructer.ai" SHALL dihapus atau `verified: false`.
4. THE halaman SHALL TIDAK memuat teks sisa tool/AI, termasuk "I'll read the conflict in the file…" di Philosophy `[OWN]`.
5. THE angka pengalaman ("6+ Years", "7-year", "2+ years", "2018 — Present", "2020 — Present") SHALL berasal dari satu sumber data. Nilai kanonik `[OPEN]`.
6. THE `wealth-management` (`Fintech Nexus`) card SHALL digantikan oleh `credit-risk-management` (`Credit Risk Management Dashboard`, `verified: true`, `caseStudyHref: "/work/credit-risk-management"`), berlabel eksplisit **`Concept Case Study · Self-Initiated`** (`In Exploration`), bersama `anvieo`, `ngelola-document-platform`, `shin-touchless-ecosystem`, dan `creator-asset-marketplace`.

### Requirement 2 — Design tokens  `P0`  `[REF-CSS]` `[DECISION]`

**User Story:** Sebagai developer, saya ingin satu sumber token supaya seluruh UI konsisten dengan referensi.

#### Acceptance Criteria
1. THE sistem SHALL mendefinisikan token Maria di `:root`: skala `wine-1…12` (`#141414` → `#dedede`), aksen `yellow`, `blue`, `green`, `violet` (masing-masing 1…12), alias `surface-*`, `text-default-*`, `accent-*`.
2. THE sistem SHALL mendefinisikan token tipografi (`--text-2xs…5xl`, `--leading-*`, `--tracking-*`, `--weight-*`), spacing (`--space-1…40`, `--space-section: 105px`), radius (`xs 4 … 2xl 40, full`), z-index, measure, easing, dan durasi.
3. THE font SHALL **Plus Jakarta Sans** bobot 300–700 via `next/font`, dengan fallback metrik (`Plus Jakarta Sans Fallback`: Arial, `size-adjust 104.98%`), diekspos sebagai `--font-sans`.
4. THE token lama Adam (`surface-canvas`, `surface-card`, `surface-hover`, `border-subtle`, `text-text-primary`, `accent-gold`) SHALL dijadikan **alias** ke token baru agar section lama tidak rusak selama migrasi `[DEFAULT]`.
5. THE komponen SHALL TIDAK hardcode hex; semua warna lewat token.
6. THE token SHALL dipetakan ke theme Tailwind (versi Tailwind `[VERIFY]`).

### Requirement 3 — Base styles global  `P0`  `[REF-CSS]`

#### Acceptance Criteria
1. THE `html` SHALL punya `overflow-x: hidden`, `max-width: 100vw`, background `--color-surface`, dan `overscroll-behavior-y: none` pada `(pointer: fine)`.
2. THE `::selection` SHALL berlatar `text-default-12` dan teks `surface`.
3. THE `:focus-visible` SHALL `outline: 2px solid text-default-12; outline-offset: 3px`.
4. THE `.skip-link` SHALL tersembunyi di atas layar dan muncul saat fokus; `.sr-only` standar tersedia.
5. WHEN `(hover: none)` THEN `a:active, button:active` SHALL `filter: brightness(.9)`.
6. WHEN `prefers-reduced-motion: reduce` THEN semua `transition-duration` dan `animation-duration` SHALL `0.01ms` dan animasi berulang 1×.
7. THE `.container` SHALL `max-width 1280px`, padding horizontal **52px**, **32px** pada `≤978px`, **20px** pada `≤480px`.

   Verifikasi setelah Group 19: `.container` umum berukuran `min(lebar viewport, 1280px)` pada border box dan terpusat dengan margin kiri dan kanan sama. Padding dihitung di dalam border box. Padding lokal Hero mengikuti Req 9.1 dan breakpoint mobile yang berlaku. Aturan ukuran cover, gambar, grid dan kolom internal tetap mengikuti spesifikasi komponennya.
8. THE `.eyebrow` SHALL 12px, bold, tracking `.14em`, uppercase, warna `surface-9`.

### Requirement 4 — Irama section  `P0`  `[REF-CSS]`

#### Acceptance Criteria
1. THE section Home SHALL berpadding `210px 0 105px` (desktop) dan `80px 0` pada `≤768px` `[REF-CSS]`.
2. THE label section (`eyebrow`) SHALL berjarak bawah `80px` `[REF-CSS]`.
3. THE `.scroll-layer` SHALL `z-index: 1` dengan background `surface` dan membungkus `<main>`.

### Requirement 5 — ScrollReveal  `P0`  `[REF-CSS]`

**User Story:** Sebagai pengunjung, saya ingin konten muncul halus saat di-scroll.

#### Acceptance Criteria
1. WHEN elemen masuk viewport THEN sistem SHALL mengubah `opacity 0→1` dan `translateY(56px)→0`, `0.9s`, `cubic-bezier(.16,1,.3,1)`, sekali jalan.
2. THE varian `slow` SHALL `1.2s`; varian `fromLeft/fromRight` SHALL `translateX(∓40px)`.
3. THE delay `d1…d4` SHALL `0.15s, 0.2s, 0.3s, 0.5s`; pada varian `slow`: `d1 .15s, d2 .3s, d3 .5s`.
4. WHEN `≤768px` THEN jarak SHALL `24px` (default) / `28px` (slow) / `24px` (samping).
5. WHEN `body[data-fast-entry]` THEN durasi SHALL `0.2s` dan delay `0`.
6. WHEN reduced-motion THEN elemen SHALL langsung tampil tanpa transisi.
7. THE threshold observer `[REF-INFER]` `[DEFAULT]`: ±0.15.

### Requirement 6 — Button system dan SmartBtn  `P0`  `[REF-CSS]`

#### Acceptance Criteria
1. THE `.btn` SHALL pill (`radius-full`), semibold, tracking `.01em`; ukuran `sm 40px`, `md 44px`, `lg 48px` (tinggi), padding `16/20/28px`.
2. THE varian `solid` SHALL bg `surface-12`, teks `surface`, `--btn-blob-color: surface-11`; varian `soft` SHALL bg `surface-2`, teks `text-12`, blob `surface-3`.
3. THE `.btn-icon` SHALL lebar `0` lalu `1em` saat hover (`.3s`, `cubic-bezier(.34,1.56,.64,1)`), dan selalu terlihat pada `≤768px`.
4. THE `SmartBtn` SHALL punya `content` (z-index 1) dan `blob` lingkaran absolut `aria-hidden`, `translate(-50%,-50%) scale(0)`, transisi `.5s` ease-out-expo, warna `--btn-blob-color`.
5. WHEN pointer masuk THEN blob SHALL muncul dari titik masuk dan membesar menutupi tombol `[REF-INFER]`.
6. WHEN `(hover: none)` THEN blob SHALL `display: none`.
7. THE `.tag` SHALL 12px, semibold, tracking `.06em`, uppercase, `text-default-10`, dengan pemisah " — " antar tag.

### Requirement 7 — Navbar desktop (floating pill)  `P0`  `[REF-CSS]` `[REF-HTML]`

**User Story:** Sebagai pengunjung desktop, saya ingin navigasi melayang yang ringan dan tahu saya di section mana.

#### Acceptance Criteria
1. THE nav SHALL `position: fixed; top: 20px; left: 50%; translateX(-50%)`, lebar `min(var(--nav-w), 100% - 40px)` dengan `--nav-w: 860px`, `min-width: 600px`, tinggi `60px`, `radius-full`, padding `0 12px 0 16px`, z-index `10050`.
2. THE `--nav-w` SHALL didaftarkan lewat `@property` bertipe `<length>` agar lebar bisa dianimasikan.
3. WHEN halaman belum di-scroll THEN nav SHALL transparan tanpa border; WHEN di-scroll THEN nav SHALL `background: color-mix(wine-2 70%, transparent)`, `backdrop-filter: blur(20px)`, border `surface-3`, `--nav-w: 720px`, padding kanan `8px`.
4. THE ambang scroll `[REF-INFER]` `[DEFAULT]`: > 8px.
5. THE logo SHALL berisi nama ditulis **dua baris** (`nameRow` ×2) dalam `nameClip` (tinggi 20px, overflow hidden); WHEN hover THEN `nameSlot` SHALL `translateY(-20px)` (`.3s`, `cubic-bezier(.76,0,.24,1)`).
6. WHEN nav `scrolled` THEN huruf `drop` SHALL runtuh (`max-width 0`, opacity 0) sehingga nama menyusut jadi **inisial**.
7. THE link menu SHALL di tengah (`left:50%`), gap `6px`, 16px medium, tinggi `44px`, padding `0 14px`, `radius-full`; WHEN hover THEN `slot` SHALL `translateY(-44px)` (dua span 44px) dan warna `text-default-10`.
8. THE link aktif SHALL berwarna `yellow-9`.
9. THE CTA "Contact" SHALL `SmartBtn md solid`, blob `violet-9`, panah bergeser `3px` saat hover.
10. WHEN `769–1024px` THEN `top` SHALL `16px`.
11. THE daftar link: `Work`, `About`, `Approach`, `Services` (kondisional), `Contact` mengikuti ritme section halaman `[DECISION]`. Aktif ditentukan scroll-spy (single page) `[REF-INFER]`.

### Requirement 8 — Navbar mobile (bottom pill)  `P0`  `[REF-CSS]`

#### Acceptance Criteria
1. WHEN `≤768px` portrait atau `≤599px` THEN nav SHALL pindah ke bawah: `top: auto; bottom: calc(20px + safe-area)`, `flex-direction: column-reverse`, lebar `min(400px, 100% - 40px)`, `radius-xl`, border `surface-3`, blur `20px`, tinggi `auto`, `overflow: hidden`.
2. THE header SHALL tinggi `52px`, padding `0 8px 0 20px`, berisi logo (14px), **page label**, dan tombol caret `44×44` dengan `aria-controls`, `aria-expanded`, `aria-label`.
3. THE page label SHALL tersembunyi di desktop; di mobile berisi nama section aktif dengan animasi masuk/keluar (`translateX ±8px`) dan SHALL menghilang saat menu terbuka.
4. WHEN menu dibuka THEN `mobileMenu` SHALL `max-height 0 → 300px` (`.2s`), caret SHALL berputar 180°, link SHALL rata kanan, padding `16px 28px`, aktif `yellow-9`.
5. THE menu tertutup SHALL `aria-hidden="true"` dan `inert`.
6. THE `mobileBar` terpisah SHALL **tidak dibuat** (di CSS Maria tidak pernah ditampilkan) `[REF-CSS]`.

### Requirement 9 — Hero  `P0`  `[REF-CSS]` `[REF-HTML]` `[OWN]`

**User Story:** Sebagai pengunjung, saya ingin kesan pertama yang kuat.

#### Acceptance Criteria
1. THE hero SHALL `min-height: 100dvh`, padding `clamp(88px, 11vw, 140px) 0 clamp(48px, 6vw, 80px)`, `align-items: center`, container berpadding `26px` kiri-kanan agar status chip (`Open to remote Product & UI/UX roles`), eyebrow (`Co-founder, Anvieo · Bogor, Indonesia`), headline (`From user research to shipped products.`), body copy, 3 CTA (`View Selected Work`, `Get in Touch`, `Download CV` → `/Adam_Teja_CV_2026.pdf`), dan location line (`Bogor, Indonesia · GMT+7`) tampil utuh above-the-fold di `1366x768` dan `1440x900` tanpa terpotong `[DECISION]`.
2. THE eyebrow SHALL berisi dua bagian: bagian 1 (`Co-founder, Anvieo`) berwarna `violet-9`, bagian 2 (`Bogor, Indonesia`) `yellow-9`, dipisah "·", jarak bawah `36px`, animasi `fadeUp` (`14px`, `.5s`, delay `.15s`) `[DECISION]`.
3. THE headline SHALL `clamp(52px,6.8vw,88px)`, weight 500, line-height `.9`, tracking `-.05em`, warna `text-12`, jarak bawah `40px`, dengan teks `"From user research to shipped products."` (tanpa nama di `<h1>`) serta mengekspos **satu teks bersih** di DOM (`aria-label` pada `<h1>` atau `.sr-only` tunggal + `aria-hidden="true"` pada span animasi) agar screen reader dan crawler tidak membaca huruf terpisah atau baris duplikat `[DECISION]`.
4. THE sub SHALL 24px, line-height `1.65`, `max-width 44ch`, weight 400, reveal per kata (dengan satu teks bersih di DOM), berisi: `"I’m a Product & UI/UX Designer with 7+ years in creative design and a focus on UI/UX since 2024. I design in Figma and build with Next.js, Tailwind CSS, and Supabase, so handoff stays clean."` `[DECISION]`.
5. WHEN `≤768px` THEN `min-height: auto`, headline `13vw` line-height 1 (span baris jadi `inline`), sub `clamp(18px,6vw,24px)` lebar penuh.
6. THE teks headline/sub SHALL mengikuti Copy v2 `[DECISION]`.
7. WHEN reduced-motion THEN eyebrow SHALL tampil tanpa animasi.

### Requirement 10 — ParticleText  `P1`  `[REF-HTML]` `[VERIFY]`

#### Acceptance Criteria
1. THE satu kata headline SHALL dirender sebagai partikel di canvas; wrapper `overflow: visible`, canvas offset `-32px` tiap sisi, `pointer-events: auto` `[REF-HTML]`.
2. THE kata sumber SHALL tetap di DOM (`sourceText`) dengan struktur aksesibel (`aria-hidden` bila `<h1>` memakai `.sr-only` tunggal atau `aria-label` tunggal).
3. WHEN pointer mendekat THEN partikel SHALL terdorong lalu kembali `[REF-INFER]`.
4. IF reduced-motion atau canvas gagal THEN teks biasa SHALL tampil.
5. WHEN canvas offscreen THEN animasi SHALL dijeda.
6. THE kata terpilih: `"shipped"` (menggantikan `"Precision"`) `[DECISION]`.

### Requirement 11 — Proof bar (marquee)  `P0`  `[REF-CSS]` `[OWN]`

#### Acceptance Criteria
1. THE strip SHALL berpadding `20px 0`, `overflow hidden`, dengan `mask-image` gradien tepi (`100px` transparan → `200px` penuh).
2. THE track SHALL `width: max-content`, animasi `ticker` `translateX(0 → -50%)`, `55s linear infinite`; item diduplikasi 2×.
3. WHEN `(hover: hover)` dan hover THEN animasi SHALL pause.
4. THE item SHALL 14px medium, `text-default-10`, padding `0 48px`, `border-right: 1px solid wine-4` (item terakhir tanpa).
5. WHEN `≤768px` THEN padding strip `80px 20px`, mask `20px`, item padding `0 20px`, font `clamp(12px,3.2vw,16px)`.
6. THE track SHALL `aria-hidden`; `<ul class="sr-only">` berisi item asli.
7. WHEN reduced-motion THEN track SHALL `flex-wrap: wrap; width: auto` tanpa animasi.
8. THE isi item SHALL 12 item Copy v2: `Product Design`, `UI/UX Design`, `User Research`, `Wireframing`, `Prototyping`, `Design Systems`, `Figma`, `Responsive Web Design`, `Accessibility`, `Next.js`, `Supabase`, `Spec-Driven Development` `[DECISION]`.

### Requirement 12 — Work list  `P0`  `[REF-CSS]` `[OWN]`

**User Story:** Sebagai recruiter, saya ingin melihat proyek unggulan dan hasilnya satu per satu.

#### Acceptance Criteria
1. THE daftar SHALL **kolom vertikal** (`flex-direction: column`, gap `64px`), tiap card full-width, di bawah label `eyebrow`. Filter tab dan carousel lama **dihapus** `[DEFAULT]`.
2. THE media SHALL rasio `16/9`, `radius-md`, background `surface-2`, `overflow hidden`; WHEN `≤480px` THEN rasio `372/360`.
3. THE media SHALL berupa mockup HTML Adam / gambar / video `[OWN]`; slot video punya varian mobile & desktop `[REF-HTML]`.
4. WHEN `(hover: hover) and (pointer: fine)` dan link di-hover THEN link SHALL `translateY(-4px) scale(1.015)` (`.3s`, `ease-in-out`) dan media SHALL `scale(1.08)` (`.5s`, ease-out-expo).
5. THE body SHALL berpadding `24px 0 32px`; tag `gap 4px`, warna `accent-4`.
6. THE judul SHALL 24px medium, tracking `-.02em`, line-height `1.5`, `text-12`.
7. THE suffix outcome SHALL `inline-block`, tinggi `1.4em`, `overflow hidden`; teks di `slot` SHALL `translateY(100%) → 0` saat link di-hover (`.3s`, `cubic-bezier(.76,0,.24,1)`), diimplementasi dengan `:has()` atau state.
8. THE warna suffix SHALL bergilir per urutan card: 1 `yellow-9`, 2 `violet-9`, 3 `green-9`, 4 `blue-9`.
9. WHEN `≤768px` THEN judul `clamp(16px,4.5vw,24px)`, suffix SHALL inline statis tanpa transisi, padding body `24px 0`, tag ke-4+ disembunyikan `[REF-CSS]`.
10. `[DECISION]` (Option A) SETIAP card Work terverifikasi SHALL memiliki `caseStudyHref: "/work/<slug>"`, dirender sebagai link `<a>` ke route `/work/[slug]` (tanpa pop-up `ProjectModal` di `#work`), dan route `/work/[slug]` SHALL menggunakan arsitektur Case Study Maria (Requirement 23) dengan data proyek Adam (`work.ts`), HTML mockup preview (`AnvieoProductMockups` untuk Anvieo), serta tautan kembali ke `/#work` (dengan `generateStaticParams`).
11. THE `aria-label` link SHALL `View case study: {judul}`.
12. THE item `anvieo` (`slug: "anvieo"`, `verified: true`, `featured: true`) SHALL tampil bersama 4 card existing yang tetap dipertahankan, dengan aset resmi di `public/projects/anvieo/` (`anvieo-mark-light.png`, `anvieo-mark-dark.png`, `anvieo-msme-couple.png`) dan `alt` deskriptif.

### Requirement 13 — WorkCursor  `P1`  `[REF-CSS]`

#### Acceptance Criteria
1. THE pill SHALL `position: fixed; top:0; left:0`, z-index `9000`, `will-change: transform`, 12px semibold uppercase tracking `.06em`, padding `8px 16px`, `radius-full`, `pointer-events: none`, `aria-hidden`.
2. THE pill SHALL `opacity 0 → 1` (`.15s`) saat pointer di area media; posisi mengikuti pointer `[REF-INFER]`.
3. THE `data-palette` SHALL: yellow (`bg yellow-9`, teks `yellow-4`), violet (`violet-10`/`violet-6`), green (`green-10`/`green-6`), blue (`blue-10`/`blue-6`), mengikuti warna card aktif.
4. WHEN `(hover: none)` THEN pill SHALL `display: none`.
5. THE teks pill "View case study" SHALL aktif pada seluruh card Work terverifikasi yang mengarah ke `/work/[slug]` `[DECISION]`.

### Requirement 14 — PrinciplesStack (Philosophy)  `P0`  `[REF-HTML]` `[VERIFY]`

#### Acceptance Criteria
1. THE section SHALL memakai 4 Design Approach Pillar Copy v2 (`01 Research-led`, `02 Systems thinking`, `03 Buildable by default`, `04 Clear and inclusive`) dengan eyebrow `"Design Approach"`, heading `"How I design"`, dan closing note `"AI speeds up research and first drafts. I review and refine every stage by hand."` `[DECISION]`.
2. THE container SHALL punya CSS var `--card-count: 4` `[REF-HTML]`.
3. THE header sticky SHALL berisi label dan counter (`0` + digit dinamis `1→4`); digit berganti dengan animasi opacity/translate `[REF-HTML]`.
4. THE card SHALL tertumpuk dengan z-index naik 1→4; card yang tertimpa SHALL `scale` turun `[REF-HTML]`; nilai akhir `[DEFAULT]` ±0.92.
5. THE judul card SHALL animasi per huruf (kata `inline-block nowrap`, huruf `inline-block`) `[REF-HTML]`.
6. THE styling visual card (warna, radius, padding) `[VERIFY]`; `[DEFAULT]` memakai card pola `approachCard` (Requirement 17).
7. THE blok Current Workflow (`ArchSection`, 5 langkah `01–05`) SHALL berada di bawahnya `[DECISION]`.
8. WHEN reduced-motion THEN card SHALL statis.

### Requirement 15 — Services (baru, removable)  `P0`  `[DECISION]` `[REF-CSS]` `[OWN]`

**User Story:** Sebagai calon klien, saya ingin tahu layanan freelance yang tersedia di samping peran penuh waktu/remote.

#### Acceptance Criteria
1. THE section SHALL setelah Philosophy dan sebelum Contact, dengan eyebrow `"Also available for freelance"`, padding yang nyaman dan kompak (lebih ringkas dari Work) `[DECISION]`.
2. THE grid SHALL `gap 32px`, `repeat(auto-fit, minmax(min(390px,100%),1fr))` (mobile gap `24px`).
3. THE card SHALL `radius-lg (20px)`, padding kompak (`36px`–`40px`), `box-shadow: #0000002e 1px 5px 40px 0`, `isolation: isolate`, tinggi 100%, lebih ringkas daripada card Work `[DECISION]`.
4. THE card 1 SHALL bg `violet-9`, judul `violet-1`, label `violet-4`, teks kanan `violet-1`; card 2 SHALL bg `yellow-9`, judul `yellow-1`, label `yellow-4`, teks `yellow-1`.
5. THE struktur SHALL: label nama layanan (12px bold `.14em` uppercase) → judul → deskripsi Copy v2 → tombol "Learn more" (`margin-top: auto`).
6. THE tombol SHALL: card 1 bg `violet-11`, teks `violet-2`, blob `violet-10`; card 2 bg `yellow-6`, teks `yellow-2`, blob `yellow-7`.
7. THE ::before SHALL **border glow**: padding `1px`, mask border (`mask-composite: exclude`), `radial-gradient(ellipse 100% 100% at var(--bx) var(--by), card-glow 90% → 55% @35% → 8% @60% → transparent @75%)`, `opacity 0`; WHEN `(pointer: fine)` hover THEN `opacity .55` (`.3s`). `--bx/--by` diisi dari pointer `[REF-INFER]`; `--color-card-glow: yellow-9`.
8. WHEN `≤768px` THEN ::before SHALL selalu `opacity 1` berbentuk **conic-gradient** yang berputar via `--border-angle` (`@property <angle>`), `12s linear infinite`, padding `1.5px`; card 2 delay `-6s`. Reduced-motion → `--border-angle: 120deg` statis.
9. THE tilt `perspective(900px) rotateX/rotateY` dan overlay glow `.35s` SHALL ditambahkan di desktop `[REF-HTML]` `[REF-INFER]`.
10. THE variabel `--blob-*` di HTML Maria tidak dipakai di CSS yang tersedia → SHALL tidak diimplementasikan `[VERIFY]`.
11. THE konten: card 1 `"Product & UI/UX Design"`, card 2 `"Brand & Graphic Design"` dengan deskripsi Copy v2; baris audiens tidak dirender `[DECISION]`.
12. WHEN "Learn more" diklik THEN halaman SHALL scroll ke `#contact` dan memilih opsi layanan form yang sesuai (`Product Design (Web App / SaaS)` atau `Brand Identity`) `[DECISION]`.

### Requirement 16 — Footer  `P0`  `[REF-CSS]` `[OWN]`

Req 32 menggantikan posisi, warna, crop/fade, dan padding bawah wordmark pada 16.1 dan 16.4. Ketentuan konten serta tautan footer tetap berlaku.

#### Acceptance Criteria
1. THE footer SHALL bg `surface`, padding `48px 0 120px`; wordmark besar SHALL `"Adam Teja Diwangsa."`, bold, lh `.9`, warna `text-default-8`, dalam wrapper `overflow hidden`, reveal per kata (`wordClip`).
2. THE tagline SHALL `"Adam Teja Diwangsa · Product & UI/UX Designer"` + `Bogor, Indonesia`; nav berisi `Work`, `About`, `Skills`, `Experience`, `Services` (bila aktif), `Contact`; pembagi `1px solid wine-3`; baris bawah `space-between`, gap 16, wrap, padding atas `48px`.
3. THE copyright (`© 2026 Adam Teja Diwangsa. All rights reserved.`) dan `Back to Top ↑` SHALL 14px, `text-default-10`, hover `text-default-12`.
4. WHEN `≤768px` THEN nama wrap responsif, padding bawah `clamp(120px,20vh,180px)`, link jadi kolom gap `16px`.
5. THE konten SHALL milik Adam (nama lengkap `Adam Teja Diwangsa`, lokasi `Bogor, Indonesia`, nav, Back to Top, copyright) `[DECISION]`; link Services ditambah bila aktif.
6. THE link Privacy/Cookie Preferences `[DEFAULT]` tidak dibuat.

### Requirement 17 — Migrasi section lama ke design system (Copy v2)  `P1`  `[REF-CSS]` `[OWN]` `[DECISION]`

**User Story:** Sebagai pengunjung, saya ingin seluruh halaman terasa satu sistem dengan copy yang akurat dan terverifikasi LinkedIn.

#### Acceptance Criteria
1. THE section About, Skills, Experience, Education/Credentials, dan Contact SHALL memakai token, font, container, irama section, dan ScrollReveal yang sama dengan konten Copy v2.
2. **About:** layout dua kolom teks + foto (`aboutGrid`: teks `1fr`, foto `280px`), potret studio baru `public/about.png` di dalam frame `4/5` berlatar gelap `surface-2`/`surface-3` + `object-cover object-top`, `alt="Adam Teja Diwangsa, Product & UI/UX Designer based in Bogor, Indonesia"`. Eyebrow `"About"`, heading `"I turn messy problems into clear, usable products."`, 4 stats LinkedIn-verified (`7+` Years in creative design, `80+` Projects delivered, `100+` Social media assets, `150+` Assets per month), closing CTA `"Open to full-time or remote roles. Let’s talk."` + `"Let’s Connect"` & `"Resume / CV"`.
3. **Skills:** Eyebrow `"Skills"`, heading `"What I do, and what I build with"`, intro `"Seven years in creative design, with a focus on UI/UX and product design since 2024."`, 4 grup pill (`Product & UX`, `UI & Design Systems`, `Build & AI Workflow`, serta `Graphic & Brand` lebih ringkas/sekunder) tanpa persentase, menghapus istilah terlarang (`Token Architecture`, `Kinetic Micro-Interactions`, `Digital Product Architecture`, `Design Systems Engineering`). Primary Tool Stack (`Tools I use` / `Design, build, and AI workflow.`) menampilkan Design & Research, Build & Cloud, AI & Spec-Driven, baris ringkas Brand & Motion, Also explored, Earlier tools, serta tag `"Daily"` pada `Figma`, `FigJam`, `Notion`, `Next.js`, `TypeScript`, `Supabase`, `AWS Kiro`.
4. **Experience & Credentials:** Experience menampilkan 7 posisi terverifikasi LinkedIn (`2018 — Present`, heading `"7+ years in creative design"`, tanpa klaim `"two pilot partners"`, dengan GARDA AI + pitch video Digdaya x Bank Indonesia). Education/Credentials memakai heading `"Formal training in UI/UX, plus recent work in AI-assisted and front-end development"`, label `"Credentials"` (bukan `"Verified Credentials"` / `"Mastered Competencies"`), memuat Rakamin Academy (Runner-Up Best Final Project Team, Capstone: Ngelola), Digdaya x Hackathon (Practitioner & Essential Training), Dicoding Design & Product (UX Design Basics, Project Management Basics), Dicoding Build & AI (Spec-Driven Development with Kiro, Front-End Web Development Fundamentals, Generative AI Fundamentals, Deep Learning Fundamentals), SMK Amaliah 1, tautan verifikasi hanya jika URL asli ada di PDF, serta tautan bawah `"View all credentials on LinkedIn"`.
5. **Contact:** Eyebrow `"Contact"`, heading `"Open to remote Product & UI/UX roles."`, subheading Copy v2, Email `pradea.dg@gmail.com` (Copy), WhatsApp, LinkedIn `https://www.linkedin.com/in/adamtejadiwangsa`, Behance `https://www.behance.net/adamtejadiwangsa`, `Bogor, West Java, Indonesia · GMT+7`. Form `"Send a message"`: `Name / Company *`, `Email *`, `I’m reaching out about *` (`Full-time / Contract role` pertama + opsi freelance), **field `Budget (optional)` kondisional** hanya muncul saat opsi freelance dipilih, `Message *` placeholder `"Tell me about the role or project"`, submit `"Send via WhatsApp"`, helper `"This opens WhatsApp with your message prefilled."` Menghapus `"serialize"`, `"parameters"`, `"Initiate Collaboration"`, `"Enterprise System"`, serta nol `href="#"` atau kosong.
6. THE fungsi WhatsApp dan copy email tetap berjalan dan teruji `[DECISION]`.

### Requirement 18 — Smooth scroll  `P1`  `[REF-HTML]` `[OWN]`

#### Acceptance Criteria
1. THE Lenis SHALL aktif (`<html class="lenis">`) `[REF-HTML]`; class `scroll-smooth` SHALL dilepas `[OWN]`.
2. WHEN link anchor diklik THEN scroll SHALL via Lenis dengan offset tinggi nav.
3. WHEN reduced-motion THEN Lenis SHALL nonaktif.

### Requirement 19 — Opsional (P2)  `[REF-CSS]` `[DEFAULT]`

1. **Current Workflow (`ArchSection`)** memakai pola `ArchSection` untuk **5 langkah (`01–05`)**: `Discover`, `Specify`, `Design`, `Build`, `Review & Ship`, dengan eyebrow `"Current Workflow"`, H2 `"Spec-Driven Product Workflow"`, sub-headline `"How I take a product from idea to shipped, with AI agents doing the building and me reviewing every step."`, kalimat jujur `"I recently moved to a spec-first workflow, and this portfolio was built with it."`, dan penutup `"Spec first. Agent-built. Human-reviewed."` (tanpa klaim Maze/WCAG di fase mana pun). SVG lengkung 1440×406 dengan 5 titik menyala pada lengkung `[DECISION]`.
2. **LoadingScreen**: overlay `z 100000`, bg `surface-2`, nama 20px semibold `.06em` di tengah.
3. **Grain**: pakai `noise-overlay` lama; warna acuan Maria `--color-canvas-grain-rgb: 150,125,105` `[DEFAULT]`.
4. **AboutBioScroll**: bio scroll-driven `400vh` (mobile `600vh`) dengan jarak transisi atas yang diperkecil dari split `About` (sementara section Home normal tetap memakai Req 4.1 `210px 0 105px`). `.bioParagraph` memakai `max-width: 75%; margin: 0; text-align: left;` di desktop (`100%` di `≤768px`) sejajar tepi kiri `.container`. Memuat **3 paragraf naratif Copy v2** (origin & transisi ke tech, pelatihan & workflow spec-driven, serta Anvieo tanpa klaim `"two pilot partners"`). `.bioInner` bertranslasi vertikal (`translateY`) proporsional terhadap scroll bersama highlight kata per kata dari `--color-wine-2` (`#1c1c1c`, idle) menuju `--color-text-default-12` (`#dedede`, aktif); di `prefers-reduced-motion` seluruh kata langsung `--color-text-default-12` tanpa translasi, dengan teks bersih `.sr-only`. Catat trade-off audit kontras statis bila span idle `--color-wine-2` terdeteksi tool otomatis.

### Requirement 20 — Responsif, a11y, performa  `P0`  `[REF-CSS]`

#### Acceptance Criteria
1. THE breakpoint SHALL: `≤480px`, `≤540px`, `≤768px`, `≤978px`, `≥769px` (+ `600px`, `1024px` untuk nav) beserta query `(hover: hover)`, `(hover: none)`, `(pointer: fine)`, `(pointer: coarse)`.
2. THE halaman SHALL benar di 375, 768, 978, dan 1440px.
3. THE semua animasi SHALL menghormati reduced-motion.
4. THE keyboard SHALL bisa memakai seluruh fungsi; fokus terlihat.
5. THE canvas/listener SHALL dijeda saat offscreen dan dilepas saat unmount.
6. THE Lighthouse Accessibility SHALL ≥ 95, CLS ≈ 0.
7. THE kontras warna SHALL dicek: Maria memiliki 11 isu kontras di CSS Overview (teks pudar `wine`) `[REF]` — jangan disalin buta.

### Requirement 21 — Mudah dihapus (Services)  `P0`  `[DECISION]`

#### Acceptance Criteria
1. THE jejak Services SHALL terkumpul: 1 komponen, 1 file data, 1 entri nav, 1 entri footer, 1 baris di `page.tsx`.
2. THE `design.md` SHALL memuat checklist penghapusan.
3. WHEN dihapus THEN build SHALL lolos tanpa anchor mati.

### Requirement 22 — Technical SEO, Metadata & AI Assistant (Copy v2)  `P0`  `[DECISION]`

#### Acceptance Criteria
1. THE `layout.tsx` SHALL memakai title tag `"Adam Teja Diwangsa | Product & UI/UX Designer, Bogor"` (~52 chars), meta description `"Product & UI/UX Designer from Bogor, Indonesia. Designs in Figma, builds with Next.js and Supabase. Co-founder of Anvieo. Open to remote roles."` (~143 chars), `lang="en"`, satu `<h1>` per halaman, `<h2>` per section, serta Open Graph (`og:title`, `og:description`, `og:locale = "en_US"`, `og:image:alt = "Adam Teja Diwangsa, Product & UI/UX Designer"`).
2. THE `layout.tsx` SHALL menyematkan JSON-LD schema `Person` dengan `name`, `alternateName`, `jobTitle`, `address`, `sameAs` (`linkedin.com/in/adamtejadiwangsa`, `behance.net/adamtejadiwangsa`), `worksFor` (`Anvieo`), dan `knowsAbout`.
3. THE `sitemap.ts` dan `robots.ts` SHALL tersedia dan menggunakan `NEXT_PUBLIC_SITE_URL` (default `http://localhost:3000` di staging lokal) secara konsisten bersama `metadataBase`, `canonical`, `og:url`, dan `og:image`.
4. THE `Adam Teja AI Assistant` (`"Portfolio guide"`) SHALL menggantikan copy lama di `RetroAIBot`, `AIChatModal`, dan `knowledgeBase.ts` dengan sapaan, quick prompts (`What is Adam’s background?`, `How does he work?`, `How can I contact him?`), dan footer (`Answers are based on this portfolio only.`) yang hanya merujuk fakta Copy v2 (tanpa metrik/persentase yang belum terbukti, tanpa `"Senior"`, tanpa `"two pilot partners"`, dan tanpa klaim Ngelola SUS/94.2% di chatbot). `RetroAIBot` SHALL dipasang secara global di `src/app/layout.tsx` (bukan per halaman) agar tersedia di `/` dan seluruh `/work/[slug]`, dan panel pesan di `AIChatModal` / `RetroAIBot` SHALL memakai `data-lenis-prevent`, `overflow-y: auto`, `overscroll-behavior: contain`, serta `min-height: 0` pada flex container agar gulir mousewheel dan trackpad berjalan mulus.

### Requirement 23 — Case Study Visual System (Maria Rebuild, Menggantikan `WorkDetail.tsx`)  `P0`  `[REF-CSS]` `[DECISION]`

**User Story:** Sebagai recruiter atau hiring manager, saya ingin membaca studi kasus `/work/anvieo` dan proyek lain dengan tipografi editorial, navigasi daftar isi sticky, kutipan riset, dan transisi antar proyek yang setara dengan sistem visual Maria.

#### Acceptance Criteria
1. THE komponen lama `WorkDetail.tsx` dan `WorkDetail.module.css` SHALL dipensiunkan/dihapus dan digantikan modul Case Study bergaya Maria: `CaseStudyHero`, `CaseStudyLayout`, `TableOfContents`, `Prose` (`prose-module`), `ResearchQuote`, `RevealSection`, `QuickServiceCta`, dan `NextProject`.
2. **CaseStudyHero (`page-module` `[REF-CSS]`):** SHALL memakai `.cover` dengan padding atas yang diturunkan ke `clamp(96px, 10vw, 132px)` (`padding: clamp(96px, 10vw, 132px) 0 calc(var(--space-28) + var(--space-2))`, mobile `var(--space-20) 0 var(--space-14)`), menempatkan `.coverContainer > .coverImg` (`width: 100%`, rasio **`3:2` landscape (`aspect-ratio: 3 / 2`)** pada desktop maupun mobile tanpa override `350/338`, `radius-md`, sejajar margin `.container`, bertanda target transisi `data-cover-img`) **di atas** `.heroGrid` (tepat di bawah `.backRow` `← Back to Selected Work`) agar visual sampul mendarat rapi di bawah navbar melayang dan menjadi target langsung `PageTransition`, lalu diikuti `.heroGrid` 2 kolom (`gap: var(--space-20)`, mobile 1 kolom `gap: var(--space-8)`), `.heroLeft` (`.tags` + `h1.title` `--text-2xl` / mobile `clamp(24px,5.5vw,28px)`), dan `.heroRight` (`.description` `--text-xl` + `.summary` `--measure-lg` + 2×2 `.meta` grid `gap: var(--space-12)`).
3. **CaseStudyLayout & TableOfContents (`TableOfContents-module` `[REF-CSS]`):** SHALL memakai `.article` (`padding: calc(var(--space-28) + var(--space-2)) 0 150px`), `.articleLayout` (`grid-template-columns: 180px 1fr; gap: var(--space-20)`), `.tocCol` (`position: sticky; top: 250px`, tersembunyi pada `≤768px`), serta `.toc` dengan scroll-spy aktif (`color: var(--project-accent); font-weight: var(--weight-semibold)`).
4. **Prose (`prose-module` `[REF-CSS]`):** Artikel studi kasus SHALL mengikuti tipografi editorial `prose` (`--text-lg`, `leading-loose`, `p`/`li` `max-width: var(--measure-body)`, `h2` uppercase tracking `widest` `margin: var(--space-16) 0 var(--space-8)`, `h4` `--text-lg` semibold, `blockquote` `--text-3xl` italic `leading-snug`, tabel dengan `surface-2` header), dengan penyesuaian kontras WCAG AA (`≥ 4.5:1`) menggantikan `text-default-8`/`9` bila diperlukan pada latar `#141414`/`#1c1c1c`.
5. **ResearchQuote (`ResearchQuote-module` `[REF-CSS]`):** Kutipan riset / Core Insight / Key Takeaway SHALL menggunakan card `surface-2`, `radius-sm`, `padding: var(--space-10)`, `margin: var(--space-10) 0`, teks `--text-lg` `text-default-11` `leading-relaxed`, dan atribusi `--text-sm` (memenuhi kontras WCAG AA).
6. **OutcomesStack, `3:2` Full-Width Frames & Structured `01–11` Case Studies (`/work/anvieo` & `/work/credit-risk-management`):**
   - Seluruh frame gambar di dalam `/work/[slug]` (baik `.coverImg` teratas di `CaseStudyHero` maupun seluruh frame gambar/placeholder di dalam artikel `CaseStudyLayout`) SHALL menggunakan rasio **`3:2` landscape (`aspect-ratio: 3 / 2`)** pada lebar penuh kolom konten / `.container` (`width: 100%`, tata letak 1 kolom agar sejajar margin kontainer). Kartu `#work` di `/` tetap `16:9`.
   - `/work/anvieo` SHALL merender seluruh 11 bagian terstruktur (`01 Overview` s.d. `11 Key Takeaway`) termasuk macro stat Kemenkop UKM (`64+ million` MSMEs, `>60%` GDP), Findings vs. Hypotheses, 4 Exploration tracks, 3 Design Decisions (Problem → Design Response), dual-track Solution, Current Status, dan Next Steps; proyek tanpa aset unggahan (seperti `anvieo`, `ngelola-document-platform`, `shin-touchless-ecosystem`, `creator-asset-marketplace`) tetap merender frame placeholder gambar **`3:2`** full-width bersih (`aspect-ratio: 3 / 2`, `width: 100%`, status `"No image"`), dan `AnvieoProductMockups` tetap dipensiunkan dari `/work/anvieo`.
   - `/work/credit-risk-management` (`Credit Risk Management Dashboard`, **`Concept Case Study · Self-Initiated`**, `In Exploration`) SHALL menggantikan `wealth-management` (`Fintech Nexus`) dan merender narasi `01–11` berbahasa Inggris (`lang="en"`): `01 Overview`, `02 Challenge` dengan target kejelasan keputusan `~30s` yang dibingkai ketat sebagai **Design Goal** (bukan hasil teruji), `03 Research` (3 kartu), `04 Core Insight` (`ResearchQuote`), `05 Findings vs. Hypotheses`, `06 Exploration` (4 kartu), `07 Design Decisions` (3 pasangan Problem → Design Response), `08 Solution` (Risk Score 0–100 dari 6 sumber, Confidence Threshold, 4-Quadrant Matrix, Explicit Automation Guardrails, Manual Review & Action Rules + wajib justifikasi override, Role Permission Matrix 4 peran, 5-Branch Decision Tree, 5-Level IA, serta gambar UI & Decision Tree nyata berasio **`3:2`** full-width dari `public/projects/credit-risk/` dengan `alt` deskriptif), `09 Current Status`, `10 Next Steps to Validate` (jujur bahwa validasi langsung dengan risk analyst dan uji keterbacaan `~30s` menyusul), serta `11 Key Takeaway` (`ResearchQuote`) — dengan nol kemunculan `"Senior"`.
   - Jarak vertikal di `CaseStudyLayout` / `Prose` (`.outcomesStack`, `.explorationGrid`, `.compareGrid`, `.decisionsList`, dan blok sebelum heading `h2`) SHALL memiliki `margin-bottom` / `margin-top` minimal `var(--space-16)` / `var(--space-20)` sehingga heading seperti `07 — DESIGN DECISIONS` tidak pernah berdesakan dengan kartu di atasnya.
7. **RevealSection, QuickServiceCta & NextProject (`RevealSection-module`, `QuickServiceCta-module`, `page-module` `[REF-CSS]`):** Bagian bawah artikel SHALL memakai `RevealSection` + `QuickServiceCta` (`"Discuss a similar project"`) yang menaut ke `/#contact` dengan gaya tombol solid kontras tinggi aktif (`surface-12` background, `surface` text, tanpa garis bawah tautan `.prose a`, blob pointer `--cta-blob-color: var(--color-violet-9)`, nonaktif di `hover: none`, fokus/hover jelas) dan `NextProject` (`.backSection`, `.projectNav` 2 kolom dengan `.projectNavThumb` `576/300` / `16/9` mobile, `.projectNavLabel`, `.projectNavTitle` `--text-2xl`, hover `opacity: 0.6`).
8. **PageTransition (`TransitionProvider` / `usePageTransition`, inspirasi `3d2wud318k1-9.js`):** Navigasi dari kartu `#work` → `/work/[slug]` dan `NextProject` → `/work/[next]` SHALL menangkap bounding rect, `backgroundColor`, dan `borderRadius` dari `[data-work-img]`, mengembangkannya secara mulus ke bounding box `.coverImg` teratas yang baru (di bawah `.backRow`, lebar penuh `.container`, rasio `3:2`, padding atas `clamp(96px, 10vw, 132px)`) sambil melakukan routing, serta mereset gulir ke atas `(0, 0)` (tersinkronisasi dengan `LenisProvider`) agar perpindahan antarproyek selalu mendarat di puncak halaman. WHEN `prefers-reduced-motion: reduce` aktif THEN navigasi SHALL berlangsung instan dan tetap mereset gulir ke `(0, 0)`.

---

## Fase screening HR — Group 18

| Requirement v2 | Ketentuan yang digantikan | Ketentuan aktif |
|---|---|---|
| Keputusan single-page pada Introduction dan batas route di “Di luar scope” | Semua konten utama di Home | Req 24, 26, 27. Portofolio menambah `/about` dan `/services`. |
| 4.1–4.2, 9.1, 9.5 | Dimensi, spasi, dan urutan elemen yang menghalangi target viewport atau memperpanjang scan | Req 24.1–24.3. Copy Hero yang disetujui dan aksesibilitas Req 9 tetap menjadi acuan. |
| 7.11, 8.3–8.4, 16.2, 16.5 | Menu single-page termasuk Approach, label hanya dari posisi scroll, dan tujuan anchor lama di footer | Req 28.1–28.4. Perilaku visual dan keyboard desktop/mobile tetap dipakai. |
| 11.1–11.8 | Proof bar wajib dirender sebagai marquee di Home | Req 24.4. Simpan konten proof bar dan gunakan Skills/Tool Stack sebagai rujukan publiknya. |
| 1.6, 12.7, 12.10, 12.12, O1 | Lima kartu sejajar di Home, suffix outcome wajib, dan mockup Anvieo wajib pada kartu | Req 25. Kurasi Home menjadi tiga, dengan lima proyek terverifikasi tetap tersedia sebagai studi kasus. |
| 14.1–14.8, 19.1 | Approach dan Current Workflow sebagai section panjang di Home dengan stack/diagram wajib | Req 26.3. Materi diringkas di About dan sumber aslinya dipertahankan. |
| 15.1, 15.12, 17.5–17.6, 21.1–21.3 | Services dan form di Home, target `#contact` lama untuk layanan, dan penghapusan berbasis satu komponen Home | Req 24.5, 27, 28.5. Form dan preselect berpindah ke Services dengan fallback saat fitur off. |
| 17.1–17.4, penempatan Home di 19.4 | Seluruh profil, skills, timeline lengkap, bio scroll-driven, dan kredensial berada dalam jalur utama Home | Req 24.4 dan 26. About membawa materi yang dipindah, termasuk timeline lengkap dan tautan kredensial yang sah. |
| 18.2, 23.7 | Scroll anchor diperlakukan sebagai satu halaman dan CTA studi kasus mengarah ke `/#contact` saat Services aktif | Req 28.5. Verifikasi posisi gulir setelah navigasi lintas route, dengan `/#contact` sebagai fallback saat fitur off. |
| 23.6 (kewajiban placeholder proyek tanpa aset) | Slot “No image” wajib dipublikasikan meski belum ada bukti visual | Req 25.3–25.4. Aset sah tetap memakai sistem frame studi kasus. Bagian tanpa aset dapat dirender sebagai teks. |

### Requirement 24 — Home untuk screening 10–30 detik `P0` `[DECISION]`

**User Story:** Sebagai recruiter, saya ingin mengenali role, relevansi pengalaman, pekerjaan unggulan, dan cara menghubungi Adam dalam sekali pindai.

1. Home menampilkan urutan utama Hero → Selected Work (tiga kartu) → ringkasan Experience → Contact recruiter → footer. Work muncul langsung setelah Hero, tanpa section tambahan di antaranya.
2. Pada viewport awal `375x812` (tanpa scroll, menu mobile tertutup), role **Product & UI/UX Designer**, headline/proposisi **“From user research to shipped products.”**, dan CTA primer **View Selected Work** terlihat dan dapat digunakan tanpa tertutup nav atau chatbot. `Download CV` mudah ditemukan dalam grup CTA Hero. Ambil screenshot viewport awal setelah halaman siap tanpa melakukan scroll. Pertahankan keterbacaan Hero desktop di `1366x768` dan `1440x900`.
3. Pertahankan copy Hero dari `src/data/profile.ts` dan rendering Hero, termasuk headline dan intro. Setiap penyebutan `7+ years` dikualifikasi sebagai **creative design**, dan fokus UI/UX sejak **2024** tetap jelas. Relokasi teks atau perubahan kecil pada label CTA boleh dilakukan untuk memenuhi hierarki. `View Selected Work` mendarat di `/#work` dan `Download CV` membuka/mengunduh PDF yang valid dari `profile.resume`.
4. Ringkasan Experience memakai data karier yang sudah disetujui dan memberi tautan jelas ke riwayat lengkap di `/about#experience`. Pindahkan About, Skills/Tools, Education/Credentials, dan penjelasan proses ke About. Hapus render marquee dari jalur Home, simpan data/copy aslinya dan pastikan kompetensi yang diwakilinya dapat ditemukan melalui Skills/Tool Stack. Pertahankan konten sumber dari setiap bagian yang diringkas.
5. `/#contact` memberi recruiter tautan `mailto:` dan LinkedIn yang bersumber dari `profile`. Hero `Get in Touch` atau label penggantinya menuju bagian ini. Form freelance hanya tersedia di `/services#contact` ketika fitur aktif.

### Requirement 25 — Kurasi dan bukti Selected Work `P0` `[DECISION]`

1. Kartu Home tepat tiga: Anvieo (`/work/anvieo`), FAZCH (`/work/fazch`), dan Credit Risk Management (`/work/credit-risk-management`). Beri nama proyek dan konteks singkat yang terlihat tanpa hover, seperti masalah atau pengguna, peran/kontribusi yang diketahui, dan status proyek bila relevan. Judul/CTA kartu membuka studi kasus terkait dengan keyboard dan pointer.
2. Tampilkan Credit Risk sebagai **Concept Case Study · Self-Initiated** / **In Exploration** pada kartu dan studi kasus. Pertahankan `~30s` sebagai design goal dan status validasi dengan risk analyst sebagai rencana. Pertahankan kategori Product Design dan kelima route yang terverifikasi, termasuk Shin Tech (`/work/shin-touchless-ecosystem`) dan Creator Vault (`/work/creator-asset-marketplace`), yang memiliki link sekunder jelas di `/about#additional-work`.
3. Anvieo dapat mengisi slot pertama setelah artefak asli, diizinkan, dan terbaca pada desktop/mobile disetujui. Sebelum itu, gunakan Credit Risk dengan aset UI yang sudah ada sebagai pilihan pertama jika lolos pemeriksaan izin dan keterbacaan. Pilih proyek dengan artefak yang lolos bila aset pilihan gagal pemeriksaan. Jika semua kandidat gagal, dokumentasikan hambatan dan gunakan presentasi teks saat review, dengan kriteria slot pertama tetap terbuka.
4. Pakai aset yang berizin dan dapat ditelusuri. Slot media tanpa artefak yang disetujui dapat memakai ringkasan tekstual yang jujur. Placeholder, simulasi UI, logo, atau ilustrasi branding saja tidak memenuhi syarat sebagai bukti desain untuk slot pertama. Ngelola tetap memakai konteks kualitatif yang didukung sumber. Tahan angka seperti `94.2%` dari kartu dan penyajian sebagai hasil tervalidasi sampai pemilik memberi sumber, metode, sampel atau cakupan, definisi metrik, baseline jika relevan, kontribusi, dan batasan. Simpan narasi/data asli untuk riwayat. Pertahankan aturan integritas Copy v2 di semua route.

### Requirement 26 — About dan profil lengkap `P0` `[DECISION]`

1. `/about` memiliki halaman profil yang dapat dibuka langsung, dengan About yang sekarang (intro, bio, potret/media dan caption, data profil yang disetujui), Skills/Tool Stack, dan Education/Certifications/Credentials. Pertahankan link verifikasi asli yang sah beserta akses ke daftar kredensial LinkedIn. Pertahankan tautan CV dan arahkan CTA profil `Let’s Connect` ke `/#contact`.
2. Riwayat Experience lengkap dapat dibuka di `/about#experience`, termasuk tujuh entri dan materi yang disetujui, seperti GARDA AI dan pitch video jika tersedia pada sumber. Home dan footer memberi jalur ke konten yang dipindah.
3. Simpan inti Approach dan Current Workflow sebagai **How I work** yang ringkas di About. Pertahankan materi sumbernya. Bagian ini dikeluarkan dari Home dan menu utama desktop/mobile. Tautan footer dan fragmen lama yang didukung mengikuti Req 28.

### Requirement 27 — Services dan satu form kanonik `P0` `[DECISION]`

1. Dengan `FEATURES.services` aktif, `/services` menampilkan “Also available for freelance” dan opsi layanan yang ada. Jenis proyek dan deliverable mengikuti copy yang sudah disetujui. Form yang ada dirender satu kali di `/services#contact`.
2. Pilihan form yang ada tetap tersedia, termasuk `Full-time / Contract role` dan opsi freelance. CTA tiap layanan mendarat di form dengan opsi yang sesuai terpilih. Budget opsional muncul hanya untuk pilihan freelance, direset saat kembali ke pilihan non-freelance, dan tidak masuk payload untuk pilihan non-freelance. Pertahankan validasi, pesan error/fokus, tautan draft WhatsApp dengan data yang benar, dan akses melalui keyboard.
3. Dengan `NEXT_PUBLIC_SERVICES=false`, sembunyikan akses menu Services dan form. Akses langsung `/services` dan CTA proyek memakai fallback recruiter `/#contact` sesuai pemetaan design. Jalur email/LinkedIn dan CV tetap berfungsi dalam kedua konfigurasi.

### Requirement 28 — Navigasi, anchor, dan regresi lintas route `P0` `[DECISION]`

1. Menu desktop/mobile mengarahkan Work → `/#work`, About → `/about`, Services → `/services` ketika aktif, Contact → `/#contact`. Footer dan semua link yang dirender mengikuti tujuan di design §13.3. Fragmen Home lama untuk konten yang dipindah tetap punya tujuan yang berguna.
2. State aktif mengikuti lokasi Work/Contact pada Home dan pathname pada About, Services, dan studi kasus. Label mobile, indikator visual, dan `aria-current` selaras. Menu mobile tertutup tetap `inert`, dapat dibuka via keyboard, menutup saat link dipilih, dan Escape mengembalikan fokus ke tombol.
3. Pertahankan fokus yang terlihat, skip link, reduced motion, tata letak dan kontrol chatbot global, termasuk gulir panel chat. Pertahankan Back to Selected Work, TOC, Prev/Next, dan perilaku transisi studi kasus ke halaman tanpa fragmen.
4. Navigasi anchor harus menempatkan target pada area viewport yang terbaca dengan offset nav dan fokus yang sesuai untuk keyboard. Uji link lokal, lintas route, akses URL langsung/reload, serta Back/Forward.
5. CTA **“Discuss a similar project”** menuju `/services#contact` saat aktif. Setelah navigasi dari studi kasus, bagian form benar-benar terlihat. Regresi yang harus ditangkap adalah URL berubah sementara viewport berhenti di Experience. Dengan fitur off, CTA mengarah ke kontak recruiter dengan label umum yang sesuai. Gaya kontras dan fokus tombol tetap dipertahankan.

### Requirement 29 — Bukti verifikasi build `P0` `[DECISION]`

1. Jalankan pemeriksaan lint, typecheck, test, dan build yang tersedia sesuai checklist Group 18. Verifikasi konfigurasi default dan Services off dengan build/preview terpisah. Catat perintah, konfigurasi, dan hasil aktual setiap pemeriksaan, serta alasan untuk setiap `NOT RUN`.
2. Rekam QA browser desktop dan mobile termasuk `375x812`, screenshot viewport pertama, seluruh route dan anchor prioritas, akses CV, state/off fallback, keyboard, reduced motion, dan form dengan data uji sampai draft WhatsApp (tanpa mengirim pesan nyata).
3. Commit spesifikasi terpisah dari commit kode. Push pada fase akhir menunggu konfirmasi target GitHub karena label `pradeaiklan` belum terverifikasi.

### Requirement 30 — Relokasi section Group 18 `P0` `[DECISION]`

1. Adam membatalkan scope redesign dan screening khusus. Baseline untuk seluruh layar, copy, data, komponen, wrapper, CSS, media, dan motion adalah main `c91f27f`. Req 24–29 dan koreksi Group 18 sebelumnya adalah riwayat di mana bertentangan dengan keputusan ini.
2. Home mempertahankan Hero, Marquee, Selected Work (lima kartu dengan urutan, copy, dan media baseline), Experience lengkap, Approach, dan Current Workflow dalam urutan baseline. Target viewport Hero mengikuti baseline.
3. `/about` menampilkan About beserta bio, Skills beserta Tool Stack, lalu Education/Certifications. `/services` menampilkan “Also available for freelance” lalu Contact. Gunakan komponen dan shell baseline untuk semua route.
4. Pertahankan semua case study dan data katalog baseline, termasuk konten Ngelola. Pertahankan nav dan footer termasuk Approach, form, motion dan chatbot. Sesuaikan href, fragmen lama, dan state aktif sesuai relokasi. Flag Services mengontrol kartu layanan dan entri Services sesuai baseline. Contact tersedia di `/services#contact` dalam kedua konfigurasi.
5. Pembatalan ini mencakup layout recruiter, kurasi tiga kartu, ringkasan Experience, blok kontak recruiter, How I Work dan Additional Work, penghapusan Approach dari menu, perubahan viewport Hero, suntingan konten/media case study, serta fallback Contact di Home. Ketentuan verifikasi dan commit terpisah dari Req 29 tetap berlaku. Isolasi build QA. Ganti hanya preview lokal yang terverifikasi milik pekerjaan ini setelah QA lulus.

## Open Items (riwayat v2)

| # | Pertanyaan | Default |
|---|-----------|---------|
| O1 | Kepemilikan Work items | 5 item terverifikasi (`anvieo`, `ngelola-document-platform`, `shin-touchless-ecosystem`, `credit-risk-management` [Concept Case Study · Self-Initiated], `creator-asset-marketplace`) |
| O2 | Angka pengalaman kanonik | `7+` years in creative design (`2018 — Present`, sumber tunggal `data/profile.ts`) |
| O3 | Kata ParticleText | `"shipped"` |
| O4 | Tujuan "View case study" | `[DECISION]` Option A: `/work/[slug]` route dengan arsitektur Case Study Maria (menggantikan `WorkDetail.tsx`) |
| O5 | Baris audiens service card | Tidak dirender |
| O6 | Library motion terpasang | `framer-motion` + CSS transitions + Lenis |
| O7 | `tailwind.config` / `globals.css` / struktur folder Adam | Token baru ditulis sebagai `styles/tokens.css` |
| O8 | Skills: pill tanpa persentase, atau tetap bar? | Pill tanpa persentase |
| O9 | CSS 4 modul (HeroTitle, ParticleText, HeroCanvas, PrinciplesStack) | `[DEFAULT]` dari HTML |
| O10 | Filter tab & carousel Work dihapus? | Dihapus (mengikuti Maria) |


### Requirement 31 — Irama section dan navigasi Group 19

1. Req 31 menggantikan **hanya Req 4.1–4.2** tentang padding section dan jarak bawah eyebrow. Gunakan token responsif khusus section untuk merapatkan jarak antarbagian di Home, About, Services dan studi kasus. Ukur gabungan padding dan margin pada kedua sisi batas section di desktop dan mobile.
2. Req 31 menggantikan **hanya ketentuan mempertahankan entri Approach di navbar pada Req 30.4–30.5**. Keluarkan Approach dari navbar desktop dan mobile. Pertahankan section Approach dan Current Workflow, fragmen lama dan state serta label menu mobile.
3. Jadikan “Also available for freelance” heading semantik dengan hierarki dan token judul yang sudah ada. Pertahankan dua kartu beserta preselect dan Contact beserta form sesuai flag. Rapatkan jarak dari kartu ke Contact dan jarak label ke judul yang berlebihan.
4. Pertahankan Hero, jarak internal kartu, media, tipografi dasar, sticky/scroll motion, padding horizontal, struktur dan copy lainnya. Pastikan heading dan form terbaca pada awal halaman dan saat navigasi anchor dengan navbar desktop dan bottom bar mobile.
5. Keputusan item 42 memilih opsi 1. Tambahkan blok visual ajakan kontak Services ke akhir konten Home dan About sebelum Footer. Home memakai ajakan existing dan aksi relevan menuju /services#contact atau kanal yang sama. About memakai heading “Open to Product & UI/UX roles”, body rekrutmen, dan Email me ke alamat existing. Form hanya ada di Services saat flag aktif. Pertahankan copy dan aksi Contact Services, preselect dan kartu freelance.

Presentasi ajakan Home dan About pada 31.5 mengikuti Req 32. Isi, aksi dan irama antar-section tetap mengikuti Req 31.

### Requirement 32 — Card ajakan kontak dan wordmark akhir footer

1. Tampilkan tepat satu card ajakan kontak di akhir Home dan satu di akhir About. Pusatkan isi dan tombol, gunakan token surface, border, radius, spacing, dan tipografi proyek, serta jaga kontras dan fokus keyboard pada semua ukuran layar.
2. Pakai ulang komponen ajakan kontak. Pertahankan copy, aksi Home ke `/services#contact` saat Services aktif, fokus rekrutmen dan tujuan email About, serta akses CV existing. Hero, CTA studi kasus, dan Services mempertahankan visual existing, termasuk form dan kartu layanan.
3. Letakkan “Adam Teja Diwangsa.” sebagai elemen visual terakhir footer bersama setelah konten, navigasi, copyright, dan Back to Top. Di desktop tampilkan kira-kira setengah atas tinggi huruf dengan warna putih yang memudar ke transparan hingga tepi bawah footer. Terapkan crop dan fade lokal pada wordmark. Saat nama membungkus, crop dan fade berlaku di bagian bawah baris terakhir sehingga nama tetap terbaca.
4. Pertahankan font, aksen bila kompatibel, teks aksesibel lengkap satu kali untuk wordmark, akses semua tautan footer, z-order navbar, dan dukungan reduced motion. Akhiri padding footer di garis crop dan gunakan kedua margin horizontal Req 3.7.

### Requirement 33 — Wordmark footer satu baris

1. Req 33 menggantikan hanya teks visual, pembungkusan, dan ukuran wordmark pada Req 32. Tampilkan tepat `ADAM TEJA D` sebagai teks kapital satu baris di semua lebar layar.
2. Skalakan teks secara proporsional dengan font dan bobot existing. Setelah font siap, tepi tinta huruf terluar berjarak maksimal 4px di setiap sisi dari tepi dalam konten `.container` Req 3.7. Pertahankan spasi kata yang wajar dan tampilkan seluruh lebar teks tanpa pemotongan horizontal.
3. Pertahankan nama aksesibel lengkap Adam Teja Diwangsa, posisi terakhir di footer, crop vertikal kira-kira separuh bawah huruf, fade dari putih menuju latar, ruang aman mobile dan reduced motion. Ketentuan konten, tautan, dan CTA pada Req 16 dan 32 tetap berlaku.

### Requirement 34 — Footer identitas dan kontak

1. Revisi ini menggantikan presentasi dan jarak Req 16.1–4, posisi akhir dan crop/fade Req 32.3–4 serta posisi dan efek Req 33.3. Pertahankan CTA Req 32, isi dan tujuan tautan aktif, reveal ramah reduced motion, nama aksesibel lengkap satu kali untuk wordmark dan ruang aman navbar.
2. Awali footer dengan ADAM TEJA D utuh sesuai Req 33.1–2 dalam container Req 3.7. Gunakan warna tonal wine dengan sentuhan violet. Jangan ubah CSS global.
3. Tampilkan tagline dan Bogor di kiri, Email dan LinkedIn dari profil di kanan. Susun vertikal pada layar sempit. Setelah pembagi, kelompokkan navigasi Req 16.2 dengan flag Services, copyright dan Back to Top. Semua aksi dapat diakses lewat keyboard dengan fokus terlihat.

### Requirement 35 — Nama lengkap dan pilihan Home

1. Gantikan Req 33.1–3 dan 34.2 untuk teks, batas dan warna. Buka footer dengan ADAM TEJA DIWANGSA satu baris utuh #242424 tanpa crop atau fade. Hanya wordmark melampaui margin Req 3.7, dengan jarak tinta kecil simetris terhadap area viewport tanpa scrollbar. Profil menyediakan nama aksesibel sehingga dekorasi tidak diumumkan ulang.
2. Gantikan posisi profil Req 34.3 di semua layar. Susun vertikal rata kiri dalam urutan DOM dan tampilan yang sama: nama dan peran, Bogor, Indonesia, lalu kelompok Email dan LinkedIn. Pertahankan kontrol dan footer lainnya.
3. Gantikan jumlah kartu Req 30.2 dan pengecualian kurasi Req 30.5 hanya di Home. Tampilkan Anvieo, FAZCH dan Credit Risk Management Dashboard sesuai urutan, warna dan isi asli. Req 30.4 tetap berlaku termasuk rute, data dan Prev/Next Creator Vault dan Shin Tech.

## Pembaruan FAZCH (20 Desember 2026, mengesampingkan aturan katalog sebelumnya)

Req 23, 30 dan 35. Home tepat tiga kartu Anvieo → FAZCH (/work/fazch) → Credit Risk Management Dashboard. FAZCH menggantikan slot dan warna Ngelola. Pertahankan lima proyek aktif termasuk Shin Tech dan Creator Vault. Ngelola tetap sebagai arsip langsung /work/ngelola-document-platform tanpa Prev/Next dan di luar sitemap.

## Group 25 — Run 1 · Fase 1 dan 4

Req 36. Persetujuan 30 Desember 2026 hanya mengganti ketentuan Hero, navigasi dan SEO yang bertentangan. Tampilkan identitas, H1 tunggal, deskripsi, pengalaman, Work → Download CV → Contact dan status sesuai copy pemilik. Ketiga aksi utuh pada 1440×900 dan 768×1024, dua pertama pada 390×844, Work pada 320×568. Label Selected Work terlihat di desktop. Resume PDF tab baru di sembilan rute. Pertahankan isi, arsip, flag dan aset. Tidak boleh rilis mandiri.

## Run 2 — Usulan 30 Desember 2026, menunggu persetujuan implementasi

Req 37–39 hanya merevisi tampilan yang disebutkan setelah disetujui. Pertahankan Group 25 / Req 36, seluruh sejarah dan perilaku lain. Uji pada 1440×900, 768×1024, 390×844 dan 320×568 dengan font siap, DPR 1, normal dan reduce. Nol overflow horizontal dokumen, tidak ada teks terpotong atau fokus tertutup nav/chat, urutan baca dan Tab logis, fokus terlihat, target sentuh minimal 44×44, kontras teks biasa ≥4,5:1 dan besar ≥3:1.

### Requirement 37 — Run 2A · Selected Work

**User Story:** Sebagai recruiter, saya ingin membandingkan kontribusi dan status sebelum membuka proyek.

#### Acceptance Criteria

1. Home #work saja menggantikan pilihan tiga kartu Req 35 dengan tepat dua kartu lebar penuh dalam urutan FAZCH (Featured, Pre-launch), Credit Risk Management Dashboard (Concept). Sembunyikan Anvieo sementara hanya dari daftar ini. Pertahankan data, riwayat kerja, akses langsung, SEO, sitemap dan navigasi antarproyek.
2. Setiap kartu menampilkan judul, status teks, kontribusi berbasis sumber (FAZCH dikerjakan sendiri oleh Adam dari desain, pengembangan hingga shipping) dan “View case study” tanpa hover. Satu tujuan tautan semantik per kartu dengan nama proyek unik. Enter, klik dan sentuh menuju slug yang sama, Back kembali ke konteks Work.
3. Media tidak terdistorsi. Tidak ada elemen UI penting hilang pada 320/390. Bandingkan dua kartu yang sama dari batas atas media FAZCH sampai akhir kartu Credit Risk termasuk satu gap. Sasaran tinggi tidak melebihi baseline 1632/1120/998/902px berurutan, tanpa memangkas teks untuk mengejar angka.
4. Pertahankan identitas gelap, token, palet per proyek, gutter, transisi dan ticker. Anvieo tetap dapat dipulihkan lewat seleksi Home saja.

### Requirement 38 — Run 2B · Career Journey

**User Story:** Sebagai recruiter, saya ingin membaca peran terkini tanpa membuka rincian pekerjaan terdahulu.

#### Acceptance Criteria

1. Layout B Minimal Editorial List memakai separator horizontal. Tiga baris langsung tersedia tanpa interaksi sesuai urutan sumber, Anvieo, Self-employed (Nov 2024), PT Shin Teknologi Indonesia. Boleh scroll alami pada layar pendek.
2. Peran, perusahaan, tanggal dan tipe kerja terlihat pada setiap baris yang ditampilkan. Deskripsi, tanggung jawab, capaian dan alat tertutup secara default untuk semua pekerjaan. Lokasi dan seluruh fakta dipertahankan.
3. “Earlier Design Experience (4)” tertutup awal. Saat dibuka tampil empat Graphic Designer dalam urutan sumber, Self-employed (Nov 2019), Dika’s Studio, PT S.I.P Media dan PT Corona Promo. Tepat tujuh record unik, jangan menggabungkan dua periode Self-employed atau mengubah periode tumpang tindih.
4. Enter, Space dan sentuh membuka/menutup satu rincian secara mandiri, status diumumkan, fokus tetap di kontrol, isi tersembunyi tidak masuk urutan Tab. Uji buka semua lalu tutup grup. Pertahankan #experience dan kualifikasi creative design.

### Requirement 39 — Run 2C · FAZCH

**User Story:** Sebagai recruiter, saya ingin memahami kontribusi dan batas bukti sebelum mendalami proses desain.

#### Acceptance Criteria

1. Pada /work/fazch tampilkan satu H1 FAZCH dan Pre-launch sebelum gambar besar pada layar awal keempat ukuran. Recruiter Quick Overview menyebut masalah, pengguna, peran Product Designer & AI-Assisted Developer sesuai persetujuan akhir Adam, periode 2025–2026, pekerjaan mandiri Adam dari desain, pengembangan hingga shipping, keputusan serta batas verifikasi. Tautan “Detailed design process” mendahului media panjang dan fokus ke proses.
2. Lapisan kedua mempertahankan 01–11, TOC, ID lama, permalink, navigasi kembali dan antarproyek. Pisahkan temuan, hipotesis, konsep awal, uji sintetis, staging dan observasi publik. Jangan menyimpulkan konversi, peluncuran atau keberhasilan transaksi dari halaman yang dapat diakses.
3. Adam mengizinkan screenshot publik FAZCH dipakai di portofolio saat implementasi disetujui. Gunakan hanya bukti terverifikasi dengan URL, tanggal, viewport, state, alt dan caption. Keranjang kosong tidak mewakili checkout. Checkout belum diuji dan bukti menyusul dari Adam tanpa menghambat implementasi. Jangan mengklaim transaksi, pembayaran atau hasil yang belum diuji. Pertahankan riwayat verifikasi.
4. Selaraskan status kartu, ringkasan dan badge dengan arahan Pre-launch sesuai jawaban Adam. Catat rilis 18 Desember 2026 dan label historis “Live Product” secara terpisah tanpa menyimpulkan peluncuran komersial. Jangan mengubah status proyek lain, metadata publik atau template studi kasus lain.


## Run 3 — Audit konten dan kredibilitas

Audit pada portfolio-refresh 4f30bd6. Semua usulan menunggu persetujuan eksplisit Adam. Riwayat dan batas Run 1–2 tetap berlaku.

### Requirement 40 — Klaim dan bukti

#### Acceptance Criteria

Inventaris semua klaim di sembilan rute, termasuk About, Services, arsip, judul, tautan proyek berikutnya dan data pendukung. Setiap angka harus punya lokasi, pemilik, periode, satuan, sumber dan status. Bedakan konfirmasi Adam, CV, pernyataan repo, artefak terlihat dan bukti belum tersedia.

### Requirement 41 — Experience dan CV

#### Acceptance Criteria

Pertahankan tujuh peran, susunan 3+4, urutan, kontrol native dan akses keyboard. Setiap entri punya ringkasan satu kalimat dan maksimal dua butir berbeda. Judul, tanggal dan status yang berbeda dari CV memerlukan keputusan Adam. Jangan mengubah CV.

### Requirement 42 — Skills dan kredensial

#### Acceptance Criteria

Petakan setiap keahlian unggulan ke satu contoh. Tampilkan kompetensi desain sebelum teknologi. Semua sepuluh entri pendidikan dan pelatihan dipetakan ke utama, pendukung atau arsip. Verifikasi judul, penerbit, kategori dan tautan sebelum klaim sertifikasi.

### Requirement 43 — Narasi enam studi kasus

#### Acceptance Criteria

Untuk setiap proyek bedakan masalah, peran pribadi dan tim, keputusan, artefak, hasil dan batas verifikasi. Pertahankan status, ID, TOC dan urutan proses. FAZCH tetap Pre-launch, Product Designer & AI-Assisted Developer, dirancang, dibangun dan dikirim sendiri oleh Adam. Bukti checkout ditunda.

### Requirement 44 — Positioning dan kesiapan sosial

#### Acceptance Criteria

Pertahankan tata letak Run 1 dan 2. Dalam simulasi 30 detik catat apakah peran desain, kekuatan, FAZCH, kontribusi AI dan status terbaca. Pisahkan heuristik dari respons recruiter. Dokumentasikan kesiapan OG 1200×630 tanpa membuat aset.

## Keputusan akhir Adam — Run 3

Grup 29–33 disetujui untuk implementasi dan Git Preview hanya di portfolio-refresh. Keputusan ini menggantikan status pending dan ketentuan copy lama yang bertentangan. Hapus metrik rekaan AI dan klaim tanpa bukti di seluruh permukaan termasuk arsip, metadata dan navigasi. Jabatan serta tanggal situs menjadi acuan. Jangan ubah PDF. Pertahankan desain, kepemilikan tunggal FAZCH, Product Designer & AI-Assisted Developer, Pre-launch dan batas checkout. Gambar sosial baru ditunda hingga persiapan rilis. Tanpa merge atau perubahan produksi.

## Final Run — Kriteria kesiapan rilis

Audit saja pada portfolio-refresh 53a7fcd. Ketentuan Run 1–3 tetap berlaku. Tidak ada izin implementasi, perubahan PDF atau aset, merge, publikasi atau deploy. Seluruh langkah berikut berupa usulan.

### Requirement 45 — Sinkronisasi CV dan ATS

#### Acceptance Criteria

Jadikan tujuh entri situs acuan perusahaan, jabatan, bulan, status dan periode paralel. Bedakan desain sejak 2018, fokus UI/UX sejak 2024 dan kemampuan implementasi berbantuan AI. Jangan memulihkan angka tanpa bukti.

### Requirement 46 — Preview sosial

#### Acceptance Criteria

Semua sembilan rute memiliki canonical dan og:url setara pada origin yang disetujui, judul, deskripsi dan alt relevan. Pertahankan delapan URL sitemap dan noindex Ngelola.

### Requirement 47 — Uji pemahaman recruiter

#### Acceptance Criteria

Catat terpisah simulasi dan respons manusia. Dalam 30 detik uji apakah peran utama, kontribusi pribadi, status FAZCH dan akses CV atau kontak dapat dikenali.

### Requirement 48 — QA kandidat rilis

#### Acceptance Criteria

Uji sembilan rute pada 1440×900, 768×1024, 390×844 dan 320×568. Satu H1 per rute, tanpa overflow atau error baru. Catat masalah About, tautan, fokus, kontras, sentuh, reduced motion dan transfer jaringan.

### Requirement 49 — Keputusan rilis dan pemulihan

#### Acceptance Criteria

Validasi SHA, diff, aturan branch, target produksi Vercel, domain, variabel dan deployment terakhir yang sehat. HOLD bila kandidat berubah tanpa QA, ada penghambat terbuka atau persetujuan belum ada.

## Persetujuan Final Run Adam

Implementasi Req 45–49 disetujui hanya untuk Git Preview portfolio-refresh. CV Inggris satu kolom, PDF dan DOCX, dua cover Home, H1 About dan kartu sosial 1200×630. Contact menjadi bagian pertama /services dengan #contact tetap, tautan Explore freelance services ↓ menuju #services di bawahnya hanya bila layanan aktif. Pertahankan form, tautan penawaran, fokus dan reduced motion. Uji kedua flag. Uji manusia dan pelaksanaan rilis produksi tetap di luar izin.

## Dua revisi setelah e6e3647 — disetujui Adam

Hanya Req 45 dan 48 diperbarui. CV dua halaman mengikuti referensi asli sebelum Final Run, satu alur ATS, tujuh peran dan periode dari situs, tanpa metrik tak terbukti. Home FAZCH memakai artwork bersih dari Git, WebP 2400×1800 maksimal sasaran 400 KB tanpa bingkai atau penempatan khusus. Pertahankan studi kasus dan Credit Risk. Uji empat ukuran, dua ekstraktor, unduhan dan transfer. Hanya preview portfolio-refresh diizinkan.

## Req 50–52 • Final UI disetujui

Gunakan hero Credit Risk bersama untuk enam detail termasuk arsip, Quick Overview dan bukti ponsel FAZCH terpisah. Pertahankan Home, metadata dan navigasi. Ikon lokal dekoratif mengikuti semua nama Tools. Tombol chat memakai gelembung biru transparan, gerak singkat dan reduced motion tanpa mengubah fokus atau posisi. Uji empat viewport, keyboard, sentuh, performa dan build sebelum Git Preview saja.

## Req 53 • Asisten portofolio, persetujuan Adam

Menggantikan warna Req 52. Pertahankan siluet, pakai token putih dan aksen situs, orb, salam dua baris, empat saran dan percakapan dengan input tetap. Panel desktop mengambang, ponsel mengikuti viewport visual dan safe area. Pertahankan mesin jawaban, tautan dan reset. Uji fokus, sentuh, keyboard, reduced motion serta tiga keadaan di empat ukuran. Hanya Git Preview.

Terima jika empat prompt (proyek, keahlian dan pengalaman, jasa, kontak) memberi hasil dari pengetahuan lama, kembali dapat melanjutkan percakapan, reset menghapusnya, Escape memulihkan fokus dan input tetap dapat dijangkau saat viewport menyusut.

Req 53 lanjutan. Empat kartu menjawab langsung dan menawarkan pertanyaan lanjutan. Tampilkan FAZCH (Pre-launch) dan konsep Credit Risk beserta dua tautan studi kasus. Gunakan hanya fakta portofolio tanpa klaim hasil atau riset baru. Pertahankan API, arsitektur dan pengaman.
