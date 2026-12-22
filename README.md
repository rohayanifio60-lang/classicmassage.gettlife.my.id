# classicmassage.gettlife.my.id

**Classic Spa & Massage Home Service Jakarta** adalah halaman informasi dan pemesanan layanan pijat serta spa klasik panggilan ke rumah, apartemen, dan hotel di seluruh wilayah DKI Jakarta untuk subdomain **classicmassage.gettlife.my.id** (bagian dari ekosistem **Gettlife**).

Seluruh tombol pemesanan, unduhan aplikasi, dan backlink berita di website ini mengarah langsung ke aplikasi resmi Gettlife di Google Play:

- **Subdomain:** `https://classicmassage.gettlife.my.id/`
- **Aplikasi Gettlife (Google Play):** `https://play.google.com/store/apps/details?id=net.gettlife.app`

---

## Fitur Utama

- **Halaman Utama (Hero):** Informasi ringkas layanan Classic Spa & Massage Jakarta, estimasi waktu kedatangan, jam operasional **24 jam setiap hari**, dan tombol pemesanan langsung ke Google Play.
- **Menu Perawatan Interaktif:** Katalog 6 layanan pijat dan spa klasik dengan filter kategori (`Semua`, `Pijat Klasik`, `Perawatan Tubuh`, `Refleksi & Wajah`), durasi sesi (60–120 menit), harga Rupiah transparan, dan tombol pesan di setiap layanan.
- **Standar Layanan & Jangkauan Jakarta:** Pemilih interaktif 5 wilayah administrasi (`Jakarta Selatan`, `Jakarta Pusat`, `Jakarta Barat`, `Jakarta Utara`, `Jakarta Timur`) beserta daftar area utama, jam operasional, dan estimasi kedatangan terapis.
- **Berita & Artikel (Backlink Gettlife):** Bagian liputan utama dan artikel panduan kebugaran di mana setiap judul dan tombol `Baca Berita` mengarah ke halaman aplikasi Gettlife di Google Play.
- **Ulasan Pelanggan:** Testimoni pelanggan dari berbagai kawasan di Jakarta lengkap dengan layanan yang dipesan.
- **SEO & Responsif:** Dilengkapi tag kanonis, OpenGraph metadata, serta tata letak responsif untuk desktop maupun seluler.

---

## Teknologi

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- Lucide React
- Node Test Runner (`node:test`) melalui `tsx`

---

## Struktur Proyek

```text
├── index.html                           # Metadata SEO, OpenGraph, canonical URL, dan Google Fonts
├── metadata.json                        # Nama & deskripsi aplikasi
├── src/
│   ├── App.tsx                          # Susunan utama halaman
│   ├── index.css                        # Tema warna, tipografi, dan konfigurasi Tailwind CSS
│   ├── main.tsx                         # Entry point React
│   ├── assets/images/                   # Foto editorial layanan & berita
│   ├── components/
│   │   ├── Header.tsx                   # Navigasi utama & menu seluler
│   │   ├── HeroSection.tsx              # Bagian pembuka & ringkasan keunggulan
│   │   ├── ServicesSection.tsx          # Katalog perawatan & filter kategori
│   │   ├── StandardsAndCoverageSection.tsx # Standar layanan & pemilih wilayah Jakarta
│   │   ├── NewsSection.tsx              # Bagian Berita & Artikel dengan backlink Google Play
│   │   ├── TestimonialsSection.tsx      # Ulasan pelanggan Jakarta
│   │   ├── ClosingCtaSection.tsx        # Ajakan unduh aplikasi Gettlife
│   │   ├── Footer.tsx                   # Footer navigasi & tautan Google Play
│   │   └── SafeImage.tsx                # Komponen gambar dengan fallback
│   ├── data/
│   │   └── spaData.ts                   # Data layanan, wilayah, artikel, testimoni, & URL Play Store
│   └── utils/
│       ├── catalog.ts                   # Fungsi filter, format Rupiah, pemilih wilayah, & validasi backlink
│       └── catalog.test.ts              # Unit test logika katalog & integritas backlink
```

---

## Menjalankan Secara Lokal

1. **Instal dependensi:**
   ```bash
   npm install
   ```

2. **Jalankan server pengembangan:**
   ```bash
   npm run dev
   ```

3. **Jalankan unit test:**
   ```bash
   npx tsx --test src/utils/catalog.test.ts
   ```

4. **Pemeriksaan tipe TypeScript & build produksi:**
   ```bash
   npm run lint
   npm run build
   ```

Hasil build statis siap deploy akan tersedia di folder `dist/`.

---

## Pengaturan Subdomain & Deployment

Untuk menayangkan website ke **`classicmassage.gettlife.my.id`**:

1. Jalankan `npm run build` lalu unggah atau hubungkan repositori ke penyedia hosting statis pilihan Anda (misalnya Cloud Run, Netlify, Vercel, Cloudflare Pages, atau Nginx).
2. Arahkan DNS record untuk host `classicmassage` pada domain `gettlife.my.id`:
   - Gunakan record **`CNAME`** ke alamat target hosting Anda, **atau**
   - Gunakan record **`A`** ke alamat IP server hosting Anda.
3. Aktifkan sertifikat SSL/HTTPS untuk `classicmassage.gettlife.my.id`.

---

## Mengubah Konten & Tautan

Seluruh teks layanan, harga, wilayah Jakarta, daftar berita, subdomain, serta URL Google Play dikelola terpusat di:

- `src/data/spaData.ts` (`SITE_SUBDOMAIN`, `PLAY_STORE_URL`, `TREATMENTS`, `JAKARTA_ZONES`, `NEWS_ARTICLES`, `TESTIMONIALS`)
- `index.html` (`<title>`, `<meta name="description">`, `og:url`, dan `<link rel="canonical">`)

Setelah melakukan perubahan, jalankan ulang `npx tsx --test src/utils/catalog.test.ts` dan `npm run build` untuk memastikan seluruh tautan backlink tetap valid.

---

&copy; 2026 Classic Spa &amp; Massage Home Service Jakarta · `classicmassage.gettlife.my.id`
