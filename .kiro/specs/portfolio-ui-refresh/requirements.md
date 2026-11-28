# Requirements Document — Portfolio UI Refresh (v2: Maria full reference)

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
6. THE 3 card Work lain (packaging Shin Teknologi, wealth-management, Creator Vault) SHALL dikonfirmasi sebelum `verified: true` `[OPEN]`.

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
11. THE daftar link: Work, About, **Services**, Contact `[DEFAULT]`. Aktif ditentukan scroll-spy (single page) `[REF-INFER]`.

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
1. THE hero SHALL `min-height: 100dvh`, padding `clamp(88px, 11vw, 140px) 0 clamp(48px, 6vw, 80px)`, `align-items: center`, container berpadding `26px` kiri-kanan agar availability badge, eyebrow, headline 4 baris, dan subtitle tampil utuh above-the-fold di `1366x768` dan `1440x900` tanpa terpotong `[DECISION]`.
2. THE eyebrow SHALL berisi dua bagian: bagian 1 berwarna `violet-9`, bagian 2 `yellow-9`, dipisah "·", jarak bawah `36px`, animasi `fadeUp` (`14px`, `.5s`, delay `.15s`). Teks = eyebrow milik Adam `[OWN]`.
3. THE headline SHALL `clamp(52px,6.8vw,88px)`, weight 500, line-height `.9`, tracking `-.05em`, warna `text-12`, jarak bawah `40px`; muncul **per kata** (`wordClip` overflow hidden + `wordInner` naik) `[REF-HTML]`.
4. THE sub SHALL 24px, line-height `1.65`, `max-width 44ch`, weight 400, reveal per kata.
5. WHEN `≤768px` THEN `min-height: auto`, headline `13vw` line-height 1 (span baris jadi `inline`), sub `clamp(18px,6vw,24px)` lebar penuh.
6. THE teks headline/sub SHALL tetap milik Adam `[OWN]`.
7. WHEN reduced-motion THEN eyebrow SHALL tampil tanpa animasi.

### Requirement 10 — ParticleText  `P1`  `[REF-HTML]` `[VERIFY]`

#### Acceptance Criteria
1. THE satu kata headline SHALL dirender sebagai partikel di canvas; wrapper `overflow: visible`, canvas offset `-32px` tiap sisi, `pointer-events: auto` `[REF-HTML]`.
2. THE kata sumber SHALL tetap di DOM (`sourceText`) dan terbaca screen reader.
3. WHEN pointer mendekat THEN partikel SHALL terdorong lalu kembali `[REF-INFER]`.
4. IF reduced-motion atau canvas gagal THEN teks biasa SHALL tampil.
5. WHEN canvas offscreen THEN animasi SHALL dijeda.
6. THE kata terpilih `[OPEN]`; `[DEFAULT]`: "Precision".

### Requirement 11 — Proof bar (marquee)  `P0`  `[REF-CSS]` `[OWN]`

#### Acceptance Criteria
1. THE strip SHALL berpadding `20px 0`, `overflow hidden`, dengan `mask-image` gradien tepi (`100px` transparan → `200px` penuh).
2. THE track SHALL `width: max-content`, animasi `ticker` `translateX(0 → -50%)`, `55s linear infinite`; item diduplikasi 2×.
3. WHEN `(hover: hover)` dan hover THEN animasi SHALL pause.
4. THE item SHALL 14px medium, `text-default-10`, padding `0 48px`, `border-right: 1px solid wine-4` (item terakhir tanpa).
5. WHEN `≤768px` THEN padding strip `80px 20px`, mask `20px`, item padding `0 20px`, font `clamp(12px,3.2vw,16px)`.
6. THE track SHALL `aria-hidden`; `<ul class="sr-only">` berisi item asli.
7. WHEN reduced-motion THEN track SHALL `flex-wrap: wrap; width: auto` tanpa animasi.
8. THE isi item SHALL daftar skill hero Adam (Digital Product Architecture … Agentic AI Workflow Orchestration) `[OWN]`.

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
10. `[DECISION]` (Option A) SETIAP card Work terverifikasi SHALL memiliki `caseStudyHref: "/work/<slug>"`, dirender sebagai link `<a>` ke route `/work/[slug]` (tanpa pop-up `ProjectModal` di `#work`), dan route `/work/[slug]` SHALL menampilkan studi kasus berbasis pola CSS/layout Maria dengan data proyek Adam (`work.ts`), HTML mockup preview, overview/problem/solution/deliverables/metrics/features, serta tautan kembali ke `/#work` (dengan `generateStaticParams`).
11. THE `aria-label` link SHALL `View case study: {judul}`.

### Requirement 13 — WorkCursor  `P1`  `[REF-CSS]`

#### Acceptance Criteria
1. THE pill SHALL `position: fixed; top:0; left:0`, z-index `9000`, `will-change: transform`, 12px semibold uppercase tracking `.06em`, padding `8px 16px`, `radius-full`, `pointer-events: none`, `aria-hidden`.
2. THE pill SHALL `opacity 0 → 1` (`.15s`) saat pointer di area media; posisi mengikuti pointer `[REF-INFER]`.
3. THE `data-palette` SHALL: yellow (`bg yellow-9`, teks `yellow-4`), violet (`violet-10`/`violet-6`), green (`green-10`/`green-6`), blue (`blue-10`/`blue-6`), mengikuti warna card aktif.
4. WHEN `(hover: none)` THEN pill SHALL `display: none`.
5. THE teks pill "View case study" SHALL aktif pada seluruh card Work terverifikasi yang mengarah ke `/work/[slug]` `[DECISION]`.

### Requirement 14 — PrinciplesStack (Philosophy)  `P0`  `[REF-HTML]` `[VERIFY]`

#### Acceptance Criteria
1. THE section SHALL memakai 4 Core Pillar Adam sebagai 4 card `[OWN]`.
2. THE container SHALL punya CSS var `--card-count: 4` `[REF-HTML]`.
3. THE header sticky SHALL berisi label dan counter (`0` + digit dinamis `1→4`); digit berganti dengan animasi opacity/translate `[REF-HTML]`.
4. THE card SHALL tertumpuk dengan z-index naik 1→4; card yang tertimpa SHALL `scale` turun `[REF-HTML]`; nilai akhir `[DEFAULT]` ±0.92.
5. THE judul card SHALL animasi per huruf (kata `inline-block nowrap`, huruf `inline-block`) `[REF-HTML]`.
6. THE styling visual card (warna, radius, padding) `[VERIFY]`; `[DEFAULT]` memakai card pola `approachCard` (Requirement 17).
7. THE blok Tier B Lifecycle SHALL tetap ada di bawahnya.
8. WHEN reduced-motion THEN card SHALL statis.

### Requirement 15 — Services (baru, removable)  `P0`  `[DECISION]` `[REF-CSS]` `[OWN]`

**User Story:** Sebagai calon klien, saya ingin tahu layanan dan cara memulai.

#### Acceptance Criteria
1. THE section SHALL setelah Philosophy dan sebelum Contact, `min-height 800px`, `padding-top 0`, `padding-bottom 224px`; WHEN `≤768px` THEN `padding-top 160px`, `padding-bottom 80px`, `min-height 0`.
2. THE grid SHALL `gap 32px`, `repeat(auto-fit, minmax(min(390px,100%),1fr))` (mobile gap `24px`).
3. THE card SHALL `radius-lg (20px)`, padding `40px`, `box-shadow: #0000002e 1px 5px 40px 0`, `isolation: isolate`, tinggi 100%.
4. THE card 1 SHALL bg `violet-9`, judul `violet-1`, label `violet-4`, teks kanan `violet-1`; card 2 SHALL bg `yellow-9`, judul `yellow-1`, label `yellow-4`, teks `yellow-1`.
5. THE struktur SHALL: label nama layanan (12px bold `.14em` uppercase) → judul (`clamp(24px,5vw,28px)`, regular, tracking `-.02em`, lh `1.1`, max `34ch`) → deskripsi (`clamp(16px,3.5vw,20px)`, lh `1.5`, max `34ch`) → tombol "Learn more" (jarak atas `112px`, `margin-top: auto`; mobile `80px`).
6. THE tombol SHALL: card 1 bg `violet-11`, teks `violet-2`, blob `violet-10`; card 2 bg `yellow-6`, teks `yellow-2`, blob `yellow-7`.
7. THE ::before SHALL **border glow**: padding `1px`, mask border (`mask-composite: exclude`), `radial-gradient(ellipse 100% 100% at var(--bx) var(--by), card-glow 90% → 55% @35% → 8% @60% → transparent @75%)`, `opacity 0`; WHEN `(pointer: fine)` hover THEN `opacity .55` (`.3s`). `--bx/--by` diisi dari pointer `[REF-INFER]`; `--color-card-glow: yellow-9`.
8. WHEN `≤768px` THEN ::before SHALL selalu `opacity 1` berbentuk **conic-gradient** yang berputar via `--border-angle` (`@property <angle>`), `12s linear infinite`, padding `1.5px`; card 2 delay `-6s`. Reduced-motion → `--border-angle: 120deg` statis.
9. THE tilt `perspective(900px) rotateX/rotateY` dan overlay glow `.35s` SHALL ditambahkan di desktop `[REF-HTML]` `[REF-INFER]`.
10. THE variabel `--blob-*` di HTML Maria tidak dipakai di CSS yang tersedia → SHALL tidak diimplementasikan `[VERIFY]`.
11. THE konten: card 1 "Product & UI/UX Design", card 2 "Graphic & Brand Systems", deskripsi dari deskripsi grup disiplin Skills Adam `[OWN]`; baris audiens `[OPEN]` (kosong → tidak dirender).
12. WHEN "Learn more" diklik THEN halaman SHALL scroll ke `#contact` dan memilih opsi layanan form `[OWN]`.

### Requirement 16 — Footer  `P0`  `[REF-CSS]` `[OWN]`

#### Acceptance Criteria
1. THE footer SHALL bg `surface`, padding `48px 0 120px`; nama besar SHALL `10.2vw`, bold, lh `.9`, warna `text-default-3`, `nowrap`, dalam wrapper `overflow hidden`, reveal per kata (`wordClip`).
2. THE tagline SHALL `min(2.5vw, 24px)`, `text-default-10`; link berbaris row gap `12px`; pembagi `1px solid wine-3`; baris bawah `space-between`, gap 16, wrap, padding atas `48px`.
3. THE copyright dan link kecil SHALL 14px, `text-default-10`, hover `text-default-12`.
4. WHEN `≤768px` THEN nama `19.3vw` wrap (dengan `mobileBreak`), padding bawah `clamp(120px,20vh,180px)`, link jadi kolom gap `16px`.
5. THE konten SHALL milik Adam (nama, lokasi, nav, Back to Top, copyright) `[OWN]`; link Services ditambah bila aktif.
6. THE link Privacy/Cookie Preferences `[DEFAULT]` tidak dibuat.

### Requirement 17 — Migrasi section lama ke design system  `P1`  `[REF-CSS]` `[OWN]` `[DEFAULT]`

**User Story:** Sebagai pengunjung, saya ingin seluruh halaman terasa satu sistem, bukan sebagian baru sebagian lama.

#### Acceptance Criteria
1. THE section About, Skills, Experience, Education, dan Contact SHALL memakai token, font, container, irama section, dan ScrollReveal yang sama; **konten tidak berubah**.
2. **About:** layout dua kolom teks + foto (`introSplit`: teks `flex 1`, foto `280px`), foto bertumpuk `4/5` radius-md dengan dua lapisan belakang (`surface-3`, `surface-2`); WHEN hover(fine) THEN foto `rotate(4deg) scale(1.03)`, lapisan belakang `rotate(-5deg)` dan `rotate(-10deg)`; di mobile fan aktif via `data-fanned`.
3. **Skills:** WHEN `[OPEN]` O8 diputuskan THEN skill SHALL tampil sebagai pill (`radius-full`, bg `surface-2`, `font-lg` medium, padding `36px 48px`, mobile `~.44×` ) berwarna bergilir yellow/blue/green/violet-9; versi statis `flex-wrap` gap `12px`. `[DEFAULT]` persentase proficiency **tidak ditampilkan** (data tetap ada).
4. **Experience & Education:** SHALL card `surface-2`, `radius-md`, padding `40px` (mobile `32px`) dengan ikon bulat `32px` (`surface-3`), judul 16px, isi `text-default-10` lh `1.78`; pembagi `wine-3`.
5. **Contact:** SHALL grid 2 kolom gap `80px` (1 kolom `≤768px`, gap `clamp(48px,12vw,64px)`), body 18px lh `1.65` `max 44ch`, tombol `SmartBtn`; field form SHALL `surface-2`, `radius-md`, focus ring Requirement 3.
6. THE fungsi form, WhatsApp, copy email SHALL tidak berubah `[OWN]`.

### Requirement 18 — Smooth scroll  `P1`  `[REF-HTML]` `[OWN]`

#### Acceptance Criteria
1. THE Lenis SHALL aktif (`<html class="lenis">`) `[REF-HTML]`; class `scroll-smooth` SHALL dilepas `[OWN]`.
2. WHEN link anchor diklik THEN scroll SHALL via Lenis dengan offset tinggi nav.
3. WHEN reduced-motion THEN Lenis SHALL nonaktif.

### Requirement 19 — Opsional (P2)  `[REF-CSS]` `[DEFAULT]`

1. **Lifecycle (Tier B)** memakai pola `ArchSection`: section sticky, SVG lengkung 1440×406 dengan titik yang menyala, 4 card bergantian (`cardNumber` 12px `.14em`, judul 18px, isi 16px); geometri SVG `[VERIFY]`.
2. **LoadingScreen**: overlay `z 100000`, bg `surface-2`, nama 20px semibold `.06em` di tengah.
3. **Grain**: pakai `noise-overlay` lama; warna acuan Maria `--color-canvas-grain-rgb: 150,125,105` `[DEFAULT]`.
4. **AboutBioScroll**: bio scroll-driven `400vh` (mobile `600vh`) dengan jarak transisi atas yang diperkecil dari split `About` (sementara section Home normal tetap memakai Req 4.1 `210px 0 105px`). `.bioParagraph` memakai `max-width: 75%; margin: 0; text-align: left;` di desktop (`100%` di `≤768px`) sejajar tepi kiri `.container`. `.bioInner` bertranslasi vertikal (`translateY`) proporsional terhadap scroll bersama highlight kata per kata dari `--color-wine-2` (`#1c1c1c`, idle) menuju `--color-text-default-12` (`#dedede`, aktif); di `prefers-reduced-motion` seluruh kata langsung `--color-text-default-12` tanpa translasi, dengan teks bersih `.sr-only`. Catat trade-off audit kontras statis bila span idle `--color-wine-2` terdeteksi tool otomatis.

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

---

## Open Items

| # | Pertanyaan | Default |
|---|-----------|---------|
| O1 | Kepemilikan 3 card Work lain | Disembunyikan (`verified:false`) |
| O2 | Angka pengalaman kanonik | Field tunggal, nilai diisi Adam |
| O3 | Kata ParticleText | "Precision" |
| O4 | Tujuan "View case study" | `[DECISION]` Option A: `/work/[slug]` route + WorkCursor aktif |
| O5 | Baris audiens service card | Tidak dirender |
| O6 | Library motion terpasang | `motion` `[VERIFY]` |
| O7 | `tailwind.config` / `globals.css` / struktur folder Adam | Token baru ditulis sebagai `styles/tokens.css` |
| O8 | Skills: pill tanpa persentase, atau tetap bar? | Pill tanpa persentase |
| O9 | CSS 4 modul (HeroTitle, ParticleText, HeroCanvas, PrinciplesStack) | `[DEFAULT]` dari HTML |
| O10 | Filter tab & carousel Work dihapus? | Dihapus (mengikuti Maria) |
