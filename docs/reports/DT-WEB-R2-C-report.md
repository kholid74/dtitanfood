# DT-WEB-R2-C — Brand & Supporting Sections Implementation Report

**Proyek:** D'titans Food Landing Page (`https://dtitansfood.demo.kalsara.id/`)  
**Fase:** R2-C (Brand & Supporting Sections)  
**Tanggal:** 23 Desember 2026

---

## 1. Executive Summary

Implementasi **DT-WEB-R2-C** menyelaraskan seluruh seksi pendukung (`Cerita Kami`, `Kenapa Memesan`, `Galeri`, `Cara Pesan`, dan `Available On`) agar konsisten dengan arah **Warm Artisan Kitchen**, tanpa menyentuh maupun meregresi hasil **R2-B/R2-B.1** (`Favorites.astro` dan `Catering.astro`):

1. **Menghilangkan blok Caramel penuh (`#C98A48`) pada `Kenapa Memesan` (`WhyChooseUs.astro`):** Latar diubah ke `#FFFFFF` dengan aksen angka Caramel Ink (`#8B5A28`) dan diringkas menjadi **3 alasan terverifikasi** tanpa klaim kesegaran/sertifikasi yang belum disepakati.
2. **Menghilangkan duplikasi foto & aset tidak relevan di `Galeri` (`Gallery.astro`, `gallery.ts`):** Menghapus duplikat foto `Tumpeng` dan `Catering` serta stok kue/puding/sup; kini menampilkan **2 foto kuliner sementara** yang relevan sambil menunggu foto asli di fase **R2-E**.
3. **Menyederhanakan `Cerita Kami` (`OurStory.astro`) & `Cara Pesan` (`HowToOrder.astro`):** Menghapus pull-quote puitis, drop-cap dekoratif, dan klaim proses produksi di `Cerita Kami`; meringkas `Cara Pesan` menjadi **3 langkah** (`01` Pilih menu/konsultasi, `02` Hubungi via WhatsApp, `03` Konfirmasi pesanan) dengan 1 CTA utama.
4. **Mengaktifkan kembali `Available On` (`AvailableOn.astro`) tepat sebelum `Footer`:** Menampilkan `GoFood`, `GrabFood`, dan `ShopeeFood` dalam bar ringkas non-interaktif (`aria-disabled="true"`) sampai URL merchant resmi tersedia.
5. **E-book tetap ditangguhkan:** Seksi `#ebook` tetap dinonaktifkan di `src/pages/index.astro` sampai sampul dan info publikasi resmi tersedia.

---

## 2. List of Modified Files

| File | Perubahan |
| --- | --- |
| `src/pages/index.astro` | Mengaktifkan kembali import dan render `<AvailableOn />` tepat sebelum `<Footer />` (dengan `<Ebook />` tetap di-comment). |
| `src/data/site.ts` | Mengurutkan `foodApps` menjadi `GoFood`, `GrabFood`, `ShopeeFood` dengan `href: "#"` non-navigating. |
| `src/data/gallery.ts` | Mengurangi item dari 6 menjadi 2 foto kuliner sementara (`ayam-pan.jpg`, `ayam-bakar.jpg`) tanpa duplikasi `Catering` maupun foto kue/puding/sup. |
| `src/data/content.ts` | Memperbarui `storyContent`, `whyContent` (3 poin terverifikasi), `galleryContent`, `orderContent` (3 langkah), dan `availableContent` dengan Bahasa Indonesia natural tanpa italic berlebih. |
| `src/components/OurStory.astro` | Menyederhanakan markup (`h2.section-heading`, 2 paragraf ringkas, link ke `#galeri`, foto + caption). |
| `src/components/WhyChooseUs.astro` | Merender 3 poin dengan nomor indeks `01`–`03` di atas grid putih bersih. |
| `src/components/Gallery.astro` | Merender grid 2 kolom yang seimbang untuk 2 foto kurasi sementara + footnote jujur. |
| `src/components/HowToOrder.astro` | Menggunakan `h2.section-heading` dan 3 langkah pemesanan ringkas. |
| `src/components/AvailableOn.astro` | Menghapus `<em>` italic dari `h2.available-title`. |
| `src/styles/global.css` | Menambahkan `.section-heading`, mengubah `.why` ke latar `#FFFFFF` (3 kolom desktop), menyederhanakan `.story` (tanpa border L dekoratif), `.gallery-grid` (2 kolom `4:3`), `.order-steps` (3 kolom desktop), dan memperjelas ukuran `.platform-note` (`0.75rem`). |

---

## 3. Updated Section Inventory (`src/pages/index.astro`)

| Urutan | Seksi / ID | Komponen | Latar | Status |
| --- | --- | --- | --- | --- |
| 0 | Header | `Header.astro` | Ivory (`#F7F1E7`) | Aktif (sticky) |
| 1 | `#beranda` | `Hero.astro` | Ivory (`#F7F1E7`) | Aktif (split 40:60, foto `3:2`) |
| 2 | `#favorit` | `Favorites.astro` | White (`#FFFFFF`) | Aktif (Featured 60:40 + 4 Supporting, *provisional assets*) |
| 3 | `#katering` | `Catering.astro` | Chocolate (`#552D1C`) | Aktif (1+2 asimetris, *provisional assets*) |
| 4 | `#cerita` | `OurStory.astro` | Ivory (`#F7F1E7`) | Aktif (*temporary kitchen photo*) |
| 5 | `#kenapa-kami` | `WhyChooseUs.astro` | White (`#FFFFFF`) | Aktif (3 alasan terverifikasi, aksen Caramel Ink) |
| 6 | `#galeri` | `Gallery.astro` | Ivory (`#F7F1E7`) | Aktif (2 foto kurasi sementara) |
| 7 | `#ebook` | `Ebook.astro` | — | **Ditangguhkan** (di-comment di `index.astro`) |
| 8 | `#cara-pesan` | `HowToOrder.astro` | White (`#FFFFFF`) | Aktif (3 langkah + CTA WhatsApp) |
| 9 | `#tersedia` | `AvailableOn.astro` | Ivory (`#F7F1E7`) | Aktif tepat sebelum Footer (`aria-disabled="true"`) |
| 10 | Footer | `Footer.astro` | Chocolate (`#552D1C`) | Aktif (logo terang transparan, navigasi, kontak) |

---

## 4. Consolidated Asset Replacement Manifest (Target Fase R2-E)

| Purpose / Section | Product or Service | Current Asset & Status | Recommended Composition | Aspect Ratio | Target Resolution | Priority |
| --- | --- | --- | --- | --- | --- | --- |
| **Hero** | Sajian lengkap D'titans Food | `dtitans-hero-food-spread.webp` (**TEMPORARY**) | Foto asli *food spread* D'titans Food (Dimsum Keju Lumer bentuk asli, Risoles, Tumpeng, dll.) dengan branding lebih halus. | `3:2` | `1536 × 1024` px | **P0** |
| **Favorites** (Primary) | Dimsum Keju Lumer | `null` (**MISSING — Provisional**) | Close-up Dimsum Keju Lumer bentuk & kemasan asli, cahaya siang natural. | `4:3` | `1200 × 900` px | **P0** |
| **Favorites** (Secondary) | Risoles | `null` (**MISSING — Provisional**) | Risoles goreng renyah dengan potongan isian terlihat jelas. | `4:5` / `8:9` | `960 × 1080` px | **P0** |
| **Catering** (Primary) | Tumpeng & Pesanan Acara | `tumpeng.jpg` (**TEMPORARY** CC BY-SA 4.0) | Foto tumpeng asli produksi D'titans Food. | `3:4` / `4:5` | `900 × 1200` px | **P1** |
| **Catering** (Supporting) | Snack & Camilan Acara | `null` (**MISSING — Provisional**) | Tata saji snack box / piring berisi Dimsum Keju Lumer & Risoles. | `16:10` | `1200 × 750` px | **P1** |
| **Favorites** (Supporting) | Ayam Taliwang | `ayam-bakar.jpg` (**TEMPORARY**) | Ayam Taliwang asli D'titans Food dengan bumbu & sambal khas. | `4:3` | `960 × 720` px | **P1** |
| **Favorites** (Supporting) | Kari Ayam | `ayam-pan.jpg` (**TEMPORARY**) | Semangkuk Kari Ayam santan asli D'titans Food. | `4:3` | `960 × 720` px | **P1** |
| **Cerita Kami** | Persiapan dapur & kemasan | `rempah.jpg` (**TEMPORARY**) | Foto autentik tangan menyiapkan bahan/mengemas pesanan di dapur D'titans Food. | `4:3` | `1200 × 900` px | **P1** |
| **Gallery** | Dokumentasi sajian acara | `ayam-pan.jpg`, `ayam-bakar.jpg` (**TEMPORARY**) | 4–6 foto asli variasi menu & hasil pengantaran acara (tanpa duplikasi). | `4:3` | `1200 × 900` px | **P2** |
| **Favorites** (Supporting) | Paket Lauk Acara | `null` (**MISSING — Provisional**) | Susunan lauk rumahan dalam wadah saji siap antar. | `4:3` | `960 × 720` px | **P2** |
| **Catering** (Supporting) | Katering Acara | `catering.jpg` (**TEMPORARY**) | Hidangan katering acara dalam kemasan/wadah D'titans Food. | `16:10` | `1200 × 750` px | **P2** |
| **Available On** | GoFood, GrabFood, ShopeeFood | `public/images/food-apps/*.svg` (**TEMPORARY**) | Aset logo resmi masing-masing platform pesan antar. | `1:1` | SVG | **P3** |

---

## 5. Technical Verification & Screenshots

- `npm run check` (`ASTRO_TELEMETRY_DISABLED=1`): **Result (25 files): 0 errors, 0 warnings, 0 hints.**
- `npm run build` (`ASTRO_TELEMETRY_DISABLED=1`): **1 page(s) built in 3.09s**, `sitemap-index.xml` dibuat di `dist/`, selesai tanpa error.
- **Screenshots & Browser Verification (`375px`, `430px`, `768px`, `1024px`, `1440px`, `1920px`):** **Pending** — tooling browser/Playwright (`msedge`, `chrome`, `playwright`) tidak tersedia di lingkungan sandbox ini. Verifikasi visual penuh di browser nyata diperlukan sebelum fase akhir.

---

## 6. Outstanding Blockers & Decisions Requiring Owner Approval

1. **Persetujuan Visual R2-C:** Mohon tinjau tampilan lengkap melalui `npm run preview` sebelum mengizinkan lanjut ke **DT-WEB-R2-D** (Final Integration & Quality Control).
2. **Keputusan Aset untuk R2-E:** Kapan foto asli *Dimsum Keju Lumer*, *Risoles*, *Tumpeng*, dan dokumentasi dapur tersedia untuk menggantikan placeholder sementara.
3. **Kontak & Tautan Resmi:** Nomor WhatsApp (`6281234567890` di `src/data/site.ts`), tautan Instagram, serta tautan GoFood/GrabFood/ShopeeFood masih memakai placeholder.
