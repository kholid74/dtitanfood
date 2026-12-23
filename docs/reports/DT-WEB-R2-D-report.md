# DT-WEB-R2-D — Layout Integration & Technical Quality Control Report

**Proyek:** D'titans Food Landing Page (`https://dtitansfood.demo.kalsara.id/`)  
**Fase:** R2-D (Layout Integration & Technical Quality Control)  
**Klasifikasi Status:** **Layout integration candidate — photography, contact configuration, and final visual acceptance pending.**  
**Tanggal:** 23 Desember 2026

---

## 1. Executive Summary

Fase **DT-WEB-R2-D** menyelesaikan koreksi penempatan produk (*Tumpeng* dihapus dari `Favorites` dan dipertahankan sebagai fitur utama di `Catering`), mengaudit `Header`, `Hero`, dan `Footer`, menyiapkan pengaman toggle fitur `Gallery` agar tidak meninggalkan anchor rusak, membersihkan CSS usang, serta memisahkan konfigurasi kontak provisional dari rilis produksi.

Seluruh pemeriksaan build dan HTML statis (`astro check`, `astro build`, heading hierarchy, internal anchors, `alt` teks, dan encoding WhatsApp) berstatus **PASS**. Verifikasi visual browser nyata (`375px`–`1920px`) berstatus **PENDING** karena Chrome headless mengalami `ETIMEDOUT` di dalam sandbox Windows.

---

## 2. Modified-File Inventory

| File | Perubahan |
| --- | --- |
| `src/data/products.ts` | Menghapus item `Tumpeng` dari `Favorites` sehingga supporting products menjadi 3 item (`Ayam Taliwang`, `Kari Ayam`, `Paket Lauk Acara`). |
| `src/data/site.ts` | Menambahkan `contactVerified: false`, `features: { gallery: true }`, filter dinamis `navigation` berdasarkan `features.gallery`, dan merapikan copy `site.description` & `socialImageAlt`. |
| `src/pages/index.astro` | Merender `<Gallery />` secara kondisional berdasarkan `site.features.gallery`. |
| `src/components/OurStory.astro` | Merender tautan `#galeri` secara kondisional berdasarkan `site.features.gallery` agar tidak ada anchor rusak jika Galeri disembunyikan. |
| `src/components/Hero.astro` | Menyederhanakan copy `.hero-services-note` menjadi `"Masakan rumahan untuk harian & acara."`. |
| `src/components/AvailableOn.astro` | Menghapus `aria-disabled="true"` pada `<div>` non-interaktif sehingga memakai markup statis semantis. |
| `src/styles/global.css` | Menyesuaikan `.supporting-grid` desktop menjadi `repeat(3, minmax(0, 1fr))` dan menghapus aturan usang (`.service-photo`, `.menu-photo`, `@keyframes block-in`). |

---

## 3. Outstanding R2-C Correction Matrix

| Komponen / Area | Keputusan | Bukti & Catatan |
| --- | --- | --- |
| **Header** (`Header.astro`) | **KEEP** | Logo transparan (`logo_transparent.png`), 5 link navigasi, sticky header, CTA mobile/desktop terlihat jelas, dan `<dialog id="mobile-menu">` aksesibel dengan `Escape`. |
| **Hero** (`Hero.astro`) | **KEEP** (minor copy QC) | Headline `"Sajian Lezat untuk Setiap Momen."`, foto `3:2` utuh (`object-fit: contain`), split 40:60, dan CTA WhatsApp tetap utuh; `.hero-services-note` dirapikan. |
| **Footer** (`Footer.astro`) | **KEEP** | Latar `#552D1C`, logo terang transparan (`logo_transparent_v2.png`), hierarki navigasi & kontak jelas, dan tap target `>= 44px` dengan garis bawah. |
| **Favorites Tumpeng Removal** | **DONE** | Tumpeng dihapus dari `Favorites` (`products.ts`), dipertahankan di `Catering`, dan `.supporting-grid` disesuaikan menjadi 3 kolom desktop. |
| **Available On Non-Interactive** | **DONE** | Menggunakan `<div class="platform">` statis tanpa `href="#"` atau `aria-disabled` yang tidak diperlukan. |

---

## 4. Final Section Inventory (`src/pages/index.astro`)

| No | Seksi / ID | Komponen | Latar | Status |
| --- | --- | --- | --- | --- |
| 0 | Header | `Header.astro` | Warm Ivory (`#F7F1E7`) | **PASS** (aktif) |
| 1 | `#beranda` | `Hero.astro` | Warm Ivory (`#F7F1E7`) | **PASS** (*provisional hero illustration*) |
| 2 | `#favorit` | `Favorites.astro` | White (`#FFFFFF`) | **PASS** (Featured 60:40 + 3 Supporting, *provisional assets*) |
| 3 | `#katering` | `Catering.astro` | Chocolate Brown (`#552D1C`) | **PASS** (1+2 asimetris, *provisional assets*) |
| 4 | `#cerita` | `OurStory.astro` | Warm Ivory (`#F7F1E7`) | **PASS** (*temporary kitchen photo*) |
| 5 | `#kenapa-kami` | `WhyChooseUs.astro` | White (`#FFFFFF`) | **PASS** (3 poin terverifikasi) |
| 6 | `#galeri` | `Gallery.astro` | Warm Ivory (`#F7F1E7`) | **PASS** (*provisional duplicated assets; siap di-toggle via `site.features.gallery`*) |
| 7 | `#ebook` | `Ebook.astro` | — | **NOT APPLICABLE** (ditangguhkan) |
| 8 | `#cara-pesan` | `HowToOrder.astro` | White (`#FFFFFF`) | **PASS** (3 langkah + 1 CTA WhatsApp) |
| 9 | `#tersedia` | `AvailableOn.astro` | Warm Ivory (`#F7F1E7`) | **PASS** (statis non-interaktif tepat sebelum Footer) |
| 10 | Footer | `Footer.astro` | Chocolate Brown (`#552D1C`) | **PASS** (logo terang transparan, navigasi, kontak) |

---

## 5. Consolidated Asset Replacement Manifest (Persiapan R2-E)

**Arahan Fotografi R2-E:** Cahaya siang natural yang hangat (*natural warm daylight*), tekstur makanan realistis, latar netral hangat (piring keramik, linen, kayu alami), bentuk & isi produk akurat, styling sederhana, dan grading warna konsisten.

| Asset / Purpose | Product / Service | Existing Path & Status | Target Ratio | Target Resolution | Intended Crop & Focal Point | Source Reference Needed | Priority | Licensing / Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Hero** | Sajian lengkap D'titans Food | `src/assets/images/hero/dtitans-hero-food-spread.webp` (**TEMPORARY**) | `3:2` | `1536 × 1024` px | Wide spread seluruh menu tanpa crop pinggir; logo halus atau tanpa watermark berlebih | Foto spread asli studio/dapur D'titans Food | **P0** | Ilustrasi sementara; jangan dipakai untuk rilis final |
| **Favorites** (Primary) | Dimsum Keju Lumer | `null` (**MISSING — Provisional**) | `4:3` | `1200 × 900` px | Close-up bentuk persegi panjang & lelehan keju asli, fokus di tengah | Foto asli Dimsum Keju Lumer D'titans Food | **P0** | Dilarang substitusi shumai kukus biasa |
| **Favorites** (Secondary) | Risoles | `null` (**MISSING — Provisional**) | `8:9` / `4:5` | `960 × 1080` px | Potongan risoles renyah memperlihatkan isian gurih | Foto asli Risoles D'titans Food | **P0** | Dilarang substitusi foto sup |
| **Catering** (Primary) | Tumpeng & Pesanan Acara | `src/assets/images/catering/tumpeng.jpg` (**TEMPORARY**) | `3:4` / `4:5` | `900 × 1200` px | Sudut 45° menampilkan puncak tumpeng dan lauk pendamping utuh | Foto tumpeng asli D'titans Food | **P1** | Saat ini CC BY-SA 4.0 (Fidii) |
| **Catering** (Supporting) | Snack & Camilan Acara | `null` (**MISSING — Provisional**) | `16:10` | `1200 × 750` px | Snack box / piring saji berisi Dimsum Keju Lumer & Risoles | Foto asli paket snack acara | **P1** | — |
| **Favorites** (Supporting) | Ayam Taliwang | `src/assets/images/products/ayam-bakar.jpg` (**TEMPORARY**) | `4:3` | `960 × 720` px | Ayam Taliwang berbumbu merah-bakar + sambal di piring netral | Foto asli Ayam Taliwang D'titans Food | **P1** | Stok sementara |
| **Favorites** (Supporting) | Kari Ayam | `src/assets/images/gallery/ayam-pan.jpg` (**TEMPORARY**) | `4:3` | `960 × 720` px | Semangkuk Kari Ayam santan hangat | Foto asli Kari Ayam D'titans Food | **P1** | Stok sementara (juga dipakai sementara di Gallery) |
| **Cerita Kami** | Aktivitas dapur & kemasan | `src/assets/images/story/rempah.jpg` (**TEMPORARY**) | `4:3` | `1200 × 900` px | Tangan menyiapkan masakan / pengemasan pesanan rapi | Foto asli dapur D'titans Food | **P1** | Stok sementara |
| **Gallery** | Dokumentasi sajian & acara | `ayam-pan.jpg`, `ayam-bakar.jpg` (**TEMPORARY — Duplicated**) | `4:3` | `1200 × 900` px (4–6 foto) | Variasi hidangan & pengemasan acara tanpa duplikasi | 4–6 foto asli unik D'titans Food | **P2** | Jika belum tersedia saat rilis, set `site.features.gallery = false` |
| **Favorites** (Supporting) | Paket Lauk Acara | `null` (**MISSING — Provisional**) | `4:3` | `960 × 720` px | Susunan lauk rumahan dalam wadah saji siap antar | Foto asli paket lauk acara | **P2** | — |
| **Catering** (Supporting) | Katering Acara | `src/assets/images/catering/catering.jpg` (**TEMPORARY**) | `16:10` | `1200 × 750` px | Wadah/kemasan katering acara rumahan | Foto asli katering acara D'titans Food | **P2** | Stok sementara |
| **Available On** | GoFood, GrabFood, ShopeeFood | `public/images/food-apps/{gojek,grab,shopee}.svg` (**TEMPORARY**) | `1:1` | SVG | Ikon resmi proporsional dengan padding seragam | Aset logo resmi masing-masing platform | **P3** | Patuhi brand guidelines resmi platform |

---

## 6. Contact & Release Configuration Checklist (`src/data/site.ts`)

| Item Konfigurasi | Nilai Saat Ini | Status Verifikasi | Tindakan Sebelum Produksi |
| --- | --- | --- | --- |
| `site.contactVerified` | `false` | **PENDING** | Ubah ke `true` setelah seluruh kontak di bawah terisi & diverifikasi. |
| **Nomor WhatsApp Resmi** (`whatsappNumber`) | `6281234567890` (Placeholder) | **PENDING (Blocker)** | Ganti dengan nomor WhatsApp bisnis D'titans Food (format `628...`). |
| **URL Instagram Resmi** (`instagramUrl`) | `https://instagram.com/dtitansfood` | **PENDING** | Konfirmasi kepemilikan handle & URL resmi. |
| **URL Merchant GoFood** (`foodApps[0].href`) | `#` (Non-interaktif) | **PENDING** | Isi URL merchant GoFood resmi saat sudah aktif. |
| **URL Merchant GrabFood** (`foodApps[1].href`) | `#` (Non-interaktif) | **PENDING** | Isi URL merchant GrabFood resmi saat sudah aktif. |
| **URL Merchant ShopeeFood** (`foodApps[2].href`) | `#` (Non-interaktif) | **PENDING** | Isi URL merchant ShopeeFood resmi saat sudah aktif. |
| **Domain Produksi & Indexing** (`astro.config.mjs`, `site.url`) | `https://dtitansfood.com` | **PENDING** | Konfirmasi domain final produksi vs kebijakan indexing lingkungan demo (`robots.txt.ts` & `BaseLayout.astro`). |

---

## 7. Responsive & Browser Verification Matrix

- **Status Verifikasi Browser:** **PENDING** — Headless Chrome (`C:\Program Files\Google\Chrome\Application\chrome.exe --headless=new`) gagal dijalankan di dalam sandbox Windows (`ETIMEDOUT` pada `upgrade_util_win.cc`), dan Playwright/Edge CLI tidak terpasang.
- **Screenshots:** **Tidak tersedia** dari run R2-D ini.

| Viewport | Layout Target | Status | Checklist Verifikasi Manual Owner (`npm run preview`) |
| --- | --- | --- | --- |
| **375px** | 1 kolom vertikal; Featured `4:3`, Supporting 1 col, Catering 1+2 stack | **PENDING** | Cek tidak ada horizontal scroll, teks `>= 13px`, tombol WA mudah ditekan. |
| **430px** | 1 kolom vertikal; mobile header CTA + Menu button rapi | **PENDING** | Cek proporsi Hero `3:2` dan keterbacaan placeholder produk. |
| **768px** | Hero 1 kolom; Favorites Featured 60:40 (`4:3` & `8:9`), Supporting 3 col; Why & Order 3 col | **PENDING** | Cek batas atas/bawah 2 foto Featured sejajar dan 3 kolom Supporting tidak sempit. |
| **1024px** | Hero split 40:60; Catering 1+2 (`3:4` primary + `16:10` stack); Desktop nav aktif | **PENDING** | Cek tinggi primary Catering seimbang dengan 2 item kanan. |
| **1440px** | Kontainer `82rem` terpusat; ritme antar seksi seimbang | **PENDING** | Cek konsistensi gutter, ukuran font display, dan tidak ada ruang kosong berlebih. |
| **1920px** | Kontainer `82rem` terpusat tanpa peregangan berlebih | **PENDING** | Cek keselarasan margin kiri/kanan dan kontras seluruh seksi. |

---

## 8. Technical Verification Results

| Pemeriksaan | Hasil | Detail |
| --- | --- | --- |
| `npm run check` (`ASTRO_TELEMETRY_DISABLED=1`) | **PASS** | `Result (25 files): 0 errors, 0 warnings, 0 hints`. |
| `npm run build` (`ASTRO_TELEMETRY_DISABLED=1`) | **PASS** | `1 page(s) built in 2.64s`, `sitemap-index.xml` & `robots.txt` dibuat di `dist/`, 27 varian gambar WebP teroptimasi. |
| Lint / Automated Test Suites | **NOT APPLICABLE** | Tidak ada script lint atau unit test terkonfigurasi di `package.json`. |
| Semantic HTML & Heading Hierarchy (`dist/index.html`) | **PASS** | `1` `<h1>`, `9` `<h2>`, `<h3>`/`<h4>` berurutan tanpa loncatan level. |
| Internal Anchors (`dist/index.html`) | **PASS** | `23` internal anchor (`#...`), `0` broken anchors. |
| Image `alt` Attributes (`dist/index.html`) | **PASS** | `13` elemen `<img>`, `0` missing `alt`. |
| WhatsApp Links Encoding (`dist/index.html`) | **PASS** | `13` tautan `https://wa.me/...`, seluruhnya ter-encode dengan `?text=`. |
| Live Browser Accessibility / Lighthouse | **PENDING** | Belum diukur di browser nyata (memerlukan inspeksi browser di luar sandbox). |

---

## 9. Remaining Production Blockers

1. **Fotografi Asli (Fase R2-E):** Seluruh placeholder (`Dimsum Keju Lumer`, `Risoles`, `Paket Lauk Acara`, `Snack & Camilan Acara`) dan foto stok sementara (`Hero`, `Tumpeng`, `Ayam Taliwang`, `Kari Ayam`, `Cerita Kami`, `Gallery`, `Katering Acara`) wajib diganti sebelum rilis publik.
2. **Konfigurasi Kontak Resmi:** Nomor WhatsApp bisnis (`6281234567890` masih placeholder), URL Instagram, dan tautan merchant GoFood/GrabFood/ShopeeFood belum dikonfirmasi pemilik.
3. **Verifikasi Visual Browser Nyata:** Inspeksi manual `npm run preview` pada `375px`–`1920px` oleh owner sebelum melanjutkan ke **R2-E** atau rilis produksi.
