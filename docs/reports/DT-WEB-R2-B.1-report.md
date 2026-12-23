# DT-WEB-R2-B.1 — Editorial Composition Refinement Report

**Proyek:** D'titans Food Landing Page (`https://dtitansfood.demo.kalsara.id/`)  
**Fase:** R2-B.1 (Editorial Composition Refinement — `Favorites.astro` & `Catering.astro`)  
**Status Visual:** **Provisional** (menunggu foto asli & verifikasi visual browser lokal)  
**Tanggal:** 23 Desember 2026

---

## 1. Ringkasan Penyempurnaan

Menindaklanjuti umpan balik pada **DT-WEB-R2-B**, penyempurnaan difokuskan hanya pada **Favorites (`#favorit`)** dan **Catering (`#katering`)**:

1. **Favorites (`#favorit`):**
   - **Alignment Featured 60:40:** Menghapus `margin-top: 1.75rem` pada `.featured-item--secondary` dan menyetel rasio `.featured-item--primary .featured-photo` ke `4:3` (kolom `1.5fr`) serta `.featured-item--secondary .featured-photo` ke `8:9` (kolom `1fr` pada `>= 768px`). Secara matematis (`1.5 × 3/4 = 1.125` dan `1.0 × 9/8 = 1.125`), **batas atas dan batas bawah kedua wadah foto kini sejajar presisi** tanpa meregangkan gambar, dan di mobile (`< 768px`) keduanya kembali ke proporsi independen (`4:3`).
   - **Hierarki Heading Editorial:** Mengubah judul menjadi 2 baris (`Menu Andalan` / `*Dapur Kami.*`) dengan ukuran `clamp(2.15rem, 4.1vw, 3.55rem)` (`~34px` mobile hingga `~57px` desktop) dan penekanan italic selektif.
   - **Supporting Grid:** Menghapus label eyebrow uppercase `"PILIHAN MENU LAINNYA"` yang tampil secara visual (diganti `sr-only` untuk menjaga semantik aksesibilitas `h2 -> h3 -> h4`), mempertahankan pemisah garis tipis dan seluruh item menu terverifikasi (`Ayam Taliwang`, `Kari Ayam`, `Tumpeng`, `Paket Lauk Acara`).
   - **Catatan Duplikasi Tumpeng:** `Tumpeng` tetap dipertahankan di `Favorites` dan `Catering` sesuai arahan (tidak dihapus tanpa persetujuan owner).

2. **Catering (`#katering`):**
   - **Proporsi Primary Feature (1 + 2):** Mengubah rasio `.service-primary-photo` (`Tumpeng & Pesanan Acara`) pada desktop (`>= 1024px`) menjadi **portrait `3:4`** dengan rasio kolom `1.15fr : 1fr`, sehingga tinggi fitur utama seimbang dengan gabungan dua fitur pendukung di kanan (`Snack & Camilan Acara` + `Katering Acara` berasio `16:10`), menghilangkan ruang kosong berlebih di bawah fitur utama.
   - **Heading & CTA:** Memperbesar `.catering-title` ke `clamp(2.15rem, 4.1vw, 3.55rem)` dan mempertahankan 1 CTA utama tingkat seksi (`Konsultasi Pesanan Acara via WhatsApp`).

---

## 2. List of Modified Files

| File | Perubahan |
| --- | --- |
| `src/data/content.ts` | Mengubah `favoritesContent.heading` menjadi objek 2 baris (`lead` + `accent`). |
| `src/components/Favorites.astro` | Merender heading 2 baris dengan italic selektif dan mengubah `h3` supporting menjadi `.sr-only`. |
| `src/styles/global.css` | Memperbarui `.favorites-title`, `.favorites-featured`, `.featured-item--secondary .featured-photo` (`8/9` di `>= 768px`), `.catering-title`, `.catering-asymmetric` (`1.15fr : 1fr`), dan `.service-primary-photo` (`3/4` di `>= 1024px`). |

---

## 3. Updated Asset Replacement Manifest

| Product / Service Name | Current Asset | Asset Status | Recommended Composition & Aspect Ratio | Target Resolution | Priority |
| --- | --- | --- | --- | --- | --- |
| **Dimsum Keju Lumer** (`Favorites`) | `null` (Neutral placeholder) | **MISSING — Provisional** | Foto close-up Dimsum Keju Lumer asli, **landscape `4:3`**. | `1200 × 900` px | **P0** |
| **Risoles** (`Favorites`) | `null` (Neutral placeholder) | **MISSING — Provisional** | Foto Risoles goreng renyah dengan potongan isian, **portrait (`4:5` / `8:9`)** agar seimbang di kolom sekunder. | `960 × 1080` px | **P0** |
| **Tumpeng & Pesanan Acara** (`Catering` & `Favorites`) | `src/assets/images/catering/tumpeng.jpg` | **TEMPORARY** | Foto tumpeng asli D'titans Food, **portrait `3:4` atau `4:5`** untuk komposisi utama Catering. | `900 × 1200` px | **P1** |
| **Snack & Camilan Acara** (`Catering`) | `null` (Neutral placeholder) | **MISSING — Provisional** | Sajian Dimsum Keju Lumer & Risoles untuk acara, **landscape `16:10`**. | `1200 × 750` px | **P1** |
| **Katering Acara** (`Catering`) | `src/assets/images/catering/catering.jpg` | **TEMPORARY** | Hidangan/kemasan katering rumahan D'titans Food, **landscape `16:10`**. | `1200 × 750` px | **P2** |
| **Ayam Taliwang** (`Favorites`) | `src/assets/images/products/ayam-bakar.jpg` | **TEMPORARY** | Foto asli Ayam Taliwang D'titans Food, **landscape `4:3`**. | `960 × 720` px | **P1** |
| **Kari Ayam** (`Favorites`) | `src/assets/images/gallery/ayam-pan.jpg` | **TEMPORARY** | Foto asli Kari Ayam D'titans Food, **landscape `4:3`**. | `960 × 720` px | **P1** |
| **Paket Lauk Acara** (`Favorites`) | `null` (Neutral placeholder) | **MISSING — Provisional** | Susunan lauk acara siap santap D'titans Food, **landscape `4:3`**. | `960 × 720` px | **P2** |

---

## 4. Technical Verification & Responsive Status

- `npm run check` (`ASTRO_TELEMETRY_DISABLED=1`): **Result (25 files): 0 errors, 0 warnings, 0 hints.**
- `npm run build` (`ASTRO_TELEMETRY_DISABLED=1`): **1 page(s) built in 5.25s**, `sitemap-index.xml` dibuat di `dist/`, selesai tanpa error.
- **Responsive Visual Verification & Screenshots:** **Pending** — tooling browser/Playwright (`msedge`, `chrome`, `playwright`) tidak tersedia di sandbox (`Get-Command` exit code 1), sehingga screenshot pada `375px`, `430px`, `768px`, `1024px`, `1440px`, dan `1920px` belum dapat diambil secara otomatis. Secara statis, seluruh grid menggunakan `minmax(0, ...)` tanpa nilai lebar tetap yang melampaui viewport.

---

## 5. Outstanding Blockers (Menunggu Persetujuan Owner)

1. **Verifikasi Visual Lokal:** Mohon jalankan `npm run preview` untuk meninjau hasil R2-B.1 di browser sebelum persetujuan lanjut ke **DT-WEB-R2-C**.
2. **Keputusan Duplikasi Tumpeng:** Konfirmasi apakah `Tumpeng` tetap ditampilkan di kedua seksi (`Favorites` dan `Catering`) atau difokuskan di `Catering` saja.
3. **Aset Foto Asli:** `Dimsum Keju Lumer`, `Risoles`, `Snack & Camilan Acara`, dan `Paket Lauk Acara` masih memakai placeholder pengembangan lokal.
