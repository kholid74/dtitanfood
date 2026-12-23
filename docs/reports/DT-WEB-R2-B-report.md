# DT-WEB-R2-B — Implementation Report (Product & Catering Refinement)

**Proyek:** D'titans Food Landing Page (`https://dtitansfood.demo.kalsara.id/`)  
**Fase:** R2-B (Product & Catering Refinement — `Favorites.astro` & `Catering.astro`)  
**Status Visual:** **Provisional** (menunggu foto asli untuk beberapa produk & layanan)  
**Tanggal:** 23 Desember 2026

---

## 1. Implementation Summary

Implementasi **DT-WEB-R2-B** memfokuskan perubahan hanya pada seksi **Menu Andalan** (`#favorit`) dan **Katering & Pesanan Acara** (`#katering`), tanpa menyentuh seksi lain (`Header`, `Hero`, `OurStory`, `WhyChooseUs`, `Gallery`, `HowToOrder`, `Footer`, maupun aktivasi `AvailableOn` yang masuk lingkup R2-C):

1. **Favorites (`src/components/Favorites.astro`):**
   - Mengganti daftar vertikal seragam 6 baris (`01`–`06`) menjadi komposisi editorial bertingkat:
     - **Featured Showcase (~60:40 pada desktop `>= 768px`):** `Dimsum Keju Lumer` (primary) dan `Risoles` (secondary) dengan foto `4:3`, judul `22–28px`, deskripsi ringkas, dan link WhatsApp kontekstual.
     - **Supporting Grid (`2` kolom di `>= 640px`, `4` kolom di `>= 1024px`):** `Ayam Taliwang`, `Kari Ayam`, `Tumpeng`, dan `Paket Lauk Acara` dalam layout editorial ringkas tanpa kartu berat atau pill badge.
   - Menghilangkan gambar yang tidak relevan (`sup.jpg`, `hero.jpg`, `catering.jpg`) dari `Dimsum Keju Lumer`, `Risoles`, dan `Paket Lauk Acara`, menggantinya dengan **neutral development placeholder** (`Dokumentasi Menyusul` / `Foto Menyusul`) yang jelas.
2. **Catering (`src/components/Catering.astro`):**
   - Mengganti 3 kolom setara menjadi komposisi asimetris **1 + 2** di atas latar Chocolate Brown (`#552D1C`):
     - **Primary Feature (kiri):** `Tumpeng & Pesanan Acara` (`4:3` dominan).
     - **Supporting Features (kanan, bertumpuk dengan hairline divider):** `Snack & Camilan Acara` (Dimsum Keju Lumer & Risoles, memakai neutral placeholder) dan `Katering Acara` (`catering.jpg`).
   - Memusatkan aksi ke **1 CTA utama tingkat seksi** (`Konsultasi Pesanan Acara via WhatsApp`) dan menghapus blok `practicalInfo` yang memuat klaim belum terverifikasi (`Area Layanan`, `100% Bahan Halal & Dimasak Segar`, dsb.).

---

## 2. List of Modified Files

| File | Perubahan |
| --- | --- |
| `src/data/products.ts` | Menambahkan `tier` (`primary` / `secondary` / `supporting`), mengizinkan `image: ImageMetadata | null`, mengganti nama ke `Dimsum Keju Lumer` & `Risoles`, serta mengganti placeholder tidak relevan dengan `image: null`. |
| `src/data/services.ts` | Menambahkan `role` (`primary` / `supporting`), memperbarui `Tumpeng & Pesanan Acara`, serta mengganti `Snack & Camilan Acara` ke `image: null` (neutral placeholder). |
| `src/data/content.ts` | Memperbarui `favoritesContent` dan `cateringContent` (menghapus `<em>` italic berlebih, menghapus `practicalInfo` yang belum terkonfirmasi, menyederhanakan CTA). |
| `src/components/Favorites.astro` | Merombak markup dari `<ol class="menu-ledger">` menjadi `.favorites-head`, `.favorites-featured` (60:40), dan `.favorites-supporting` (grid pendukung). |
| `src/components/Catering.astro` | Merombak markup menjadi `.catering-head` (dengan 1 CTA utama) dan `.catering-asymmetric` (1 primary + 2 supporting). |
| `src/styles/global.css` | Memperbarui hanya selector `.favorites*`, `.featured-*`, `.supporting-*`, `.media-placeholder*`, `.catering*`, dan `.service-*` beserta aturan responsifnya. |

---

## 3. Asset Replacement Manifest

| Product / Service Name | Current Asset | Asset Status | Reason for Replacement | Recommended Photographic Composition | Aspect Ratio | Target Resolution | Priority |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Dimsum Keju Lumer** (`Favorites`) | `null` (Neutral placeholder) | **MISSING — Provisional** | Tidak ada foto asli; dilarang memakai shumai kukus biasa / foto buffet. | Close-up Dimsum Keju Lumer bentuk persegi panjang/kemasan asli di piring keramik dengan cahaya siang natural. | `4:3` | `1200 × 900` px | **P0** |
| **Risoles** (`Favorites`) | `null` (Neutral placeholder) | **MISSING — Provisional** | Tidak ada foto asli (`sup.jpg` dilarang karena foto sup). | Risoles goreng renyah di piring netral/kayu, 1–2 potong dibelah memperlihatkan isian. | `4:3` | `1080 × 810` px | **P0** |
| **Snack & Camilan Acara** (`Catering`) | `null` (Neutral placeholder) | **MISSING — Provisional** | Belum ada foto gabungan snack box / sajian Dimsum Keju Lumer & Risoles. | Tata saji snack box atau piring saji berisi Dimsum Keju Lumer dan Risoles untuk acara. | `16:10` | `1200 × 750` px | **P1** |
| **Tumpeng & Pesanan Acara** (`Catering` & `Favorites`) | `src/assets/images/catering/tumpeng.jpg` | **TEMPORARY** | Foto Wikimedia Commons (Fidii / CC BY-SA 4.0), bukan produksi D'titans Food. | Foto tumpeng asli D'titans Food dari sudut 45° dengan pencahayaan siang hangat. | `4:3` | `1200 × 900` px | **P1** |
| **Ayam Taliwang** (`Favorites`) | `src/assets/images/products/ayam-bakar.jpg` | **TEMPORARY** | Foto stok ayam panggang umum (bukan Ayam Taliwang autentik). | Ayam Taliwang berbumbu merah-bakar di piring saji dengan sambal/lalapan. | `4:3` | `960 × 720` px | **P1** |
| **Kari Ayam** (`Favorites`) | `src/assets/images/gallery/ayam-pan.jpg` | **TEMPORARY** | Foto stok olahan ayam umum, belum menampilkan kuah kari santan khas. | Semangkuk Kari Ayam hangat dengan kuah santan kental dan taburan bawang goreng. | `4:3` | `960 × 720` px | **P1** |
| **Paket Lauk Acara** (`Favorites`) | `null` (Neutral placeholder) | **MISSING — Provisional** | Foto `hero.jpg` lama adalah steak Barat (tidak relevan). | Susunan 2–3 lauk rumahan dalam wadah saji/kemasan rapi siap antar. | `4:3` | `960 × 720` px | **P2** |
| **Katering Acara** (`Catering`) | `src/assets/images/catering/catering.jpg` | **TEMPORARY** | Foto stok buffet bergaya hotel, kurang mencerminkan *home catering*. | Hidangan katering D'titans Food dalam kemasan acara / wadah saji rumah yang hangat. | `16:10` | `1200 × 750` px | **P2** |

---

## 4. Before-and-After Visual Comparison (Struktural)

| Aspek | Sebelum (Baseline) | Sesudah (R2-B) |
| --- | --- | --- |
| **Menu Andalan (`#favorit`)** | 1 kolom sticky kiri + 6 baris daftar identik di kanan (`3:4` kecil), semua item bobot visual sama. | Header editorial di atas → Featured 60:40 (**Dimsum Keju Lumer** dominan + **Risoles**) → Grid 4 kolom produk pendukung di bawah. |
| **Katering (`#katering`)** | 3 kolom seragam dengan 3 CTA terulang + blok `practicalInfo` yang memuat klaim belum terverifikasi. | Komposisi asimetris **1 + 2** (Tumpeng dominan di kiri, Snack & Katering Acara di kanan), **1 CTA utama** di header seksi, tanpa klaim yang belum disepakati. |
| **Tipografi Seksi** | `<h2>` memakai `<em>` italic di semua seksi; ukuran konsisten sangat besar (`4.35rem`). | `<h2>` `~31px–48px` (`clamp(1.95rem, 3.6vw, 3rem)`) tanpa italic berlebih; body `15–17px`, caption `12–13px`. |

---

## 5. Screenshots (Desktop & Mobile)

- **Status:** **Tidak tersedia** — tooling browser/Playwright (`msedge`, `chrome`, `playwright`) tidak terpasang di lingkungan sandbox ini (`Get-Command` exit code 1).
- Untuk inspeksi visual langsung pada viewport `375px`, `430px`, `768px`, `1024px`, `1440px`, dan `1920px`, silakan jalankan `npm run preview` secara lokal.

---

## 6. Technical Verification Results

- `npm run check` (`ASTRO_TELEMETRY_DISABLED=1`):
  - **Result (25 files): 0 errors, 0 warnings, 0 hints.**
- `npm run build` (`ASTRO_TELEMETRY_DISABLED=1`):
  - **1 page(s) built in 2.46s**, `sitemap-index.xml` dibuat di `dist/`, seluruh gambar teroptimasi ke WebP tanpa error.
- **Pemeriksaan Kode & Responsif (Statis):**
  - Tidak ada perubahan CSS global yang memengaruhi seksi lain; seluruh grid memakai `minmax(0, ...)` dan `body { overflow-x: clip; }` untuk mencegah horizontal overflow.
  - Kontras warna pada `.media-placeholder` (`#552d1c` & `#8b5a28` di atas `#efe4d3`, serta `#f7f1e7` & `#e7c39a` di atas `#552d1c`) mempertahankan rasio `> 5:1`. *(Catatan: kepatuhan penuh WCAG 2.2 AA tetap memerlukan uji browser/screen-reader langsung, bukan sekadar cek statis).*

---

## 7. Remaining Blockers & Provisional Decisions

1. **Seksi `#favorit` dan `#katering` berstatus visually provisional** karena 4 slot media (`Dimsum Keju Lumer`, `Risoles`, `Paket Lauk Acara`, dan `Snack & Camilan Acara`) sengaja menggunakan neutral development placeholder hingga foto produk asli D'titans Food tersedia.
2. **Menunggu Persetujuan Visual Owner** sebelum melanjutkan ke **DT-WEB-R2-C** (Hero, Navbar, Cerita Kami, Kenapa Memesan, Food Gallery, Cara Pesan, Available On, Footer).
