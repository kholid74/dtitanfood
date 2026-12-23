# Audit Codebase — D'titans Food Landing Page

**Tanggal Audit:** 23 Desember 2026  
**Target:** `https://dtitansfood.demo.kalsara.id/` (berdasarkan codebase statis di root proyek)  
**Mode:** Read-Only (tanpa perubahan kode aplikasi)

---

## 1. Ringkasan Teknis & Arsitektur Halaman

### Tech Stack
| Komponen | Teknologi / Versi | Sumber |
| --- | --- | --- |
| Framework | Astro `^7.4.8` (Static Site Generation / SSG) | `package.json` |
| Styling | Tailwind CSS `^4.3.5` (`@tailwindcss/vite`) + custom CSS tokens | `package.json`, `astro.config.mjs`, `src/styles/global.css` |
| Bahasa | TypeScript `5.9` (`astro/tsconfigs/strict`) | `package.json`, `tsconfig.json` |
| Integrasi | `@astrojs/sitemap` `^3.7.4` | `package.json`, `astro.config.mjs` |
| Runtime | Node.js `>=22.23.4` | `package.json` |
| Backend / CMS / DB | Tidak ada (seluruh konten disimpan lokal di `src/data/*.ts`) | `src/data/` |

### Daftar Rute & Overlay
| Rute / Elemen | File | Keterangan |
| --- | --- | --- |
| `/` | `src/pages/index.astro` | Satu-satunya halaman HTML (single-page landing page). |
| `/robots.txt` | `src/pages/robots.txt.ts` | Endpoint statis `Allow: /` + link `sitemap-index.xml`. |
| `/sitemap-index.xml` | `@astrojs/sitemap` | Dihasilkan otomatis saat build berdasarkan `site` di `astro.config.mjs`. |
| Mobile Menu (`<dialog>`) | `src/components/Header.astro` (`#mobile-menu`) | Native `<dialog>` modal untuk navigasi mobile (`< 1024px`). |
| Halaman detail menu / form | Tidak ada | Semua interaksi produk & layanan diarahkan langsung ke WhatsApp. |

### Urutan Seksi di Halaman Utama (`/`)
Sesuai urutan render di `src/pages/index.astro` dan `src/layouts/BaseLayout.astro`:

| No | Seksi / ID | Komponen | Fungsi |
| --- | --- | --- | --- |
| 0 | Skip link & Header | `BaseLayout.astro`, `Header.astro` | Skip link (`#konten-utama`), logo, navigasi anchor desktop, CTA WhatsApp, dan tombol buka `<dialog id="mobile-menu">`. |
| 1 | `#beranda` (Hero) | `src/components/Hero.astro` | Headline utama, proposisi nilai singkat, CTA WhatsApp utama, link ke `#favorit`, foto ilustrasi, dan strip quick-links layanan (`#katering`). |
| 2 | `#favorit` (Menu Favorit) | `src/components/Favorites.astro` | Pengantar sticky (desktop) + daftar bernomor 6 menu favorit (`src/data/products.ts`) dengan CTA WhatsApp per item. |
| 3 | `#katering` (Layanan) | `src/components/Catering.astro` | 3 kategori layanan (`Tumpeng`, `Custom Cakes`, `Catering`) dari `src/data/services.ts` dengan CTA WhatsApp per kategori. |
| 4 | `#cerita` (Cerita Brand) | `src/components/OurStory.astro` | Narasi asal-usul dapur (dengan drop-cap pada paragraf pertama), pull quote, foto rempah, dan link ke `#galeri`. |
| 5 | `#kenapa-kami` (Keunggulan) | `src/components/WhyChooseUs.astro` | 4 poin nilai layanan dalam grid 2×2 dan kalimat penutup editorial. |
| 6 | `#galeri` (Galeri) | `src/components/Gallery.astro` | Grid editorial 6 foto (dari `src/data/gallery.ts`) beserta catatan kaki ilustrasi & kredit foto. |
| 7 | `#ebook` (E-book) | `src/components/Ebook.astro` | Pratinjau visual sampul buku CSS (*Dari Dapur Kami*), deskripsi e-book *From Our Kitchen*, dan status *"Segera hadir"* (non-interaktif selama `ebookPurchaseUrl` kosong). |
| 8 | `#cara-pesan` (Cara Pesan) | `src/components/HowToOrder.astro` | 4 langkah pemesanan via WhatsApp beserta tombol CTA `Mulai percakapan`. |
| 9 | `#tersedia` (Platform Antar) | `src/components/AvailableOn.astro` | Informasi ketersediaan mendatang di `GoFood`, `ShopeeFood`, dan `GrabFood` (status `aria-disabled="true"` selama `href: "#"`). |
| 10 | Footer | `src/components/Footer.astro` | Logo, tagline, navigasi anchor (`Jelajahi`), kontak WhatsApp & Instagram, hak cipta, dan catatan foto ilustrasi. |

---

## 2. Inventaris Visual & Design Tokens

### Palet Warna (`src/styles/global.css`)
Didefinisikan di blok `@theme` dan `:root` pada `src/styles/global.css`:

| Token CSS | Hex / Nilai | RGB | Penggunaan Utama |
| --- | --- | --- | --- |
| `--color-ivory` | `#f7f1e7` | `rgb(247, 241, 231)` | Background `body`, Header, Hero, OurStory, Gallery, AvailableOn, Mobile Menu, Cover E-book, Box Logo Footer; juga warna teks di atas `--color-chocolate`. |
| `--color-ivory-deep` | `#efe4d3` | `rgb(239, 228, 211)` | Background strip `.hero-services`, placeholder foto, dan halaman buku e-book. |
| `--color-white` | `#ffffff` | `rgb(255, 255, 255)` | Background section Favorites (`#favorit`), HowToOrder (`#cara-pesan`), dan card `.available-row`. |
| `--color-chocolate` | `#552d1c` | `rgb(85, 45, 28)` | Teks utama di atas Ivory/White; background section Catering (`#katering`), E-book (`#ebook`), dan Footer; background `.btn--solid`. |
| `--color-chocolate-deep` | `#3d2014` | `rgb(61, 32, 20)` | Teks utama di section WhyChooseUs (`#kenapa-kami`), hover `.btn--solid`, dan teks `.btn--caramel`. |
| `--color-caramel` | `#c98a48` | `rgb(201, 138, 72)` | Background section WhyChooseUs (`#kenapa-kami`), aksen dekoratif (`.hero-media::before`, `.nav-link::after`, `.book-cover::before`), `.btn--caramel`. |
| `--color-caramel-ink` | `#8b5a28` | `rgb(139, 90, 40)` | Angka indeks menu (`.menu-index`), nomor langkah (`.order-step-number`), ikon panah quick-link/mobile-menu, label `.platform-note` (*Segera hadir*). |
| `--color-caramel-soft` | `#e7c39a` | `rgb(231, 195, 154)` | Teks `<em>` pada judul Catering & E-book, `.ebook-status`, `.footer-heading`, hover `.text-link--light` & `.footer-links a`. |
| `--color-cream-muted` | `#d8c2b2` | `rgb(216, 194, 178)` | Teks intro/deskripsi/catatan di atas `--color-chocolate` (Catering, E-book, Footer) dan teks `.btn--disabled`. |
| `--color-ink-muted` | `#6b5347` | `rgb(107, 83, 71)` | Teks deskripsi, catatan, dan caption di atas Ivory/White (Hero, Favorites, Story, Gallery, HowToOrder, AvailableOn). |

### Pasangan Background vs Text per Seksi
| Seksi | Background | Warna Teks Utama | Warna Teks Sekunder / Aksen |
| --- | --- | --- | --- |
| Header & Mobile Menu | `#f7f1e7` (`ivory`) | `#552d1c` (`chocolate`) | `#8b5a28` (`caramel-ink` ikon menu mobile) |
| Hero (`#beranda`) | `#f7f1e7` (`ivory`) | `#552d1c` (`chocolate`) | `#6b5347` (`ink-muted`) |
| Hero Services Strip | `#efe4d3` (`ivory-deep`) | `#552d1c` (`chocolate`) | `#6b5347` (`ink-muted`), `#8b5a28` (ikon panah) |
| Favorites (`#favorit`) | `#ffffff` (`white`) | `#552d1c` (`chocolate`) | `#6b5347` (`ink-muted`), `#8b5a28` (`menu-index`) |
| Catering (`#katering`) | `#552d1c` (`chocolate`) | `#f7f1e7` (`ivory`) | `#d8c2b2` (`cream-muted`), `#e7c39a` (`caramel-soft`), `rgb(247 241 231 / 0.64)` (`.photo-credit`) |
| OurStory (`#cerita`) | `#f7f1e7` (`ivory`) | `#552d1c` (`chocolate`) | `#6b5347` (`ink-muted`) |
| WhyChooseUs (`#kenapa-kami`) | `#c98a48` (`caramel`) | `#3d2014` (`chocolate-deep`) | `#552d1c` (`chocolate` pada `<em>` di `.why-title`) |
| Gallery (`#galeri`) | `#f7f1e7` (`ivory`) | `#552d1c` (`chocolate`) | `#6b5347` (`ink-muted`) |
| E-book (`#ebook`) | `#552d1c` (`chocolate`) | `#f7f1e7` (`ivory`) | `#d8c2b2` (`cream-muted`), `#e7c39a` (`caramel-soft`) |
| HowToOrder (`#cara-pesan`) | `#ffffff` (`white`) | `#552d1c` (`chocolate`) | `#6b5347` (`ink-muted`), `#8b5a28` (`order-step-number`) |
| AvailableOn (`#tersedia`) | `#f7f1e7` (`ivory`) & `#ffffff` (card) | `#552d1c` (`chocolate`) | `#6b5347` (`ink-muted`), `#8b5a28` (`platform-note`) |
| Footer | `#552d1c` (`chocolate`) | `#f7f1e7` (`ivory`) | `#d8c2b2` (`cream-muted`), `#e7c39a` (`caramel-soft`) |

### Tipografi (`src/styles/global.css` & `public/fonts/`)
Font di-host secara lokal (`woff2`):
- **Display / Serif:** `"Cormorant Garamond", "Times New Roman", serif` (normal & italic, weight `300 700`)
- **Body / Sans-serif:** `"DM Sans", "Segoe UI", sans-serif` (normal, weight `300 700`)

| Elemen / Class | Font Family | Weight | `font-size` | `line-height` |
| --- | --- | --- | --- | --- |
| `body` (default) | DM Sans | 400 | `1rem` (16px) | `1.65` |
| `.hero-title` (`h1`) | Cormorant Garamond | 500 (`em`: 400 italic) | `clamp(3.15rem, 6vw, 5.5rem)` (50.4px–88px) | `0.9` |
| `.display-lg` (`h2` mayoritas seksi) | Cormorant Garamond | 500 (`em`: 400 italic) | `clamp(2.6rem, 5vw, 4.35rem)` (41.6px–69.6px) | `0.94` |
| `.available-title` (`h2`) | Cormorant Garamond | 500 (`em`: 400 italic) | `clamp(1.9rem, 3.4vw, 2.7rem)` (30.4px–43.2px) | `0.98` |
| `.service-name` (`h3` Catering) | Cormorant Garamond | 500 | `clamp(1.9rem, 3.2vw, 2.55rem)` (30.4px–40.8px) | `1` |
| `.menu-name` (`h3` Favorites) | Cormorant Garamond | 500 | `clamp(1.55rem, 2.8vw, 2.15rem)` (24.8px–34.4px) | `1.03` |
| `.why-item h3` | Cormorant Garamond | 500 | `clamp(1.7rem, 2.8vw, 2.15rem)` (27.2px–34.4px) | `1` |
| `.order-step h3` | Cormorant Garamond | 500 | `clamp(1.45rem, 2.2vw, 1.75rem)` (23.2px–28px) | `1.05` |
| `.story-quote`, `.why-closing` | Cormorant Garamond (italic) | 500 | `clamp(1.7rem–1.75rem, ..., 2.2rem–2.6rem)` | `1.08` / `1.05` |
| `.hero-description` / `.ebook-intro` | DM Sans | 400 | `clamp(1rem, 1.4vw, 1.125rem)` (16px–18px) | `1.78` / `1.82` |
| Body copy seksi (`.favorites-description`, `.catering-intro`, `.story-paragraph`, dll.) | DM Sans | 400 | `0.84rem`–`1rem` (13.44px–16px) | `1.65`–`1.82` |
| `.btn` | DM Sans | 500 | `0.8125rem` (13px) | `1` |
| `.text-link` | DM Sans | 500 | `0.8125rem` (13px) | `1.4` |
| `.nav-link` / `.menu-toggle` / `.header-mobile-cta` | DM Sans | 500 | `0.78rem` (12.48px) | default / `1` |
| Micro-copy & notes (`.hero-note`, `.favorites-note`, `.gallery-footnotes`, `.ebook-status`, `.order-note`, `.available-note`, `.footer-bottom`) | DM Sans | 400 | `0.7rem`–`0.72rem` (11.2px–11.52px) | `1.4`–`1.65` |
| Caption & credit (`.hero-caption`, `.story-caption`, `.photo-credit`) | DM Sans | 400 | `0.66rem`–`0.67rem` (10.56px–10.72px) | default / `1.4` |
| `.footer-heading` | DM Sans | 600 | `0.64rem` (10.24px) | `1.3` |
| `.platform-note`, `.book-note` | DM Sans | 600 / 400 | `0.56rem` (8.96px) | `1.2` |

### Status Aset Logo (`src/components/Logo.astro`, `src/assets/images/brand/logo.png`)
- **Format:** PNG raster (`logo.png`, `1536 × 1024`, dirender dengan `width={320} height={213}`), **bukan** SVG dan **memiliki background putih solid (opaque)** (`PRODUCT.md`).
- **Header (`Header.astro`):** Menggunakan `mix-blend-mode: multiply` pada `.brand-logo` sehingga latar putih menyatu dengan `#f7f1e7` (`ivory`).
- **Footer (`Footer.astro`):** Karena latar footer gelap (`#552d1c`), `.footer-logo` membungkus gambar dengan kotak solid `background: var(--color-ivory); padding: 0.75rem 0.9rem;` agar logo tetap terlihat jelas (terlihat sebagai kotak terang di atas footer cokelat).

---

## 3. Inventaris Copywriting (Teks Asli)

Seluruh teks diekstrak langsung dari `src/data/content.ts`, `src/data/site.ts`, `src/data/products.ts`, `src/data/services.ts`, dan komponen `.astro` terkait.

### Navbar & Mobile Menu (`Header.astro`, `site.ts`)
- **Link Navigasi:** `Favorit` | `Katering` | `Cerita Kami` | `Galeri` | `Cara Pesan`
- **CTA Mobile Header:** `Pesan`
- **CTA Desktop Header:** `Pesan Sekarang`
- **Tombol Menu Mobile:** `Menu` (buka), `Tutup` (tutup), judul dialog: `Menu`
- **Footer Mobile Menu:** `Tanyakan via WhatsApp` (CTA) | `Instagram` (link)

### Seksi 1: Hero (`#beranda` — `Hero.astro`, `content.ts`)
- **H1:** `Sajian Lezat untuk Setiap Momen.`
- **Deskripsi:** `Masakan rumahan Indonesia untuk meja sehari-hari, syukuran, dan perayaan kecil—dimasak dengan bumbu yang akrab dan perhatian pada detail.`
- **CTA Utama:** `Tanyakan via WhatsApp`
- **Text Link:** `Lihat favorit`
- **Micro-copy:** `Percakapan langsung dengan dapur kami.`
- **Caption Foto:** `Ilustrasi—meja untuk berkumpul.`
- **Strip Layanan:** `Untuk meja sehari-hari & acara yang lebih besar.` | Quick-links: `Tumpeng` · `Custom cakes` · `Katering`

### Seksi 2: Menu Favorit (`#favorit` — `Favorites.astro`, `products.ts`, `content.ts`)
- **H2:** `Favorit dari dapur kami.`
- **Intro:** `Menu yang sering hadir di meja pelanggan—dari yang hangat dan mengenyangkan sampai yang manis untuk penutup. Tanyakan ketersediaannya langsung kepada kami.`
- **Micro-copy:** `Harga, porsi, dan ketersediaan dibicarakan langsung melalui WhatsApp.`
- **Text Link Intro:** `Tanyakan menu lain`
- **Daftar Menu (6 item) — masing-masing memiliki text link `Tanyakan menu ini`:**
  1. `Nasi Goreng Kampung` — `Nasi goreng dengan aroma bawang, telur, dan sayuran hijau—gurih, hangat, dan akrab di meja.`
  2. `Ayam Bakar Bumbu Rujak` — `Ayam berbumbu manis-pedas, dibakar hingga harum dengan sisi yang sedikit gosong.`
  3. `Nasi Kuah Kampung` — `Nasi hangat dengan kuah kaldu yang menenangkan—sederhana, gurih, dan mengenyangkan.`
  4. `Lapis Legit` — `Lapisan tipis yang lembut dan kaya mentega, dipotong kecil untuk momen yang manis.`
  5. `Bolu Cokelat` — `Bolu cokelat lembut dengan lapisan ganache yang pekat dan tidak berlebihan.`
  6. `Puding Cokelat` — `Puding cokelat dingin dengan krim lembut, biskuit, dan saus yang mengalir pelan.`

### Seksi 3: Katering (`#katering` — `Catering.astro`, `services.ts`, `content.ts`)
- **H2:** `Katering & pesanan khusus.`
- **Intro:** `Tumpeng untuk syukuran, kue untuk perayaan, atau hidangan untuk acara yang lebih ramai. Ceritakan momennya; kami bantu menyusun hidangan yang pas.`
- **Daftar Layanan (3 item) — masing-masing memiliki text link `Tanyakan kategori ini`:**
  1. `Tumpeng` — `Susunan nasi dan lauk untuk syukuran, ulang tahun, dan acara keluarga yang ingin ditandai dengan hangat.` (Kredit foto: `Foto: Fidii / CC BY-SA 4.0`)
  2. `Custom Cakes` — `Kue untuk perayaan yang Anda bayangkan—dibuat untuk menjadi bagian dari momen, bukan sekadar pelengkapnya.`
  3. `Catering` — `Pilihan hidangan untuk acara keluarga, kantor, dan pertemuan yang meja makannya lebih panjang.`
- **Micro-copy:** `Detail seperti porsi, harga, dan waktu disepakati langsung lewat percakapan.`

### Seksi 4: Cerita Kami (`#cerita` — `OurStory.astro`, `content.ts`)
- **H2:** `Dari dapur kami, untuk meja Anda.`
- **Paragraf 1:** `Berawal dari dapur rumah—dari masakan untuk keluarga, lalu kerabat, lalu meja-meja yang lebih ramai. Kami percaya hidangan yang baik tidak selalu rumit; ia hanya perlu dibuat dengan sungguh-sungguh.`
- **Paragraf 2:** `Sampai hari ini, pesanan masih disiapkan dengan cara yang sama: bumbu diracik, kue dipanggang, dan setiap hidangan ditata dengan tangan.`
- **Pull Quote:** `Yang Anda pesan bukan hanya makanan—Anda memesan waktu untuk berkumpul.`
- **Text Link:** `Lihat galeri`
- **Caption Foto:** `Ilustrasi—bumbu di dapur kami.`

### Seksi 5: Kenapa Kami (`#kenapa-kami` — `WhyChooseUs.astro`, `content.ts`)
- **H2:** `Bukan sekadar makanan di meja.`
- **Intro:** `Bukan karena banyaknya lauk, tetapi karena setiap detail dikerjakan dengan tangan dan perhatian.`
- **4 Poin:**
  1. `Dimasak dengan tangan` — `Bumbu diracik dan hidangan disiapkan di dapur kami, satu per satu.`
  2. `Rasa yang akrab` — `Menu yang dekat dengan selera meja keluarga Indonesia, tanpa kejutan yang tidak perlu.`
  3. `Dibicarakan personal` — `Setiap pesanan dimulai dari percakapan tentang momen Anda, bukan dari formulir.`
  4. `Detail sampai meja` — `Dari penataan hingga penyajian, kami memikirkan detail kecil yang membuat meja terasa siap.`
- **Closing:** `Kami menikmati prosesnya. Semoga itu terasa di meja Anda.`

### Seksi 6: Galeri (`#galeri` — `Gallery.astro`, `content.ts`)
- **H2:** `Sepotong dari meja kami.`
- **Intro:** `Beberapa hal paling baik dinikmati langsung. Sementara itu, ini sebagian kecil dari warna dan suasana yang keluar dari dapur kami.`
- **Footnote:** `Foto saat ini merupakan ilustrasi; dokumentasi asli akan menyusul.` | Kredit: `Tumpeng: Fidii / CC BY-SA 4.0. Foto lain: Unsplash.`

### Seksi 7: E-book (`#ebook` — `Ebook.astro`, `content.ts`)
- **Visual Sampul Buku:** `D'TITANS FOOD` / `Dari Dapur Kami` / `Catatan resep keluarga` / `Sampul sementara`
- **H2:** `From Our Kitchen`
- **Intro:** `Sebuah kumpulan resep dan catatan dari dapur D'titans Food—untuk Anda yang ingin membawa rasa rumah ke meja sendiri.`
- **Status:** `E-book ini sedang disiapkan. Tautan pembelian akan diaktifkan di sini saat siap.`
- **Tombol (non-aktif):** `Segera hadir` (saat URL tersedia: `Dapatkan e-book`)

### Seksi 8: Cara Pesan (`#cara-pesan` — `HowToOrder.astro`, `content.ts`)
- **H2:** `Satu pesan, lalu kita mulai.`
- **Intro:** `Tidak perlu membuat akun atau mengisi formulir. Percakapan dengan dapur kami adalah langkah pertama.`
- **CTA:** `Mulai percakapan`
- **4 Langkah:**
  1. `Pilih hidangan` — `Mulai dari satu menu favorit atau kategori katering yang Anda butuhkan.`
  2. `Ceritakan momennya` — `Kirim pesan dengan tanggal, jumlah tamu, dan gambaran acara Anda.`
  3. `Susun detailnya` — `Kami membalas untuk membicarakan ketersediaan, porsi, dan penyesuaian.`
  4. `Meja pun siap` — `Setelah detail disepakati, dapur mulai menyiapkan pesanan untuk Anda.`
- **Micro-copy:** `Percakapan langsung dengan dapur kami, tanpa perantara.`

### Seksi 9: Platform Pesan Antar (`#tersedia` — `AvailableOn.astro`, `content.ts`, `site.ts`)
- **H2:** `Segera di platform pesan antar.`
- **Intro:** `Tautan pemesanan GoFood, ShopeeFood, dan GrabFood akan ditambahkan di sini setelah aktif.`
- **Kartu Platform:** `GoFood` (*Segera hadir*) | `ShopeeFood` (*Segera hadir*) | `GrabFood` (*Segera hadir*)
- **Micro-copy:** `Saat ini pemesanan dilakukan melalui WhatsApp.`

### Seksi 10: Footer (`Footer.astro`, `content.ts`)
- **Tagline:** `Masakan rumahan & katering untuk momen yang berarti.`
- **Kolom 1 (`Jelajahi`):** `Favorit`, `Katering`, `Cerita Kami`, `Galeri`, `Cara Pesan`, `E-book`
- **Kolom 2 (`Hubungi kami`):** `WhatsApp`, `Instagram`
- **Bottom:** `© 2026 D'titans Food. Semua hak dilindungi.` | `Foto makanan di halaman ini merupakan ilustrasi sementara.`

### Catatan Inkonsistensi Bahasa (Campuran ID & EN)
1. **Brand tagline & `<title>` (`index.astro`, `site.ts`, `Logo.astro`):** `D'titans Food — Homemade Food & Catering` (Inggris) di tengah halaman berbahasa Indonesia.
2. **Kategori Layanan (`Hero.astro`, `services.ts`):** `Custom cakes` / `Custom Cakes` dan `Catering` (Inggris) berdampingan dengan `Tumpeng` (Indonesia), sedangkan judul seksinya `Katering & pesanan khusus.` (Indonesia).
3. **Seksi E-book (`Ebook.astro`, `content.ts`):** Heading utama berbahasa Inggris (`From Our Kitchen`), sedangkan sampul buku di sebelahnya berbahasa Indonesia (`Dari Dapur Kami`) dan seluruh deskripsinya berbahasa Indonesia. Kata `E-book` juga dipakai di navigasi footer & deskripsi.

---

## 4. Audit UX & Alur Konversi

### Daftar Semua CTA & Aksi
Seluruh CTA WhatsApp memakai `buildWhatsAppUrl()` (`https://wa.me/6281234567890?text=...`) — **catatan: nomor WA saat ini masih placeholder `6281234567890` di `src/data/site.ts`**.

| Lokasi | Teks CTA | Tipe / Target | Pre-filled Message WhatsApp |
| --- | --- | --- | --- |
| Header (Mobile) | `Pesan` | External WA (`btn--solid`) | *"Halo D'titans Food, saya ingin bertanya tentang menu dan pesanan."* |
| Header (Desktop) | `Pesan Sekarang` | External WA (`btn--outline`) | Sama dengan di atas |
| Mobile Menu Dialog | `Tanyakan via WhatsApp` | External WA (`btn--solid`) | Sama dengan di atas |
| Hero | `Tanyakan via WhatsApp` | External WA (`btn--solid`) | Sama dengan di atas |
| Hero | `Lihat favorit` | Anchor `#favorit` (`text-link`) | — |
| Hero Services Strip | `Tumpeng`, `Custom cakes`, `Katering` | Anchor `#katering` | — |
| Favorites Intro | `Tanyakan menu lain` | External WA (`text-link`) | *"Halo D'titans Food, saya ingin bertanya tentang menu favorit dan ketersediaannya."* |
| Favorites Item (×6) | `Tanyakan menu ini` | External WA (`text-link`) | *"Halo D'titans Food, saya ingin bertanya tentang \*[Nama Menu]\*. Apakah sedang tersedia?"* |
| Catering Item (×3) | `Tanyakan kategori ini` | External WA (`text-link--light`) | *"Halo D'titans Food, saya ingin bertanya tentang layanan \*[Nama Layanan]\*. Boleh dibantu detailnya?"* |
| OurStory | `Lihat galeri` | Anchor `#galeri` (`text-link`) | — |
| E-book | `Segera hadir` | `<span>` (`aria-disabled="true"`) | — (belum aktif) |
| HowToOrder | `Mulai percakapan` | External WA (`btn--solid`) | *"Halo D'titans Food, saya ingin bertanya tentang menu dan pesanan."* |
| AvailableOn (×3) | `GoFood`, `ShopeeFood`, `GrabFood` | `<div>` (`aria-disabled="true"`) | — (belum aktif) |
| Footer | `WhatsApp` / `Instagram` | External WA / IG | WA: pesan umum; IG: `https://instagram.com/dtitansfood` |

### Sticky Elements & Floating CTA
- **Sticky Navbar:** **Ada** — `.site-header` menggunakan `position: sticky; top: 0; z-index: 60;` dengan border & shadow aktif saat scroll (`is-scrolled`).
- **Floating WhatsApp Button / Sticky Bottom CTA (Mobile):** **Tidak Ada** — namun `.site-header` yang sticky selalu menampilkan tombol `Pesan` (mobile) atau `Pesan Sekarang` (desktop) di bagian atas layar.
- **Sticky Intro Desktop:** `.favorites-intro` menggunakan `position: sticky; top: 8rem;` pada `@media (min-width: 1024px)`.

### Kelengkapan Data Menu & Paket
- **Harga:** Tidak ada (disengaja tidak dicantumkan, dialihkan ke WhatsApp).
- **Minimum Order (MOQ) / Porsi:** Tidak ada.
- **Kategori Menu:** Tidak ada pengelompokan/filter kategori pada `products.ts` (semua 6 item — 3 gurih, 3 manis — berada dalam satu daftar bernomor `01`–`06`).
- **Halaman Detail:** Tidak ada.

### Responsivitas & Ergonomi Sentuh
- **Potensi Horizontal Overflow:** Aman — `body { overflow-x: clip; }`, `.hero-line` hanya `white-space: nowrap` pada `@media (min-width: 600px)`, dan breakpoint khusus `@media (max-width: 359px)` menyesuaikan lebar kolom `.menu-row` menjadi `5.25rem`.
- **Teks Terlalu Kecil di Mobile (`< 12px`):** Ditemukan banyak teks di bawah `12px` (`0.75rem`): `.book-note` & `.platform-note` (`0.56rem` / ~9px), `.book-brand` (`0.6rem` / ~9.6px), `.footer-heading` & `.book-kicker` (`0.64rem` / ~10.2px), `.hero-caption` & `.story-caption` (`0.66rem` / ~10.5px), `.photo-credit` (`0.67rem` / ~10.7px), `.catering-note` (`0.7rem` / ~11.2px), serta seluruh micro-copy `.hero-note`, `.favorites-note`, `.order-note`, `.available-note`, `.ebook-status`, `.footer-bottom` (`0.72rem` / ~11.5px).
- **Tap Target `< 44×44px`:**
  - Tombol `.btn`, `.header-mobile-cta`, `.header-cta`, `.menu-toggle`, dan `.menu-close` sudah memenuhi `44px–48px` (`min-height: 2.75rem` / `3rem`).
  - **Namun**, tautan aksi seperti `.text-link` (`min-height: 1.5rem` = 24px, dipakai pada *Tanyakan menu ini*, *Tanyakan kategori ini*, *Lihat favorit*, *Lihat galeri*), `.hero-service-link` (`min-height: 1.5rem` = 24px), `.nav-link` (~28px), dan `.footer-links a` (~22px tanpa padding vertikal ekstra) berada **di bawah standar ergonomis sentuh 44×44px** di perangkat mobile (meski masih memenuhi minimum 24×24px WCAG 2.2 SC 2.5.8).

---

## 5. Audit Teknis WCAG 2.2 AA

### Kontras Warna (Dihitung Eksak dari Token Hex di `src/styles/global.css`)
Standar WCAG 2.2 AA: **≥ 4.5:1** untuk teks normal, **≥ 3.0:1** untuk teks besar (`≥ 24px` normal atau `≥ 18.66px` bold).

| Pasangan Warna (Teks di atas Background) | Rasio Kontras | Status WCAG 2.2 AA | Konteks Penggunaan |
| --- | --- | --- | --- |
| `#552d1c` (`chocolate`) di atas `#f7f1e7` (`ivory`) | **10.51 : 1** | Pass | Teks utama & heading (Hero, Story, Gallery, AvailableOn, Header) |
| `#6b5347` (`ink-muted`) di atas `#f7f1e7` (`ivory`) | **6.33 : 1** | Pass | Deskripsi, caption, footnote di atas Ivory |
| `#8b5a28` (`caramel-ink`) di atas `#f7f1e7` (`ivory`) | **5.21 : 1** | Pass | Ikon panah & aksen di atas Ivory |
| `#552d1c` (`chocolate`) di atas `#efe4d3` (`ivory-deep`) | **9.40 : 1** | Pass | `.hero-service-link` |
| `#6b5347` (`ink-muted`) di atas `#efe4d3` (`ivory-deep`) | **5.66 : 1** | Pass | `.hero-services-note` |
| `#552d1c` (`chocolate`) di atas `#ffffff` (`white`) | **11.81 : 1** | Pass | Heading & link (Favorites, HowToOrder) |
| `#6b5347` (`ink-muted`) di atas `#ffffff` (`white`) | **7.11 : 1** | Pass | Deskripsi & note (Favorites, HowToOrder) |
| `#8b5a28` (`caramel-ink`) di atas `#ffffff` (`white`) | **5.85 : 1** | Pass | `.menu-index`, `.order-step-number`, `.platform-note` |
| `#f7f1e7` (`ivory`) di atas `#552d1c` (`chocolate`) | **10.51 : 1** | Pass | Teks utama Catering, E-book, Footer, `.btn--solid` |
| `#e7c39a` (`caramel-soft`) di atas `#552d1c` (`chocolate`) | **7.12 : 1** | Pass | Aksen `<em>` judul Catering/E-book, `.ebook-status`, `.footer-heading` |
| `#d8c2b2` (`cream-muted`) di atas `#552d1c` (`chocolate`) | **6.90 : 1** | Pass | Intro/body Catering, E-book, Footer, `.btn--disabled` |
| `rgb(247 241 231 / 0.64)` di atas `#552d1c` (`chocolate`) | **5.30 : 1** | Pass | `.photo-credit` di Catering |
| `#3d2014` (`chocolate-deep`) di atas `#c98a48` (`caramel`) | **5.10 : 1** | Pass | Teks WhyChooseUs (`#kenapa-kami`), `.btn--caramel`, hover `.btn--solid` |
| `#552d1c` (`chocolate`) di atas `#c98a48` (`caramel`) | **4.06 : 1** | **Pass (Large Text only)** | `.why-title em` (`makanan di meja.`). Ukuran `41.6px–69.6px` lolos syarat Large Text `≥ 3.0:1`, namun **gagal** `4.5:1` jika dipakai untuk teks ukuran normal. |

### Struktur Semantik & Heading
- **Landmark:** Lengkap dan valid — `<header>`, `<nav>` (desktop, mobile, hero-services, footer), `<main id="konten-utama">`, `<section>` dengan `aria-labelledby`, dan `<footer>`.
- **Urutan Heading:**
  - `<h1>`: Hanya 1 (`#hero-title` di `Hero.astro`).
  - `<h2>`: Setiap seksi utama (`#favorites-title`, `#catering-title`, `#story-title`, `#why-title`, `#gallery-title`, `#ebook-title`, `#order-title`, `#available-title`, `#footer-nav-title`, dan heading kontak footer).
  - `<h3>`: Sub-item di dalam seksi (`Favorites` `.menu-name`, `Catering` `.service-name`, `WhyChooseUs` `.why-item h3`, `HowToOrder` `.order-step h3`).
  - **Tidak ada heading yang melompat** atau `h1` ganda.

### Gambar & Media (`alt` text)
Seluruh gambar (`<img>` / Astro `<Image>`) memiliki atribut `alt`:
- **Logo (`Logo.astro`):** `alt="D'titans Food — Homemade Food & Catering"`
- **Hero (`Hero.astro`):** `alt="Ilustrasi daging panggang dengan sayuran hijau, cabai, dan saus di atas meja kayu."`
- **Favorites (`products.ts`, 6 gambar):** Seluruhnya memiliki `alt` deskriptif (diawali kata `"Ilustrasi ..."`).
- **Catering (`services.ts`, 3 gambar):** Seluruhnya memiliki `alt` deskriptif (diawali kata `"Ilustrasi ..."`).
- **OurStory (`OurStory.astro`):** `alt="Ilustrasi aneka bumbu dan rempah Indonesia di atas meja kayu."`
- **Gallery (`gallery.ts`, 6 gambar):** Seluruhnya memiliki `alt` deskriptif (diawali kata `"Ilustrasi ..."`).
- **Food Apps (`AvailableOn.astro`, 3 ikon SVG):** `alt=""` (tepat karena dekoratif, teks nama platform berada tepat di sebelahnya).
- **E-book Cover (`Ebook.astro`):** Dirender dengan `role="img"` dan `aria-label="Pratinjau sampul e-book From Our Kitchen dengan sampul sementara."` dengan konten dalam `aria-hidden="true"`.
- **Catatan:** Seluruh foto makanan/bumbu saat ini merupakan placeholder ilustrasi stok (ditandai `placeholder: true` di data).

### Interaktivitas & Keyboard
- **`<button>` vs `<a>`:** Tepat — aksi buka/tutup dialog menu menggunakan `<button type="button">`; navigasi dan link WhatsApp menggunakan `<a>`; kontrol non-aktif (E-book & Food Apps saat belum dikonfigurasi) dirender sebagai `<span>`/`<div>` dengan `aria-disabled="true"` (tidak memakai `href="#"`).
- **`aria-label`:** Disediakan pada link logo (`"D'titans Food, kembali ke bagian awal"`), WhatsApp CTA (`"Pesan via WhatsApp"`, `"Tanyakan menu ini: ... via WhatsApp"`, dll.), serta `aria-expanded`/`aria-controls`/`aria-haspopup="dialog"` pada tombol Menu.
- **`focus-visible`:** Didefinisikan jelas dengan `outline: 2px solid ...; outline-offset: 4px;` yang menyesuaikan warna latar (`--color-chocolate`, `--color-caramel-soft`, `--color-chocolate-deep`).
- **Indikator Link selain Warna:** `.text-link`, `.photo-credit a`, dan `.gallery-footnotes a` memiliki `text-decoration-line: underline`. **Namun**, `.footer-links a` menggunakan `text-decoration: none` pada state default (garis bawah hanya muncul saat `:hover`), dan `.nav-link` hanya menampilkan garis bawah animasi saat `:hover`/`:focus-visible`.

---

## 6. Checklist POV Pengunjung Jasa Catering

| Kebutuhan Informasi Pengunjung | Status | Bukti / Lokasi di Codebase |
| --- | --- | --- |
| **Area jangkauan pengiriman / lokasi dapur** | **Tidak Ada** | Tidak ditemukan informasi kota, alamat dapur, maupun area layanan pengiriman di seluruh file `src/`. |
| **Kisaran harga / price list / paket per pax** | **Tidak Ada** | Tidak ada harga/paket per pax. Dinyatakan eksplisit di `src/data/content.ts`: *"Harga, porsi, dan ketersediaan dibicarakan langsung melalui WhatsApp."* (`favoritesContent.note`) dan *"Detail seperti porsi, harga, dan waktu disepakati langsung lewat percakapan."* (`cateringContent.note`). |
| **Minimum order (MOQ) & waktu pemesanan (H-berapa)** | **Tidak Ada** | Tidak ada angka MOQ maupun lead time pemesanan (misal H-3). Di `orderContent.steps` (`src/data/content.ts`) hanya tertulis *"Kirim pesan dengan tanggal, jumlah tamu, dan gambaran acara Anda"*. |
| **Informasi sertifikasi Halal / bahan baku** | **Tidak Ada** | Tidak ada penyebutan status Halal, sertifikasi, ataupun keterangan bahan baku di seluruh codebase. |
| **Jenis acara yang dilayani** | **Ada (Sebagian)** | Disebutkan di `src/data/content.ts` (`heroContent.description`: *"meja sehari-hari, syukuran, dan perayaan kecil"*), `src/data/services.ts` (*Tumpeng*: *"syukuran, ulang tahun, dan acara keluarga"*; *Custom Cakes*: *"perayaan"*; *Catering*: *"acara keluarga, kantor, dan pertemuan"*), dan `src/data/site.ts` (*"meja keluarga, syukuran, dan momen istimewa"*). Acara pernikahan tidak disebut secara eksplisit. |
| **Bukti sosial (testimoni, daftar klien, portofolio acara)** | **Tidak Ada** | Tidak ada testimoni klien, rating, daftar perusahaan/klien, maupun foto dokumentasi acara nyata (seluruh foto masih berstatus ilustrasi placeholder). |
