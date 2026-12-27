# Kopi Ryujayz — Website Profil UMKM

Website profil satu halaman untuk **Kopi Ryujayz**, kedai kopi, minuman, dan camilan hangat di Kota Tangerang (buka setiap hari, 09.00 – 22.00 WIB).

Dibangun hanya dengan **HTML5, CSS3, dan JavaScript ES6**, tanpa framework, tanpa proses build, dan tanpa backend. Siap di-deploy sebagai situs statis ke Vercel.

## Struktur File

```
index.html   → struktur semantic HTML5
style.css    → gaya visual, CSS variables, transisi, dan media queries
script.js    → data produk, filter, lightbox, menu mobile, scroll spy, validasi form
README.md    → dokumentasi proyek
```

## 6 Fitur Utama

1. **Navbar sticky responsif** — indikator menu aktif saat scroll dan menu hamburger di layar mobile.
2. **Menu & Harga dinamis** — 10 produk dirender dari array JavaScript, lengkap dengan format Rupiah dan badge Favorit.
3. **Filter kategori interaktif** — tab Semua, Kopi, Non-Kopi, dan Makanan & Pastry.
4. **Tombol Pesan Menu** — otomatis menggulir ke form kontak dan mengisi pesan sesuai menu yang dipilih.
5. **Galeri dengan lightbox** — 6 foto, navigasi Prev/Next, tutup lewat tombol ×, klik area gelap, atau Escape, serta panah keyboard.
6. **Lokasi & kontak** — peta Google Maps tersemat, serta formulir pesan simulasi dengan validasi inline (tidak mengirim data ke server).

## Cara Membuka Secara Lokal

1. Unduh atau salin keempat file ke dalam satu folder.
2. Klik dua kali `index.html` untuk membukanya di browser. Koneksi internet dibutuhkan untuk Google Fonts, foto, dan peta.
3. Opsional, jalankan server statis lokal, misalnya `python3 -m http.server 8000`, lalu buka `http://localhost:8000`.

## Deploy ke Vercel

Impor folder proyek ke Vercel sebagai proyek statis. Tidak ada build command dan tidak ada environment variable.
