/* ==========================================================================
   Saku CPNS v435 - Ringkasan 3 Langkah (Step-by-Step) Sederhana Materi TIU
   Menyederhanakan seluruh 11 sub-bab TIU (Verbal, Numerik, Figural) agar
   langsung paham alur pengerjaan tanpa bingung rumus panjang.
   ========================================================================== */
(function () {
  "use strict";

  var GUIDES = {
    induktif: {
      title: "Alur Cepat Analogi & Induktif (3 Langkah)",
      steps: [
        "<b>Buat 1 kalimat penghubung pendek</b> antara kata kiri dan kata kanan (contoh: Dokter <i>bekerja di</i> Rumah Sakit).",
        "<b>Cek arah hubungannya</b>, jangan sampai terbalik (kiri-ke-kanan harus sama persis dengan opsi jawaban).",
        "<b>Uji dengan kalimat yang sama ke opsi A-E</b>; jika masih ada 2 opsi mirip, persempit jenis hubungannya (alat, proses, atau sebab-akibat)."
      ],
      ex: "<b>Contoh kilat:</b> Kertas : Pohon = ... → Kalimat: Kertas <i>terbuat dari</i> Pohon → Cocokkan: Baju <i>terbuat dari</i> Kapas."
    },
    silo: {
      title: "Alur Cepat Silogisme (3 Langkah)",
      steps: [
        "<b>Coret kata yang kembar</b> di premis 1 dan premis 2 (itu cuma jembatan, jangan dimasukkan lagi ke kesimpulan).",
        "<b>Cek kata depan premisnya:</b> kalau ada kata <i>Sebagian/Ada</i>, kesimpulan WAJIB ikut <i>Sebagian/Ada</i> (haram pakai <i>Semua</i>).",
        "<b>Jangan pernah membalik panah:</b> Jika P → Q dan yang terjadi Q, <b>tidak bisa</b> disimpulkan P (yang sah hanya jika ~Q → ~P)."
      ],
      ex: "<b>Contoh kilat:</b> Semua ASN disiplin. Sebagian warga adalah ASN. → Coret <i>ASN</i> + ikut <i>Sebagian</i> → <b>Sebagian warga disiplin</b>."
    },
    analitis: {
      title: "Alur Cepat Penalaran Analitis (3 Langkah)",
      steps: [
        "<b>Jangan dibayangkan di kepala!</b> Langsung gambar kotak urutan (1-2-3-4-5) atau lingkaran meja di kertas buram.",
        "<b>Masukkan syarat yang PASTI dulu</b> (misal: A di kursi 1, atau B di ujung kanan), baru syarat yang masih menggantung.",
        "<b>Ikat pasangan yang menempel</b> (misal C selalu di sebelah D tulis jadi <code>[CD]</code>) lalu geser blok itu ke slot yang tersisa."
      ],
      ex: "<b>Contoh kilat:</b> 4 kursi. B di ujung kanan (4), A tepat di kiri B (3), C tidak di 1 → C pasti di 2, sisanya D di 1. Urutan: <b>D-C-A-B</b>."
    },
    hitung: {
      title: "Alur Cepat Berhitung Tanpa Panik (3 Langkah)",
      steps: [
        "<b>Ubah persen/desimal jelek ke pecahan istimewa</b> dulu (contoh: <code>12,5% = 1/8</code>, <code>33,3% = 1/3</code>, <code>37,5% = 3/8</code>).",
        "<b>Taksir angka bulatnya & cek digit terakhir</b> supaya langsung bisa coret 3 opsi yang jauh atau angka satuannya salah.",
        "<b>Kalau ketemu kuadrat angka besar</b> (seperti <code>2026² - 2024²</code>), pakai <code>(a - b)(a + b)</code> bukan dikali manual."
      ],
      ex: "<b>Contoh kilat:</b> <code>37,5% × 480</code> → ubah jadi <code>3/8 × 480</code> → <code>480 ÷ 8 = 60</code> → <code>3 × 60 = 180</code>."
    },
    deret: {
      title: "Alur Cepat Membaca Deret Angka (3 Langkah)",
      steps: [
        "<b>Hitung selisih antar angka bersebelahan dulu</b> (+ atau -); 60% soal deret SKD langsung ketemu polanya di tahap ini.",
        "<b>Kalau angkanya naik-turun tidak teratur</b>, hampir pasti itu <b>deret lompat</b> (cek suku ke-1, 3, 5 terpisah dari suku ke-2, 4, 6).",
        "<b>Kalau angkanya melonjak drastis</b>, langsung curigai pola <b>kali (×), pangkat (kuadrat atau kubik), atau Fibonacci</b> (jumlah 2 suku sebelumnya)."
      ],
      ex: "<b>Contoh kilat:</b> <code>3, 10, 6, 13, 9, ...</code> → Naik-turun! Cek lompat-1: <code>3 → 6 → 9</code> (+3) dan <code>10 → 13 → 16</code> (+3). Jawab: <b>16</b>."
    },
    banding: {
      title: "Alur Cepat Perbandingan Kuantitatif P vs Q (3 Langkah)",
      steps: [
        "<b>Samakan bentuk P dan Q dulu</b> (sama-sama pecahan, desimal, atau persen) tanpa perlu menghitung sampai angka koma panjang.",
        "<b>Sederhanakan kedua sisi bersama</b>: bilangan positif yang sama di P dan Q boleh dicoret/dibagi bareng supaya angkanya kecil.",
        "<b>Kalau ada huruf (x, y) tanpa syarat positif</b>, WAJIB uji minimal 2 angka: <b>positif, nol, dan negatif</b> (sering bikin jawabannya <i>tidak dapat ditentukan</i>)."
      ],
      ex: "<b>Contoh kilat:</b> <code>P = 2x</code>, <code>Q = 3x</code> (x bilangan bulat). Uji x = 1 → P < Q. Uji x = -1 → P > Q. Hasil berubah → <b>Hubungan tidak dapat ditentukan</b>."
    },
    cerita: {
      title: "Alur Cepat Soal Cerita & Kecukupan Data (3 Langkah)",
      steps: [
        "<b>Baca kalimat terakhir (pertanyaannya) dulu</b> biar tahu angka apa yang sebenarnya dicari, baru baca cerita dari awal.",
        "<b>Tentukan arah perbandingannya:</b> makin banyak orang → makin <i>cepat</i> selesai = <b>berbalik nilai</b> (kali sejajar); makin banyak barang → makin <i>mahal</i> = <b>senilai</b> (kali silang).",
        "<b>Khusus Kecukupan Data:</b> uji pernyataan (1) sendirian, tutup (1) lalu uji (2) sendirian; baru gabung keduanya jika masing-masing gagal memberi 1 jawaban pasti."
      ],
      ex: "<b>Contoh kilat:</b> 6 pekerja selesai 10 hari, kalau 15 pekerja berapa hari? Berbalik nilai → <code>6 × 10 = 15 × t</code> → <code>t = 60 ÷ 15 = 4 hari</code>."
    },
    ctabel: {
      title: "Alur Cepat Soal Tabel & Grafik (3 Langkah)",
      steps: [
        "<b>Cek judul, satuan (ribuan/jutaan/%), dan pertanyaan</b> dulu sebelum melirik isi angka di tabel.",
        "<b>Fokus hanya ke baris & kolom yang ditanya</b>; abaikan kolom lain yang sengaja dipasang sebagai pengecoh.",
        "<b>Untuk menghitung persen kenaikan/penurunan</b>, ingat 1 rumus saja: <code>(Selisih ÷ Nilai Awal) × 100%</code>, lalu bulatkan untuk eliminasi opsi."
      ],
      ex: "<b>Contoh kilat:</b> Naik dari 40 ke 50 → Selisih = 10, Nilai Awal = 40 → <code>10 ÷ 40 = 1/4 = 25%</code>."
    },
    figanalogi: {
      title: "Alur Cepat Figural Analogi (3 Langkah)",
      steps: [
        "<b>Pecah gambar jadi 1 elemen saja dulu</b> (misal fokus ke bentuk luarnya saja, atau titik hitamnya saja), jangan melihat semuanya sekaligus.",
        "<b>Catat 1 perubahan utama dari Gambar 1 → Gambar 2</b> (berputar 90°? dicerminkan? warna dibalik hitam-putih? ukuran membesar?).",
        "<b>Terapkan perubahan yang sama ke Gambar 3</b> lalu langsung coret opsi yang melanggar aturan pertama tadi."
      ],
      ex: "<b>Contoh kilat:</b> Panah kiri-atas berputar 90° searah jarum jam + isi jadi hitam → Terapkan ke bintang kiri-bawah → pindah ke kiri-atas + isi hitam."
    },
    figserial: {
      title: "Alur Cepat Figural Serial / Pola Lanjutan (3 Langkah)",
      steps: [
        "<b>Lacak 1 objek paling mencolok</b> (misal titik hitam atau panah) dari kotak 1 → 2 → 3 → 4: gesernya berapa langkah dan ke arah mana?",
        "<b>Cek rotasinya secara terpisah</b> (misal selalu mutar 45° atau 90° searah/berlawanan jarum jam tiap langkah).",
        "<b>Tebak posisi objek itu di kotak ke-5</b> lalu langsung eliminasi opsi A-E yang posisinya tidak cocok."
      ],
      ex: "<b>Contoh kilat:</b> Titik hitam geser 1 sudut searah jarum jam (Kiri Atas → Kanan Atas → Kanan Bawah → Kiri Bawah) → kotak ke-5 balik ke <b>Kiri Atas</b>."
    },
    figmatriks: {
      title: "Alur Cepat Figural Matriks 3×3 & Ketidaksamaan (3 Langkah)",
      steps: [
        "<b>Scan per baris (kiri → kanan) dulu:</b> cek apakah tiap baris wajib punya 3 bentuk lengkap (misal 1 bulat, 1 kotak, 1 segitiga) dan 3 warna lengkap.",
        "<b>Kalau bukan kelengkapan bentuk, cek aturan tambah/kurang (XOR):</b> elemen yang sama di kotak 1 & 2 bisa saling menghilangkan di kotak 3.",
        "<b>Untuk Ketidaksamaan (cari 1 yang beda):</b> cek urutan paling sering muncul dulu: <b>rotasi vs cerminan</b>, jumlah sisi/titik, lalu arah panah."
      ],
      ex: "<b>Contoh kilat:</b> Baris 1 ada (●, ▲, ■), Baris 2 ada (▲, ■, ●), Baris 3 baru ada (■, ●, ?) → kotak kosong pasti <b>▲</b>."
    }
  };

  function buildCard(id) {
    var g = GUIDES[id];
    if (!g) return null;
    var wrap = document.createElement("div");
    wrap.className = "tiu-sbs-card";
    wrap.setAttribute("data-sbs-id", id);
    wrap.innerHTML =
      '<div class="tiu-sbs-hd"><span class="tiu-sbs-pill">STEP-BY-STEP</span><b>' + g.title + '</b></div>' +
      '<ol class="tiu-sbs-ol">' +
        g.steps.map(function (s) { return '<li>' + s + '</li>'; }).join("") +
      '</ol>' +
      '<div class="tiu-sbs-ex">' + g.ex + '</div>';
    return wrap;
  }

  function curBabId(ls) {
    if (!ls || ls.hidden) return "";
    var activeSub = ls.querySelector(".sbx-b.is-active[data-sb]");
    if (activeSub) return activeSub.getAttribute("data-sb") || "";
    if (window.__les && window.__les.id) return String(window.__les.id);
    return "";
  }

  var scheduled = false;
  function mountCard() {
    scheduled = false;
    var ls = document.getElementById("lesson");
    if (!ls) return;
    var id = curBabId(ls);
    var mat = ls.querySelector(".lc.materi");
    if (!mat) return;
    var existing = mat.querySelector(".tiu-sbs-card");
    if (!GUIDES[id]) {
      if (existing) existing.remove();
      return;
    }
    if (existing && existing.getAttribute("data-sbs-id") === id) return;
    if (existing) existing.remove();
    var card = buildCard(id);
    if (!card) return;
    var aud = mat.querySelector("#skdAudBar, #skdAudCard, .skd-aud-card");
    if (aud && aud.parentNode === mat) {
      aud.insertAdjacentElement("afterend", card);
    } else {
      mat.insertBefore(card, mat.firstChild);
    }
  }

  function scheduleMount() {
    if (scheduled) return;
    scheduled = true;
    (window.requestAnimationFrame || function (fn) { setTimeout(fn, 16); })(mountCard);
  }

  function init() {
    mountCard();
    var ls = document.getElementById("lesson") || document.body;
    if (typeof MutationObserver !== "undefined" && ls) {
      new MutationObserver(scheduleMount).observe(ls, { childList: true, subtree: true });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
