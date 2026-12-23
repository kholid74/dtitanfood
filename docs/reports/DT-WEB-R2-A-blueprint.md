# DT-WEB-R2-A — Audit & Design Blueprint

**Proyek:** D'titans Food Landing Page (`https://dtitansfood.demo.kalsara.id/`)  
**Fase:** R2-A (Audit & Design Blueprint — Read-Only, tanpa perubahan kode produksi)  
**Arah Kreatif:** *Warm Artisan Kitchen*  
**Tanggal:** 23 Desember 2026

---

## 1. Executive Summary

Secara teknis, codebase Astro 7 + Tailwind CSS v4 sudah rapi, ringan, dan patuh aksesibilitas dasar (WCAG 2.2 AA). Namun dari sisi **arah seni, hierarki produk, dan konsistensi fakta bisnis**, implementasi saat ini masih memiliki beberapa ketidaksesuaian terhadap target **DT-WEB-R2**:

1. **Menu Andalan (`#favorit`) masih berupa daftar vertikal seragam** (`01`–`06`), belum menonjolkan produk utama (**Dimsum Keju Lumer** & **Risoles**) secara visual dibanding produk pendukung (**Ayam Taliwang**, **Kari Ayam**, dll.).
2. **Katering (`#katering`) masih memakai 3 kolom setara** dan mencantumkan klaim yang belum dikonfirmasi pemilik (`Area Layanan: Jakarta, Tangerang Selatan, & sekitarnya` dan `100% Bahan Halal & Dimasak Segar`).
3. **Kenapa Memesan (`#kenapa-kami`) masih memakai blok penuh berwarna Caramel (`#C98A48`)**, bertentangan dengan aturan R2 bahwa Caramel Gold digunakan sebagai aksen halus, bukan blok latar besar.
4. **Seksi `Available On` (`#tersedia`) saat ini ter-comment out** di `src/pages/index.astro`, padahal R2 §5.10 mewajibkan keberadaannya tepat sebelum `<footer>`.
5. **Seluruh foto makanan masih berstatus placeholder/ilustrasi** (termasuk beberapa aset kue/nasi goreng lama yang tidak relevan masih tersimpan di `src/assets/images/`).

---

## 2. Current Section Inventory (`src/pages/index.astro`)

| Urutan | Seksi / ID | Komponen | Status Saat Ini | Catatan Gap terhadap R2 |
| --- | --- | --- | --- | --- |
| 0 | Header | `Header.astro` | Aktif (sticky, 5 anchor + CTA WA + `<dialog>` mobile) | Sudah ringan; perlu fine-tuning proporsi spasi/tipografi. |
| 1 | `#beranda` (Hero) | `Hero.astro` | Aktif (split 40:60, gambar `3:2` `dtitans-hero-food-spread.webp`) | Sudah sesuai rasio `3:2`; perlu penyederhanaan minor copy & strip layanan. |
| 2 | `#favorit` (Menu Andalan) | `Favorites.astro` | Aktif (daftar vertikal 6 baris seragam, CTA per item) | **Perlu restrukturisasi besar**: ubah ke komposisi editorial *Featured* (Dimsum Keju Lumer, Risoles) + *Supporting*. |
| 3 | `#katering` | `Catering.astro` | Aktif (3 kolom sejajar + 4 kotak `practicalInfo`) | **Perlu restrukturisasi**: ubah ke 1 foto besar + 2 foto pendukung, 1 CTA utama WA, hapus klaim `Area Layanan` & `Halal` yang belum terverifikasi. |
| 4 | `#cerita` | `OurStory.astro` | Aktif (foto rempah + 2 paragraf + pull quote) | Copy perlu dibuat lebih membumi tanpa asumsi proses produksi; catat kebutuhan foto dapur asli. |
| 5 | `#kenapa-kami` | `WhyChooseUs.astro` | Aktif (latar penuh Caramel `#C98A48`, 4 poin) | **Perlu penyederhanaan besar**: ganti latar ke Ivory/White, pangkas menjadi maksimal 3 alasan terverifikasi. |
| 6 | `#galeri` | `Gallery.astro` | Aktif (6 foto, menduplikasi foto `Catering` & stok kue/puding) | **Perlu kurasi ulang**: hilangkan duplikasi dengan `#katering` & foto kue/puding yang tidak relevan. |
| 7 | `#ebook` | `Ebook.astro` | **Non-aktif** (di-comment di `index.astro`) | Tetap ditangguhkan sampai cover resmi & info publikasi tersedia (sesuai R2 §5.8). |
| 8 | `#cara-pesan` | `HowToOrder.astro` | Aktif (4 langkah) | **Perlu penyederhanaan**: ringkas menjadi 3 langkah padat sesuai R2 §5.9. |
| 9 | `#tersedia` | `AvailableOn.astro` | **Non-aktif** (di-comment di `index.astro`) | **Harus diaktifkan kembali** tepat sebelum `<footer>` dengan tampilan ringkas & non-navigating `href="#"` (R2 §5.10). |
| 10 | Footer | `Footer.astro` | Aktif (latar Chocolate `#552D1C`, logo terang transparan) | Sudah memakai `logo_transparent_v2.png`; rapikan spasi & link sesuai R2 §5.11. |

---

## 3. Visual & UX Findings (Akar Masalah Inkonsistensi)

1. **Dominasi Warna & Ritme Visual:**
   - Seksi `#kenapa-kami` memakai blok penuh `--color-caramel` (`#C98A48`), memutus kesan hangat-tenang *Warm Ivory* (`#F7F1E7`) dan *White* (`#FFFFFF`) serta melanggar aturan R2 §3.1 (Caramel hanya sebagai aksen halus).
2. **Penggunaan Italic Berlebihan pada Heading:**
   - Seluruh `<h2>` seksi (`Favorites`, `Catering`, `OurStory`, `WhyChooseUs`, `Gallery`, `HowToOrder`, `AvailableOn`) memakai `<em>` italic di akhir kalimat, sehingga penekanan kehilangan efek kontrasnya (R2 §3.2).
3. **Ketiadaan Hierarki Produk di Menu Andalan:**
   - Semua 6 item di `Favorites.astro` memiliki ukuran foto (`aspect-ratio: 3/4`) dan bobot tipografi yang identik. Produk unggulan (**Dimsum Keju Lumer** & **Risoles**) tidak menonjol dibanding item pendukung.
4. **Klaim Bisnis Belum Terverifikasi:**
   - `cateringContent.practicalInfo` di `src/data/content.ts` mencantumkan `Area Layanan: Jakarta, Tangerang Selatan, & sekitarnya` dan `100% Bahan Halal & Dimasak Segar`, serta `whyContent` mencantumkan klaim kesegaran menjelang kirim—yang melanggar batas R2 §5.4 & §5.6 bila belum dikonfirmasi pemilik.
5. **Duplikasi & Ketidakrelevanan Aset di Galeri:**
   - `src/data/gallery.ts` masih mengimpor `tumpeng.jpg` dan `catering.jpg` (duplikat dari `Catering`) serta `kue.jpg` dan `puding.jpg` (aset lama yang tidak relevan).

---

## 4. Asset Inventory & Replacement Requirements

### A. Brand & UI Assets
| File | Klasifikasi | Keterangan |
| --- | --- | --- |
| `src/assets/images/brand/logo_transparent.png` | **KEEP** | Logo resmi versi gelap transparan (dipakai di Header & sumber favicon). |
| `src/assets/images/brand/logo_transparent_v2.png` | **KEEP** | Logo resmi versi terang transparan (dipakai di Footer). |
| `src/assets/images/brand/logo.png` | **REPLACE / UNUSED** | Versi lama berlatar putih solid; sudah digantikan oleh dua file transparan di atas. |
| `public/images/food-apps/{gojek,shopee,grab}.svg` | **TEMPORARY** | Ikon sementara (Simple Icons); ganti dengan aset resmi GoFood, GrabFood, ShopeeFood saat tersedia. |

### B. Product, Catering, Story & Gallery Assets
| File | Klasifikasi | Keterangan & Rekomendasi Pengganti |
| --- | --- | --- |
| `src/assets/images/hero/dtitans-hero-food-spread.webp` | **TEMPORARY** | Ilustrasi marketing sementara (`3:2`). **Rekomendasi masa depan:** foto asli *food spread* D'titans Food dengan bentuk produk akurat (termasuk Dimsum Keju Lumer asli, bukan shumai kukus biasa) dan branding tertanam yang lebih halus. |
| `src/assets/images/catering/tumpeng.jpg` | **TEMPORARY** | Foto Wikimedia Commons (Fidii / CC BY-SA 4.0). Ganti dengan foto tumpeng asli D'titans Food. |
| `src/assets/images/catering/catering.jpg` | **TEMPORARY** | Foto stok buffet umum. Ganti dengan foto asli paket katering/hidangan acara D'titans Food. |
| `src/assets/images/gallery/ayam-pan.jpg` | **TEMPORARY** | Placeholder sementara untuk Kari Ayam / olahan ayam. Ganti dengan foto asli Kari Ayam D'titans Food. |
| `src/assets/images/products/ayam-bakar.jpg` | **TEMPORARY** | Placeholder sementara untuk Ayam Taliwang. Ganti dengan foto asli Ayam Taliwang D'titans Food. |
| `src/assets/images/gallery/sup.jpg` | **TEMPORARY** | Placeholder sementara; kurang spesifik untuk Risoles. **Wajib diganti** dengan foto asli Risoles D'titans Food. |
| `src/assets/images/story/rempah.jpg` | **TEMPORARY** | Foto stok rempah. Ganti dengan foto asli proses persiapan dapur / pengemasan pesanan D'titans Food. |
| `src/assets/images/hero/hero.jpg` | **REPLACE / UNUSED** | Foto steak Barat lama; tidak relevan, jangan dipakai lagi. |
| `src/assets/images/catering/custom-cakes.jpg` | **REPLACE / UNUSED** | Foto kue beri Barat lama; tidak dipakai. |
| `src/assets/images/products/{bolu-cokelat,lapis-legit,nasi-goreng,nasi-kuah,puding}.jpg` | **REPLACE / UNUSED** | Aset menu lama yang tidak relevan; tidak dipakai. |
| `src/assets/images/gallery/{kue,puding}.jpg` | **REPLACE / UNUSED** | Aset galeri lama; tidak relevan kecuali pemilik mengonfirmasi produk kue/dessert spesifik. |

**Daftar Kebutuhan Foto Asli (Prioritas Pengambilan Gambar):**
1. **Dimsum Keju Lumer** (menampilkan bentuk & gaya penyajian asli—jangan disubstitusi foto shumai kukus biasa).
2. **Risoles** (foto jarak dekat dengan tekstur kulit & isian yang jelas).
3. **Ayam Taliwang** & **Kari Ayam** (pencahayaan natural siang hari, piring keramik/kayu hangat).
4. **Tumpeng & Paket Katering Acara** asli D'titans Food.
5. **Behind-the-scenes dapur / pengemasan rapi** untuk seksi *Cerita Kami*.

---

## 5. Proposed Section Hierarchy & Compositions (R2-B & R2-C)

### Urutan Seksi Target
1. **Navbar** (`Header.astro`) — Tetap sticky, 5 link anchor + CTA WhatsApp.
2. **Hero** (`Hero.astro`) — Split editorial 40:60 dengan foto `3:2` utuh (`object-fit: contain`), tanpa strip layanan berlebihan jika tidak perlu, fokus ke H1 + deskripsi ringkas + 2 CTA.
3. **Menu Andalan** (`Favorites.astro`) — **[R2-B Fokus Utama]**
   - *Desktop:* 2 **Primary Featured Products** (**Dimsum Keju Lumer**, **Risoles**) dalam komposisi besar bersebelahan (rasio `4:3` atau `3:2`) dengan deskripsi ringkas & CTA WhatsApp halus; diikuti baris/grid sekunder yang lebih ringkas untuk **Supporting Products** (**Ayam Taliwang**, **Kari Ayam**, **Paket Lauk Acara**, dll.).
   - *Mobile:* Featured products tampil penuh di atas, diikuti supporting products dalam alur vertikal 1 kolom yang ringkas.
4. **Catering & Pesanan Acara** (`Catering.astro`) — **[R2-B Fokus Utama]**
   - Latar tetap Chocolate Brown (`#552D1C`).
   - *Komposisi asimetris editorial (1 + 2):* 1 kartu utama berukuran besar untuk **Tumpeng / Pesanan Acara**, berdampingan dengan 2 komposisi pendukung yang lebih ringkas (**Snack & Camilan Acara** dan **Katering Acara**).
   - Memperjelas perbedaan pesanan harian vs pesanan acara khusus, dengan **1 CTA utama WhatsApp di tingkat seksi** (menghilangkan pengulangan CTA & menghapus klaim `practicalInfo` yang belum terverifikasi).
5. **Cerita Kami** (`OurStory.astro`) — Pengenalan dapur rumahan yang singkat, hangat, dan faktual tanpa cerita fiktif.
6. **Kenapa Memesan** (`WhyChooseUs.astro`) — Latar diubah ke **Warm Ivory / White** dengan aksen garis Caramel tipis, ringkas menjadi **maksimal 3 poin terverifikasi** (mis. pilihan menu harian, pesanan khusus acara, konsultasi langsung via WhatsApp).
7. **Food Gallery** (`Gallery.astro`) — Kurasi maksimal 4 foto relevan tanpa duplikasi dari `#catering` (1–2 kolom di mobile, grid bersih tanpa overlay teks).
8. **Cara Pesan** (`HowToOrder.astro`) — Disederhanakan menjadi **3 langkah** (`01` Pilih menu/konsultasi, `02` Hubungi via WhatsApp, `03` Konfirmasi pesanan) + 1 CTA utama.
9. **Available On** (`AvailableOn.astro`) — **Diaktifkan kembali** tepat sebelum footer dengan 3 logo platform (`GoFood`, `GrabFood`, `ShopeeFood`), status non-aktif (`href="#"` aman tanpa jump).
10. **Footer** (`Footer.astro`) — Latar Chocolate Brown, logo transparan terang, deskripsi singkat, navigasi, WhatsApp, Instagram, copyright.

*(Catatan: Seksi `#ebook` tetap ditangguhkan sampai aset sampul & info publikasi resmi tersedia.)*

---

## 6. Design Token & Typography Adjustments (`src/styles/global.css`)

- **Warna:** Hapus penggunaan `--color-caramel` (`#C98A48`) sebagai background penuh pada `.why`; gunakan `--color-ivory` atau `--color-white` dengan aksen garis `--color-caramel-ink` / `--color-caramel`.
- **Tipografi:** Batasi pemakaian `<em>` italic pada `<h2>` hanya untuk 1–2 momen editorial utama (seperti Hero dan Story), bukan di setiap seksi. Pastikan ukuran teks pendukung konsisten `>= 0.8125rem` (13px) dan caption `>= 0.75rem` (12px).
- **Spacing & Komponen:** Tambahkan class layout khusus untuk `.favorites-featured` (2 kolom besar) + `.favorites-supporting` (grid pendukung), serta `.catering-asymmetric` (1 besar + 2 pendukung) yang tetap rapi di `375px`–`1920px`.

---

## 7. Files Expected to Change (R2-B & R2-C)

- **Fase R2-B (Product & Catering Refinement):**
  - `src/data/products.ts` (pemisahan/penandaan `featured: true` untuk Dimsum Keju Lumer & Risoles vs supporting products)
  - `src/data/services.ts` (penyesuaian copy & peran Tumpeng sebagai featured catering)
  - `src/data/content.ts` (`favoritesContent`, `cateringContent` — hapus `practicalInfo` yang belum terverifikasi)
  - `src/components/Favorites.astro`
  - `src/components/Catering.astro`
  - `src/styles/global.css` (styling R2-B)
- **Fase R2-C (Brand & Supporting Sections):**
  - `src/pages/index.astro` (aktifkan kembali `<AvailableOn />` sebelum `<Footer />`)
  - `src/data/content.ts` (`heroContent`, `storyContent`, `whyContent`, `orderContent`, `availableContent`, `footerContent`)
  - `src/data/gallery.ts` (hapus duplikasi & aset tidak relevan)
  - `src/components/Header.astro`, `Hero.astro`, `OurStory.astro`, `WhyChooseUs.astro`, `Gallery.astro`, `HowToOrder.astro`, `AvailableOn.astro`, `Footer.astro`
  - `src/styles/global.css` (styling R2-C & pemangkasan italic heading)

---

## 8. Decisions Requiring Owner Approval

Sebelum masuk ke **DT-WEB-R2-B**, mohon konfirmasi Anda atas 3 poin berikut:
1. **Persetujuan Blueprint R2-A:** Apakah struktur hierarki baru di atas (Menu Andalan *Featured + Supporting*, Catering asimetris `1 + 2` dengan 1 CTA utama, dan pengembalian `Available On` sebelum Footer) sudah sesuai untuk dilanjutkan ke **R2-B**?
2. **Penamaan Produk Utama:** Di R2 §5.3 disebut **Dimsum Keju Lumer** (sebelumnya di `products.ts` tertulis *Dimsum Kukus & Goreng*). Apakah nama resminya **Dimsum Keju Lumer**, dan apakah ada produk **kue/dessert** tertentu yang memang ingin dipertahankan sebagai supporting product?
3. **Penggunaan Foto Sementara:** Karena foto asli *Dimsum Keju Lumer* dan *Risoles* belum tersedia di repo, apakah di R2-B sementara tetap memakai placeholder yang ada (dengan label internal `placeholder: true`) sambil menunggu foto asli dari Anda?
