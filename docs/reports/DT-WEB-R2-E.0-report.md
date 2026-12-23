# DT-WEB-R2-E.0 — Asset Integration Preparation Report

**Proyek:** D'titans Food Landing Page (`https://dtitansfood.demo.kalsara.id/`)  
**Fase:** R2-E.0 (Asset Integration Preparation, Contact Safety & Domain Audit)  
**Status:** Siap menerima aset **Batch A** dari owner (belum ada foto baru yang ditambahkan pada fase ini)  
**Tanggal:** 23 Desember 2026

---

## 1. Executive Summary

Fase **DT-WEB-R2-E.0** menyiapkan jalur integrasi aset berurutan (Batch A–D), memperbaiki mekanisme keamanan kontak agar nomor placeholder tidak pernah menjadi tautan aktif di HTML hasil build, serta mengaudit konfigurasi domain & indexing tanpa mengubah kebijakan produksi secara sepihak:

1. **Contact Safety Correction:** `site.contactVerified` tunggal diganti menjadi `contactVerification: { whatsappVerified, instagramVerified }` yang independen. Saat `whatsappVerified: false`, `buildWhatsAppUrl()` mengembalikan `null` sehingga **0 tautan `wa.me/6281234567890`** muncul di `dist/index.html` (sebelumnya 13 tautan aktif). Hal yang sama berlaku untuk Instagram (`0` tautan aktif saat `instagramVerified: false`) dan platform pesan antar (`0` tautan `href="#"`).
2. **Asset Integration Register (Batch A–D):** Seluruh kebutuhan foto dikelompokkan ke 4 batch berurutan dengan penamaan file, direktori target, rasio, resolusi, komponen pemakai, dan prosedur integrasi.
3. **Domain & Indexing Audit:** Ditemukan bahwa environment demo saat ini membangun `<link rel="canonical">`, `og:url`, `og:image`, `sitemap-index.xml`, dan `robots.txt` dengan domain `https://dtitansfood.com` dan `robots: index, follow` / `Allow: /` — didokumentasikan untuk keputusan owner.

---

## 2. Asset Integration Register (Batch A–D)

### Batch A — Signature Products (Prioritas Pertama)
| Asset | Recommended Filename | Target Directory | Aspect Ratio | Target Resolution | Consuming Component | Required Source Reference | Current Status | Integration Procedure |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Dimsum Keju Lumer** | `dimsum-keju-lumer.webp` | `src/assets/images/products/` | `4:3` | `1200 × 900` px | `Favorites.astro` (via `products.ts`) | Foto asli Dimsum Keju Lumer bentuk persegi panjang & lelehan keju asli (bukan shumai kukus biasa) | **MISSING** (`image: null`) | Simpan file ke `src/assets/images/products/`, import di `products.ts`, ganti `image: null` -> `dimsumKejuLumer`, set `placeholder: false`, perbarui `alt` deskriptif. |
| **Risoles** | `risoles.webp` | `src/assets/images/products/` | `8:9` / `4:5` | `960 × 1080` px | `Favorites.astro` (via `products.ts`) | Foto asli Risoles goreng renyah dengan potongan isian terlihat jelas | **MISSING** (`image: null`) | Simpan file ke `src/assets/images/products/`, import di `products.ts`, ganti `image: null` -> `risoles`, set `placeholder: false`, perbarui `alt` deskriptif. |
| **Hero Food Spread** | `dtitans-hero-food-spread.webp` | `src/assets/images/hero/` | `3:2` | `1536 × 1024` px | `Hero.astro` | Foto asli *food spread* D'titans Food (akurasi bentuk Dimsum Keju Lumer, Risoles, Tumpeng, tanpa watermark berlebih) | **TEMPORARY** (marketing illustration) | Ganti file di `src/assets/images/hero/dtitans-hero-food-spread.webp`, pertahankan `width={1536} height={1024}`, `loading="eager"`, `fetchpriority="high"`, dan perbarui `alt` sesuai komposisi asli. |

### Batch B — Product & Catering
| Asset | Recommended Filename | Target Directory | Aspect Ratio | Target Resolution | Consuming Component | Required Source Reference | Current Status | Integration Procedure |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Ayam Taliwang** | `ayam-taliwang.webp` | `src/assets/images/products/` | `4:3` | `960 × 720` px | `Favorites.astro` (via `products.ts`) | Foto asli Ayam Taliwang & sambal khas D'titans Food | **TEMPORARY** (`ayam-bakar.jpg`) | Simpan ke `products/`, update import di `products.ts`, set `placeholder: false`. |
| **Kari Ayam** | `kari-ayam.webp` | `src/assets/images/products/` | `4:3` | `960 × 720` px | `Favorites.astro` (via `products.ts`) | Foto asli Kari Ayam kuah santan D'titans Food | **TEMPORARY** (`ayam-pan.jpg`) | Simpan ke `products/`, update import di `products.ts`, set `placeholder: false`. |
| **Paket Lauk Acara** | `paket-lauk-acara.webp` | `src/assets/images/products/` | `4:3` | `960 × 720` px | `Favorites.astro` (via `products.ts`) | Foto asli paket lauk rumahan siap antar D'titans Food | **MISSING** (`image: null`) | Simpan ke `products/`, ganti `image: null` di `products.ts`, set `placeholder: false`. |
| **Tumpeng** | `tumpeng-acara.webp` | `src/assets/images/catering/` | `3:4` / `4:5` | `900 × 1200` px | `Catering.astro` (via `services.ts`) | Foto asli Tumpeng produksi D'titans Food | **TEMPORARY** (`tumpeng.jpg` CC BY-SA 4.0) | Simpan ke `catering/`, update import di `services.ts`, hapus kredit Fidii di `services.ts` & `content.ts` setelah diganti foto asli. |
| **Snack & Camilan Acara** | `snack-camilan-acara.webp` | `src/assets/images/catering/` | `16:10` | `1200 × 750` px | `Catering.astro` (via `services.ts`) | Foto asli sajian Dimsum Keju Lumer & Risoles untuk acara | **MISSING** (`image: null`) | Simpan ke `catering/`, ganti `image: null` di `services.ts`, set `placeholder: false`. |
| **Katering Acara** | `katering-acara.webp` | `src/assets/images/catering/` | `16:10` | `1200 × 750` px | `Catering.astro` (via `services.ts`) | Foto asli hidangan/kemasan katering acara D'titans Food | **TEMPORARY** (`catering.jpg`) | Simpan ke `catering/`, update import di `services.ts`, set `placeholder: false`. |

### Batch C — Brand Documentation
| Asset | Recommended Filename | Target Directory | Aspect Ratio | Target Resolution | Consuming Component | Required Source Reference | Current Status | Integration Procedure |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Cerita Kami** | `dapur-persiapan.webp` | `src/assets/images/story/` | `4:3` | `1200 × 900` px | `OurStory.astro` | Foto asli persiapan dapur, tangan mengolah/mengemas pesanan | **TEMPORARY** (`rempah.jpg`) | Simpan ke `story/`, update import di `OurStory.astro`, perbarui `alt` dan `storyContent.imageCaption` (hapus kata `"Ilustrasi sementara"`). |
| **Gallery (4–6 foto)** | `galeri-01.webp` … `galeri-06.webp` | `src/assets/images/gallery/` | `4:3` | `1200 × 900` px | `Gallery.astro` (via `gallery.ts`) | 4–6 foto dokumentasi asli variasi menu & pengemasan acara (tanpa duplikasi) | **TEMPORARY — Duplicated** (`ayam-pan.jpg`, `ayam-bakar.jpg`) | Simpan ke `gallery/`, daftarkan di `gallery.ts`, perbarui `galleryContent.intro` & `footnote`. Jika belum tersedia saat rilis, set `site.features.gallery = false`. |

### Batch D — Platform Assets
| Asset | Recommended Filename | Target Directory | Aspect Ratio | Target Resolution | Consuming Component | Required Source Reference | Current Status | Integration Procedure |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **GoFood** | `gofood.svg` | `public/images/food-apps/` | `1:1` | SVG | `AvailableOn.astro` (via `site.ts`) | Aset logo resmi GoFood sesuai brand guidelines | **TEMPORARY** (`gojek.svg`) | Simpan SVG ke `public/images/food-apps/`, update `logo` & `href` resmi di `foodApps` (`site.ts`). |
| **GrabFood** | `grabfood.svg` | `public/images/food-apps/` | `1:1` | SVG | `AvailableOn.astro` (via `site.ts`) | Aset logo resmi GrabFood sesuai brand guidelines | **TEMPORARY** (`grab.svg`) | Simpan SVG ke `public/images/food-apps/`, update `logo` & `href` resmi di `foodApps` (`site.ts`). |
| **ShopeeFood** | `shopeefood.svg` | `public/images/food-apps/` | `1:1` | SVG | `AvailableOn.astro` (via `site.ts`) | Aset logo resmi ShopeeFood sesuai brand guidelines | **TEMPORARY** (`shopee.svg`) | Simpan SVG ke `public/images/food-apps/`, update `logo` & `href` resmi di `foodApps` (`site.ts`). |

---

## 3. Contact Safety Audit & Correction Results

### Masalah Sebelumnya
- `site.contactVerified = false` hanya berupa flag pasif; `buildWhatsAppUrl()` tetap mengembalikan `https://wa.me/6281234567890?text=...`, sehingga 13 tautan WhatsApp placeholder tetap aktif di `dist/index.html`, dan 2 tautan `instagram.com/dtitansfood` tetap aktif meski belum terkonfirmasi.

### Perbaikan yang Diimplementasikan
- **File diubah:** `src/data/site.ts`, `src/components/WhatsAppLink.astro`, `src/components/Header.astro`, `src/components/Footer.astro`, `src/styles/global.css`.
- **Mekanisme Independen:**
  1. `contactVerification.whatsappVerified` (`false`) dikontrol oleh `isWhatsAppConfigured()` dan `buildWhatsAppUrl()` (mengembalikan `null` bila `false` atau digit `< 8`). Saat `null`, `WhatsAppLink.astro` dan `Footer.astro` merender elemen `<span>` statis non-interaktif tanpa `href` — **0 tautan `wa.me` placeholder di `dist/index.html`**.
  2. `contactVerification.instagramVerified` (`false`) dikontrol oleh `isInstagramConfigured()`. Saat `false`, `Header.astro` (mobile menu) dan `Footer.astro` merender `<span class="contact-pending">Instagram (segera aktif)</span>` tanpa `href`.
  3. `foodApps` (`GoFood`, `GrabFood`, `ShopeeFood`) dikontrol secara independen oleh `isConfiguredUrl(app.href)`. Selama `href: "#"`, `AvailableOn.astro` merender `<div class="platform">` non-interaktif.

---

## 4. Domain Configuration & Indexing Audit

| Konfigurasi | Lokasi Kode | Nilai Saat Ini | Temuan & Rekomendasi |
| --- | --- | --- | --- |
| **Astro `site`** | `astro.config.mjs:6` | `"https://dtitansfood.com"` | Dipakai `@astrojs/sitemap`, `Astro.site`, dan `robots.txt.ts`. Perlu konfirmasi apakah `https://dtitansfood.com` adalah domain produksi final. |
| **Site URL metadata** | `src/data/site.ts:6` | `"https://dtitansfood.com"` | Harus disinkronkan dengan `astro.config.mjs`. |
| **Canonical & OG URLs** | `src/layouts/BaseLayout.astro:16-17, 56-59` | `https://dtitansfood.com/` & `https://dtitansfood.com/og-image.jpg` | Pada environment demo (`dtitansfood.demo.kalsara.id`), canonical & OG tetap menunjuk ke `dtitansfood.com`. Selain itu, `public/og-image.jpg` perlu diganti foto asli saat R2-E. |
| **Meta Robots** | `src/layouts/BaseLayout.astro:29` | `<meta name="robots" content="index, follow" />` | Mengizinkan indexing. **Rekomendasi:** pada build demo/staging (`dtitansfood.demo.kalsara.id`), pertimbangkan `noindex, nofollow` (via env flag) agar URL demo tidak terindeks mesin pencari sebelum peluncuran resmi. |
| **`robots.txt` & Sitemap** | `src/pages/robots.txt.ts` | `Allow: /` + `Sitemap: https://dtitansfood.com/sitemap-index.xml` | Konsisten dengan domain `site`, namun pada staging/demo sebaiknya `Disallow: /` jika tidak ingin di-crawl. *(Tidak diubah tanpa persetujuan owner.)* |

---

## 5. Verification Results

- `npm run check` (`ASTRO_TELEMETRY_DISABLED=1`): **PASS** (`Result (25 files): 0 errors, 0 warnings, 0 hints`).
- `npm run build` (`ASTRO_TELEMETRY_DISABLED=1`): **PASS** (`1 page(s) built in 3.14s`, `sitemap-index.xml` & `robots.txt` dibuat di `dist/`).
- **Audit Output `dist/index.html`:**
  - `wa.me` active links: **0** (terblokir aman selama `whatsappVerified: false`).
  - `instagram.com` active links: **0** (terblokir aman selama `instagramVerified: false`).
  - `href="#"` links: **0**.
- **Responsive Browser Verification (`375px`–`1920px`):** **PENDING** (menunggu inspeksi browser di luar sandbox).

---

## 6. Remaining Production Blockers

1. **Aset Batch A dari Owner:** Foto asli `Dimsum Keju Lumer` (`4:3`), `Risoles` (`8:9`/`4:5`), dan (jika siap) pembaruan `Hero Food Spread` (`3:2`).
2. **Aset Batch B–D:** Foto asli produk pendukung, katering, dapur (`Cerita Kami`), galeri (`4–6` foto), dan logo resmi GoFood/GrabFood/ShopeeFood.
3. **Konfirmasi Kontak & Domain:** Nomor WhatsApp resmi, URL Instagram resmi, URL merchant food-app, dan konfirmasi domain `https://dtitansfood.com` + kebijakan indexing demo.
4. **Verifikasi Visual Browser:** Inspeksi manual `npm run preview` pada `375px`–`1920px`.
