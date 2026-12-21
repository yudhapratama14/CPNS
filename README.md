# Saku CPNS · Belajar & Tryout SKD CPNS 2026

Aplikasi web *Progressive Web App* (PWA) untuk belajar materi, latihan soal, dan simulasi Tryout SKD CPNS (TWK, TIU, TKP) yang di-host di GitHub Pages dengan backend Google Apps Script.

## Struktur Proyek

```text
CPNS/
├── index.html          # Markup utama (~40 KB) + pemuatan CSS & JS berurutan
├── manifest.json       # Konfigurasi PWA
├── sw.js               # Service Worker (offline cache & precache aset)
├── icon-192.png        # Ikon aplikasi 192×192
├── icon-512.png        # Ikon aplikasi 512×512
├── css/
│   ├── core.css        # CSS utama (<head>)
│   └── body.css        # CSS tambahan (<body>) sesuai urutan cascade
├── js/
│   ├── core/           # Config (SAKU_ENDPOINT), logika inti, sinkronisasi, arena
│   ├── data/           # Bank soal & data materi terpisah agar mudah diedit
│   └── modules/        # Modul fitur, SVG corat-coret, stikman, ranking, survei
├── assets/
│   ├── fonts/          # Font kustom (hasil ekstraksi base64)
│   └── images/         # Gambar WebP, PNG, dan SVG
└── backend/            # (Di-.gitignore — lokal saja, TIDAK ikut ke GitHub)
    ├── Code.gs
    ├── tambahan-online.gs
    └── Code-survey-tambahan.gs
```

## Menjalankan Secara Lokal

Karena aplikasi memakai file eksternal (`css/`, `js/`, `assets/`) dan Service Worker, buka lewat server lokal (bukan klik ganda `file://`):

```powershell
npx serve .
```

Atau pakai ekstensi **Live Server** di VS Code.

## Checklist Setiap Kali Update

1. **Setelah mengubah CSS/JS/aset:** naikkan versi `V` di `sw.js` (contoh: `saku-cpns-v8` → `saku-cpns-v9`) agar browser pengguna langsung mengambil versi terbaru.
2. **Jika menambah file baru di `css/`, `js/`, atau `assets/`:** masukkan path-nya ke array `CORE` di `sw.js` agar tetap tersedia saat offline.
3. **Jika mengubah `backend/*.gs`:** *copy-paste* ke editor Google Apps Script dan buat deployment versi baru. Pastikan `backend/` tetap tercantum di `.gitignore` dan simpan backup di luar repo publik.
4. **Uji cepat di browser:** buka DevTools (`F12`) → pastikan tab **Console** bersih dari error dan tab **Network** tidak ada status `404`.
