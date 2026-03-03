# PRODUCT REQUIREMENT DOCUMENT (PRD)
## Landing Page Thrift Store - BALL Collection

### 1. RINGKASAN EKSEKUTIF
**Tujuan:** Landing page untuk mengumumkan koleksi bola baru, promo, dan membangun brand awareness, dengan fokus mengarahkan pengunjung ke kontak admin.

---

### 2. TARGET AUDIENCE
- Pemilik usaha retail thrifting
- Gen Z
- Mencari bola berkualitas dengan harga kompetitif dan bergaransi

---

### 3. BRAND & DESAIN
**Konsep Visual:** Estetik minimalis
- Warna: Netral/monokrom dengan aksen lembut
- Font: Sans-serif modern (contoh: Inter, Poppins)
- Tata letak: Bersih, banyak ruang kosong, fokus ke produk

---

### 4. STRUKTUR HALAMAN (DARI ATAS KE BAWAH)

#### A. **Header**
- Logo
- Navigasi sederhana: Home | Koleksi | Tentang Kami | Kontak
- Tombol "Hubungi Admin" (WhatsApp)

#### B. **Hero Section**
- Judul besar: "BALL Berkualitas untuk Bisnis Thrift-mu"
- Sub-judul: "Temukan koleksi bola terbaru dengan harga promo dan garansi"
- Tombol CTA: "Lihat Koleksi" (scroll ke bagian produk) dan "Hubungi Admin"

#### C. **Koleksi Terlaris** (Grid 3-4 produk)
- Foto produk (placeholder dulu)
- Nama bola
- Harga promo (jika ada)
- Tombol kecil: "Tanya via WA" (langsung ke nomor admin dengan pesan otomatis menyebut produk ini)

#### D. **Promo Spesial** (Section terpisah)
- Banner besar untuk promo Ramadan atau event tertentu
- Contoh: "Ramadan Sale - Diskon 15% untuk pembelian 3 bola!"
- Tombol: "Tanya Promo Ini"

#### E. **Koleksi Terbaru** (Grid 3-4 produk)
- Sama seperti koleksi terlaris
- Fokus pada produk yang baru datang

#### F. **Tentang Kami**
- Cerita singkat misi thrift store
- Visi: Menyediakan bola berkualitas dengan harga bersahabat untuk pebisnis thrifting
- Nilai: Kualitas, Garansi, Kepercayaan

#### G. **Footer**
- Kontak: WhatsApp, Instagram
- Jam operasional
- Lokasi (jika ada toko fisik)

---

### 5. FITUR & FUNGSIONALITAS

| Fitur | Keterangan |
|-------|------------|
| **Statik Page** | HTML/CSS biasa, belum perlu CMS |
| **Grid Produk** | Menampilkan foto, nama, harga, tombol "Tanya via WA" |
| **Tombol WA Dinamis** | Setiap produk punya link WA dengan pesan otomatis: "Halo, saya tertarik dengan [Nama Produk]. Apakah masih tersedia?" |
| **Integrasi WA** | Semua tombol CTA mengarah ke nomor admin |
| **Mobile Responsive** | Harus rapi di HP (karena target Gen Z banyak akses dari HP) |

---

### 6. CALL TO ACTION (CTA)
**Utama:** Hubungi Admin via WhatsApp
**Sekunder:** Kunjungi Instagram

Semua tombol akan mengarah ke kontak, bukan ke pembelian langsung.

---

### 7. KONTEN PRODUK (SEMENTARA)
- Gunakan foto placeholder dari Unsplash/Pexels dengan gaya estetik
- Nama produk: Contoh: "Bola Vintage A", "Bola Premium B", dll.
- Harga: Rp XX.XXX (atau tulis "Hubungi untuk harga")

---

### 8. PRIORITAS FITUR (MVP)

| Prioritas | Fitur |
|-----------|-------|
| P0 (Wajib) | Hero section, grid produk, tombol WA, mobile responsive |
| P1 (Penting) | Section promo, tentang kami, footer kontak |
| P2 (Nice to have) | Animasi ringan, galeri Instagram, testimoni |

---

### 9. TEKNOLOGI YANG DIREKOMENDASIKAN
- HTML, CSS, JavaScript vanilla (ringan, cepat)
- Atau pakai Tailwind CSS untuk styling lebih cepat
- Hosting: Netlify / Vercel / GitHub Pages (gratis)

---


