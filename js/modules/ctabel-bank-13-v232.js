/* ==========================================================================
   Saku CPNS — Bank Latihan HOTS Soal Cerita Tabel (v232 · +13 Soal -> Total 30)
   Mencakup 5 variasi utama SKD 2026/2027:
   1. Evaluasi Strategi Multi-Syarat (Deadline + Pagu Biaya + Termurah)
   2. Efisiensi / Biaya Satuan / Produktivitas per Petugas / Konsumsi BBM
   3. Persentase Kenaikan, Realisasi Anggaran, & Rata-rata Berbobot
   4. Kombinasi Rute Waktu-Biaya & Tarif Progresif
   5. Optimasi Paket Pengadaan & Lolos QC (Persentase Cacat)
   Terhubung otomatis ke QZ.ctabel (17 -> 30), Beranda, Progres Saya (AX/AXG
   & Radar), Buku Salah, & Arena Tryout (__ARENA_NEW.tiu).
   ========================================================================== */
(function () {
  "use strict";
  try {
    var tbl = function (head, rows) {
      var th = head.map(function (h) {
        return '<th style="border:1px solid #cbd5e1;padding:6px 8px;background:#fce7e7;color:#0f172a;text-align:center;font-weight:700">' + h + '</th>';
      }).join("");
      var tr = rows.map(function (r) {
        return '<tr>' + r.map(function (c, i) {
          return '<td style="border:1px solid #cbd5e1;padding:6px 8px;vertical-align:top;' + (i === 0 ? 'font-weight:600;text-align:center' : 'text-align:center') + '">' + c + '</td>';
        }).join("") + '</tr>';
      }).join("");
      return '<div style="overflow-x:auto;margin:8px 0"><table style="width:100%;border-collapse:collapse;font-size:.92em;background:#fff;color:#0f172a"><thead><tr>' + th + '</tr></thead><tbody>' + tr + '</tbody></table></div>';
    };

    var ITEMS = [
      /* 1. Evaluasi Strategi (2 lolos -> pilih termurah) */
      {
        q: "Dinas sosial harus mendistribusikan 4.800 dus bantuan paling lambat 16 hari kerja. Saat ini tersedia 3 truk, masing-masing mengangkut 80 dus per hari. Batas tambahan biaya adalah Rp20.000.000,00. Tiga strategi diajukan sebagai berikut." +
          tbl(["Strategi", "Dampak", "Tambahan Biaya"], [
            ["1", "Menambah 1 truk dengan kapasitas sama", "Rp18.000.000"],
            ["2", "Lembur sehingga kapasitas tiap truk naik 25%", "Rp14.000.000"],
            ["3", "Rute pintas sehingga kapasitas tiap truk naik 20%", "Rp9.000.000"]
          ]) +
          "Ketentuan: (1) Selesai paling lambat 16 hari kerja; (2) Tambahan biaya tidak melebihi batas; (3) Jika lebih dari satu strategi memenuhi, dipilih biaya terendah. Strategi yang paling tepat adalah...",
        o: ["Strategi 1", "Strategi 2", "Strategi 3", "Strategi 1 dan Strategi 2 sama tepat", "Tidak ada strategi yang memenuhi"],
        a: 1,
        e: "Kunci B. Target minimal = 4.800 ÷ 16 = 300 dus/hari. Awal = 3×80 = 240 dus/hari. Strategi 1: 4×80 = 320 dus/hari (15 hari ✓), biaya Rp18 jt (✓). Strategi 2: 240×1,25 = 300 dus/hari (16 hari ✓), biaya Rp14 jt (✓). Strategi 3: 240×1,20 = 288 dus/hari (16,7 hari ✕). Karena Strategi 1 & 2 sama-sama memenuhi, pilih biaya terendah → Strategi 2 (Rp14 jt)."
      },
      /* 2. Evaluasi Strategi (hanya Strategi 3 lolos) */
      {
        q: "Sebuah balai pelatihan merencanakan pengecatan dinding seluas 2.700 m² paling lambat 15 hari kerja. Saat ini bekerja 4 tim, masing-masing menyelesaikan 35 m² per hari. Batas tambahan biaya adalah Rp16.000.000,00. Tiga strategi diajukan sebagai berikut." +
          tbl(["Strategi", "Dampak", "Tambahan Biaya"], [
            ["1", "Menambah 2 tim dengan produktivitas sama", "Rp19.000.000"],
            ["2", "Menambah 1 tim dengan produktivitas sama", "Rp10.000.000"],
            ["3", "Menyewa mesin semprot sehingga hasil tiap tim naik 30%", "Rp15.000.000"]
          ]) +
          "Ketentuan: (1) Selesai paling lambat 15 hari kerja; (2) Tambahan biaya tidak melebihi batas; (3) Jika lebih dari satu memenuhi, dipilih biaya terendah. Strategi yang paling tepat adalah...",
        o: ["Strategi 1", "Strategi 2", "Strategi 3", "Strategi 2 dan Strategi 3 sama tepat", "Tidak ada strategi yang memenuhi"],
        a: 2,
        e: "Kunci C. Target minimal = 2.700 ÷ 15 = 180 m²/hari. Awal = 4×35 = 140 m²/hari. Strategi 1: 6×35 = 210 m²/hari (✓), tapi biaya Rp19 jt > Rp16 jt (✕). Strategi 2: 5×35 = 175 m²/hari (< 180 → 15,4 hari ✕). Strategi 3: 140×1,30 = 182 m²/hari (14,8 hari ✓) & biaya Rp15 jt ≤ Rp16 jt (✓). Hanya Strategi 3 memenuhi."
      },
      /* 3. Evaluasi Strategi (tidak ada yang memenuhi) */
      {
        q: "Arsip daerah harus memindai 6.000 berkas paling lambat 10 hari kerja. Saat ini tersedia 5 mesin pemindai, masing-masing memindai 90 berkas per hari. Batas tambahan biaya adalah Rp12.000.000,00. Tiga strategi diajukan sebagai berikut." +
          tbl(["Strategi", "Dampak", "Tambahan Biaya"], [
            ["1", "Menambah 2 mesin pemindai berkapasitas sama", "Rp15.000.000"],
            ["2", "Lembur sehingga output tiap mesin naik 30%", "Rp11.000.000"],
            ["3", "Menambah staf bantu sehingga output tiap mesin naik 20%", "Rp8.000.000"]
          ]) +
          "Ketentuan: (1) Selesai paling lambat 10 hari kerja; (2) Tambahan biaya tidak melebihi batas; (3) Jika lebih dari satu memenuhi, dipilih biaya terendah. Strategi yang paling tepat adalah...",
        o: ["Strategi 1", "Strategi 2", "Strategi 3", "Strategi 2 dan Strategi 3 sama baik", "Tidak ada strategi yang memenuhi ketentuan"],
        a: 4,
        e: "Kunci E. Target minimal = 6.000 ÷ 10 = 600 berkas/hari. Awal = 5×90 = 450 berkas/hari. Strategi 1: 7×90 = 630/hari (✓), tapi biaya Rp15 jt > Rp12 jt (✕). Strategi 2: 450×1,30 = 585/hari (< 600 ✕). Strategi 3: 450×1,20 = 540/hari (< 600 ✕). Tidak ada strategi yang memenuhi kedua syarat."
      },
      /* 4. Efisiensi Vendor Katering (harga bersih per porsi) */
      {
        q: "Panitia seminar membandingkan penawaran 4 vendor katering berdasarkan tabel berikut." +
          tbl(["Vendor", "Harga per Paket", "Isi (porsi/paket)", "Diskon"], [
            ["A", "Rp600.000", "25", "10%"],
            ["B", "Rp720.000", "30", "15%"],
            ["C", "Rp800.000", "40", "5%"],
            ["D", "Rp500.000", "20", "20%"]
          ]) +
          "Vendor yang menawarkan harga bersih per porsi PALING MURAH adalah...",
        o: ["Vendor A", "Vendor B", "Vendor C", "Vendor D", "Vendor C dan D sama murah"],
        a: 2,
        e: "Kunci C. Hitung harga bersih/porsi: A = 90%×600.000 ÷ 25 = 540.000 ÷ 25 = Rp21.600; B = 85%×720.000 ÷ 30 = 612.000 ÷ 30 = Rp20.400; C = 95%×800.000 ÷ 40 = 760.000 ÷ 40 = Rp19.000 (TERMURAH!); D = 80%×500.000 ÷ 20 = 400.000 ÷ 20 = Rp20.000. Jebakan D: diskon terbesar 20% belum tentu harga per porsi termurah."
      },
      /* 5. Produktivitas per Petugas per Jam */
      {
        q: "Tabel berikut mencatat hasil verifikasi berkas pada empat loket pelayanan publik." +
          tbl(["Loket", "Berkas Selesai", "Jumlah Petugas", "Lama Kerja"], [
            ["1", "180", "3 orang", "5 jam"],
            ["2", "240", "4 orang", "4 jam"],
            ["3", "210", "5 orang", "3 jam"],
            ["4", "260", "4 orang", "5 jam"]
          ]) +
          "Loket dengan rata-rata produktivitas per petugas per jam PALING TINGGI adalah...",
        o: ["Loket 1", "Loket 2", "Loket 3", "Loket 4", "Loket 2 dan Loket 3 sama tinggi"],
        a: 1,
        e: "Kunci B. Rumus = Berkas ÷ (Petugas × Jam): Loket 1 = 180 ÷ 15 = 12; Loket 2 = 240 ÷ 16 = 15 (TERTINGGI!); Loket 3 = 210 ÷ 15 = 14; Loket 4 = 260 ÷ 20 = 13. Jebakan Loket 4: total berkas terbanyak (260), tapi jam-orangnya paling besar (20)."
      },
      /* 6. Konsumsi BBM Paling Irit vs Paling Boros */
      {
        q: "Data uji pemakaian BBM empat mobil dinas disajikan pada tabel berikut." +
          tbl(["Mobil", "Jarak Tempuh", "BBM Terpakai"], [
            ["P", "216 km", "18 liter"],
            ["Q", "270 km", "20 liter"],
            ["R", "224 km", "16 liter"],
            ["S", "300 km", "25 liter"]
          ]) +
          "Jika harga BBM Rp10.000 per liter, selisih biaya BBM antara mobil paling boros dan paling irit untuk perjalanan dinas sejauh 420 km adalah...",
        o: ["Rp25.000", "Rp35.000", "Rp40.000", "Rp50.000", "Rp60.000"],
        a: 3,
        e: "Kunci D. Efisiensi (km/L): P = 216÷18 = 12 km/L; Q = 270÷20 = 13,5 km/L; R = 224÷16 = 14 km/L (paling irit); S = 300÷25 = 12 km/L (paling boros bersama P). Untuk 420 km: boros butuh 420÷12 = 35 L (Rp350.000), irit butuh 420÷14 = 30 L (Rp300.000). Selisih = Rp50.000."
      },
      /* 7. Persentase Kenaikan Tertinggi (jebakan nominal) */
      {
        q: "Tabel berikut menunjukkan jumlah permohonan layanan daring di empat dinas pada Triwulan I dan Triwulan II." +
          tbl(["Dinas", "Triwulan I", "Triwulan II"], [
            ["Dinas A", "80", "108"],
            ["Dinas B", "120", "156"],
            ["Dinas C", "200", "250"],
            ["Dinas D", "50", "64"]
          ]) +
          "Dinas yang mengalami PERSENTASE kenaikan permohonan tertinggi adalah...",
        o: ["Dinas A", "Dinas B", "Dinas C", "Dinas D", "Dinas A dan B sama tinggi"],
        a: 0,
        e: "Kunci A. Persentase kenaikan = (Selisih ÷ Awal) × 100%: A = 28/80 = 35% (TERTINGGI!); B = 36/120 = 30%; C = 50/200 = 25% (jebakan kenaikan nominal terbesar +50); D = 14/50 = 28%."
      },
      /* 8. Realisasi Serapan Anggaran Gabungan */
      {
        q: "Realisasi anggaran tiga program prioritas daerah tercatat pada tabel berikut." +
          tbl(["Program", "Pagu Anggaran", "Serapan"], [
            ["Pendidikan", "Rp400 juta", "85%"],
            ["Kesehatan", "Rp300 juta", "90%"],
            ["Infrastruktur", "Rp300 juta", "70%"]
          ]) +
          "Persentase serapan anggaran GABUNGAN dari ketiga program tersebut adalah...",
        o: ["78%", "80%", "81,7%", "82%", "85%"],
        a: 3,
        e: "Kunci D. Jangan langsung dirata-rata (85+90+70)/3 = 81,7% (jebakan C!) karena pagu tiap program berbeda. Hitung nominal serapan: Pendidikan = 85%×400 = 340 jt; Kesehatan = 90%×300 = 270 jt; Infrastruktur = 70%×300 = 210 jt. Total serapan = 820 jt dari total pagu 1.000 jt → 820/1.000 = 82%."
      },
      /* 9. Rata-rata Berbobot 4 Kelas Pelatihan */
      {
        q: "Hasil evaluasi empat kelas pelatihan dasar CPNS dirangkum pada tabel berikut." +
          tbl(["Kelas", "Jumlah Peserta", "Rata-rata Nilai"], [
            ["A", "20 orang", "75"],
            ["B", "30 orang", "80"],
            ["C", "25 orang", "84"],
            ["D", "25 orang", "88"]
          ]) +
          "Rata-rata nilai gabungan seluruh peserta pelatihan tersebut adalah...",
        o: ["82,0", "81,75", "81,5", "82,5", "83,0"],
        a: 0,
        e: "Kunci A. Total nilai = (20×75) + (30×80) + (25×84) + (25×88) = 1.500 + 2.400 + 2.100 + 2.200 = 8.200. Total peserta = 20 + 30 + 25 + 25 = 100. Rata-rata gabungan = 8.200 ÷ 100 = 82,0. Jebakan B (81,75) adalah rata-rata polos tanpa bobot jumlah peserta."
      },
      /* 10. Kombinasi Rute Tercepat dengan Batas Biaya */
      {
        q: "Seorang pegawai akan melakukan perjalanan dinas dari Kota X ke Kota Z dengan batas anggaran transportasi maksimal Rp250.000,00. Empat pilihan rute tersaji pada tabel berikut." +
          tbl(["Rute", "Waktu Tahap 1", "Waktu Tahap 2", "Total Biaya"], [
            ["Rute 1", "150 menit", "30 menit", "Rp220.000"],
            ["Rute 2", "60 menit", "45 menit", "Rp360.000"],
            ["Rute 3", "120 menit", "40 menit", "Rp235.000"],
            ["Rute 4", "210 menit", "0 menit", "Rp190.000"]
          ]) +
          "Rute PALING CEPAT yang masih memenuhi batas anggaran adalah...",
        o: ["Rute 1", "Rute 2", "Rute 3", "Rute 4", "Rute 1 dan Rute 3 sama cepat"],
        a: 2,
        e: "Kunci C. Saring anggaran ≤ Rp250.000 dulu: Rute 2 (Rp360.000) langsung GUGUR! Bandingkan waktu yang lolos: Rute 1 = 180 menit; Rute 3 = 160 menit (TERCEPAT!); Rute 4 = 210 menit (termurah tapi paling lambat)."
      },
      /* 11. Tarif Sewa Ruang Progresif */
      {
        q: "Tarif sewa aula pertemuan ditetapkan secara progresif berdasarkan tabel berikut." +
          tbl(["Komponen Biaya", "Tarif"], [
            ["2 jam pertama", "Rp400.000 (paket)"],
            ["Jam ke-3 s.d. jam ke-5", "Rp150.000 / jam"],
            ["Jam ke-6 dan seterusnya", "Rp120.000 / jam"],
            ["Biaya kebersihan (tetap)", "Rp100.000"]
          ]) +
          "Jika suatu instansi menyewa aula mulai pukul 08.00 hingga 15.00, total biaya yang harus dibayar adalah...",
        o: ["Rp1.090.000", "Rp1.120.000", "Rp1.150.000", "Rp1.190.000", "Rp1.240.000"],
        a: 3,
        e: "Kunci D. Durasi 08.00–15.00 = 7 jam. Rincian: 2 jam pertama = Rp400.000; jam ke-3, 4, 5 (3 jam) = 3×150.000 = Rp450.000; jam ke-6 & 7 (2 jam) = 2×120.000 = Rp240.000; kebersihan = Rp100.000. Total = 400.000 + 450.000 + 240.000 + 100.000 = Rp1.190.000. Jebakan A lupa biaya kebersihan."
      },
      /* 12. Optimasi Paket Pengadaan ATK */
      {
        q: "Bagian umum membutuhkan minimal 60 rim kertas dan 40 kotak pulpen. Empat jenis paket pengadaan (hanya boleh memilih satu jenis paket dalam jumlah kelipatan bulat) tertera pada tabel berikut." +
          tbl(["Paket", "Kertas (rim)", "Pulpen (kotak)", "Harga per Paket"], [
            ["Paket 1", "30", "20", "Rp2.100.000"],
            ["Paket 2", "20", "15", "Rp1.350.000"],
            ["Paket 3", "15", "10", "Rp1.080.000"],
            ["Paket 4", "60", "40", "Rp4.150.000"]
          ]) +
          "Pilihan paket dengan total biaya PALING HEMAT untuk memenuhi seluruh kebutuhan tersebut adalah...",
        o: ["Paket 1 (Rp4.200.000)", "Paket 2 (Rp4.050.000)", "Paket 3 (Rp4.320.000)", "Paket 4 (Rp4.150.000)", "Paket 2 dan Paket 4 sama hemat"],
        a: 1,
        e: "Kunci B. Hitung kelipatan minimal agar rim ≥ 60 dan pulpen ≥ 40: Paket 1 butuh 2 paket (60 rim, 40 kotak) = Rp4.200.000; Paket 2 butuh 3 paket (60 rim, 45 kotak) = 3×1.350.000 = Rp4.050.000 (TERMURAH!); Paket 3 butuh 4 paket = Rp4.320.000; Paket 4 butuh 1 paket = Rp4.150.000."
      },
      /* 13. Persentase Produk Lolos QC dari 3 Lini */
      {
        q: "Hasil pemeriksaan mutu (QC) tiga lini produksi alat kesehatan tercatat pada tabel berikut." +
          tbl(["Lini", "Total Produksi", "Persentase Cacat"], [
            ["Lini A", "500 unit", "4%"],
            ["Lini B", "600 unit", "5%"],
            ["Lini C", "900 unit", "10%"]
          ]) +
          "Persentase keseluruhan produk dari ketiga lini yang LOLOS pemeriksaan mutu adalah...",
        o: ["90%", "91%", "92%", "93,7%", "93%"],
        a: 4,
        e: "Kunci E. Hitung jumlah cacat tiap lini: A = 4%×500 = 20; B = 5%×600 = 30; C = 10%×900 = 90. Total cacat = 140 dari total 2.000 unit → persentase cacat = 140/2.000 = 7%. Jadi yang LOLOS = 100% − 7% = 93% (1.860 unit). Jebakan D (93,7%) berasal dari rata-rata polos (96+95+90)/3 tanpa bobot."
      }
    ];

    /* 1. Sambungkan ke QZ.ctabel (otomatis terhitung di Latihan, Dashboard, Progres Saya, & Buku Salah) */
    if (typeof QZ !== "undefined") {
      if (!Array.isArray(QZ.ctabel)) QZ.ctabel = [];
      var exists = new Set(QZ.ctabel.map(function (x) { return String(x && x.q || "").slice(0, 60); }));
      ITEMS.forEach(function (it) {
        if (!exists.has(it.q.slice(0, 60))) {
          QZ.ctabel.push({ q: it.q, o: it.o, a: it.a, e: it.e, _ct232: 1 });
        }
      });
    }

    /* 2. Sambungkan juga ke Arena Tryout (__ARENA_NEW.tiu) */
    if (window.__ARENA_NEW && Array.isArray(window.__ARENA_NEW.tiu)) {
      var exAr = new Set(window.__ARENA_NEW.tiu.map(function (r) { return String(r[1] || "").slice(0, 60); }));
      ITEMS.forEach(function (it) {
        if (!exAr.has(it.q.slice(0, 60))) {
          window.__ARENA_NEW.tiu.push(["ctabel", it.q, it.o, it.a, it.e]);
        }
      });
    }
  } catch (e) {}
})();
