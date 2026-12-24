/* ==========================================================================
   Saku CPNS — Materi & Bank Soal HOTS TIU Analitis + TWK Bela Negara (v197)
   Menjawab pola soal SKD CPNS 2026:
   - TIU Penalaran Analitis: Bentuk 1 Pengurutan 6 Objek (Blok Nempel) &
     Bentuk 2 Penjadwalan Senin-Jumat (Deduksi "Pasti Benar") + Coret-Coretan SVG
   - TWK Bela Negara: Cinta Tanah Air Solutif, Pasal 28D(3) UUD 1945,
     & Indikator Konkret Kemampuan Awal Bela Negara (Format Majemuk 1-5)
   - +10 Latihan Soal HOTS baru (5 analitis + 5 bela) ke QZ
   ========================================================================== */
(function () {
  "use strict";
  try {
    /* ===================== 1. PERLUAS MATERI ANALITIS & BELA ===================== */
    if (typeof MATERI !== "undefined") {
      if (typeof MATERI.analitis === "string" && MATERI.analitis.indexOf("Bentuk 1: Pengurutan 6 Objek") < 0) {
        MATERI.analitis +=
          '<h4>Bentuk 1: Pengurutan 6 Objek (Trik Blok Nempel &amp; Ujung)</h4>' +
          '<p>Di SKD 2026, soal pengurutan sering memakai <b>6 objek (peringkat 1–6)</b> dengan syarat <b>"tepat satu peringkat di bawah/atas"</b>. Kuncinya: <b>ikat dulu jadi blok nempel</b>, lalu kunci posisi ujung!</p>' +
          '<div class="skd-buku-card">' +
            '<div class="bk-hd"><b>Coret-Coretan Trik 20 Detik: Pengurutan 6 Produk UMKM</b></div>' +
            '<div class="bk-svg"><svg viewBox="0 0 460 158" width="100%" style="max-width:460px;display:block;margin:0 auto" font-family="Coret,cursive" role="img" aria-label="Coret-coretan trik blok nempel pengurutan 6 objek">' +
              '<text x="12" y="20" font-size="13" font-weight="700" fill="#102C52">Syarat: [K→A] nempel · [S→Kp] nempel · D=1 · M&gt;S · Kp≠6</text>' +
              '<line x1="12" y1="26" x2="430" y2="26" stroke="#F59E0B" stroke-width="2.2" stroke-linecap="round"/>' +
              '<rect x="14" y="38" width="66" height="44" rx="8" fill="#EFF6FF" stroke="#102C52" stroke-width="1.8"/><text x="47" y="54" text-anchor="middle" font-size="10.5" fill="#64748B">Pos 1</text><text x="47" y="72" text-anchor="middle" font-size="13.5" font-weight="700" fill="#102C52">Dodol</text>' +
              '<rect x="86" y="38" width="66" height="44" rx="8" fill="#FEF9C3" stroke="#D97706" stroke-width="1.8"/><text x="119" y="54" text-anchor="middle" font-size="10.5" fill="#92400E">Pos 2</text><text x="119" y="72" text-anchor="middle" font-size="13.5" font-weight="700" fill="#92400E">Madu</text>' +
              '<rect x="158" y="38" width="138" height="44" rx="8" fill="#ECFDF5" stroke="#059669" stroke-width="2.2"/><text x="192" y="54" text-anchor="middle" font-size="10.5" fill="#065F46">Pos 3</text><text x="192" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="#065F46">Sambal</text><text x="262" y="54" text-anchor="middle" font-size="10.5" fill="#065F46">Pos 4</text><text x="262" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="#065F46">Kopi</text>' +
              '<rect x="302" y="38" width="144" height="44" rx="8" fill="#FEE2E2" stroke="#DC2626" stroke-width="2.2"/><text x="338" y="54" text-anchor="middle" font-size="10.5" fill="#991B1B">Pos 5</text><text x="338" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="#991B1B">Keripik</text><text x="410" y="54" text-anchor="middle" font-size="10.5" fill="#991B1B">Pos 6</text><text x="410" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="#991B1B">Abon</text>' +
              '<text x="230" y="106" text-anchor="middle" font-size="12.5" font-weight="700" fill="#DC2626">Kunci cepat: Karena Kopi ≠ 6, maka blok [Keripik–Abon] WAJIB di Pos 5–6!</text>' +
              '<text x="230" y="128" text-anchor="middle" font-size="12.5" font-weight="700" fill="#065F46">Sisa Pos 2–3–4 + syarat Madu &gt; Sambal → otomatis Madu(2), Sambal(3), Kopi(4)!</text>' +
              '<text x="230" y="148" text-anchor="middle" font-size="11.5" font-weight="700" fill="#475569">Hasil: Peringkat 3 &amp; 4 = Sambal dan Kopi (selesai &lt; 25 detik!)</text>' +
            '</svg></div>' +
          '</div>' +

          '<h4>Bentuk 2: Penjadwalan Senin–Jumat &amp; Deduksi "Pasti Benar"</h4>' +
          '<p>Pada soal penjadwalan 5 hari kerja, sering ada lebih dari 1 jadwal yang sah. Saat soal bertanya <b>"pernyataan yang PASTI BENAR"</b>, cari slot yang <b>hanya bisa diisi 1 kandidat</b> (eleminasi yang tidak mungkin masuk ke Senin/Jumat dulu!).</p>' +
          '<div class="skd-buku-card">' +
            '<div class="bk-hd"><b>Coret-Coretan Trik Penjadwalan Senin–Jumat (Uji Slot Senin!)</b></div>' +
            '<div class="bk-svg"><svg viewBox="0 0 460 144" width="100%" style="max-width:460px;display:block;margin:0 auto" font-family="Coret,cursive" role="img" aria-label="Coret-coretan penjadwalan 5 hari kerja Senin sampai Jumat">' +
              '<text x="12" y="20" font-size="12.5" font-weight="700" fill="#102C52">Jika Desain = Selasa · EP tdk nempel Desain · B ≠ Sen/Jum · AD &lt; C</text>' +
              '<line x1="12" y1="26" x2="438" y2="26" stroke="#10B981" stroke-width="2.2" stroke-linecap="round"/>' +
              '<rect x="14" y="38" width="82" height="48" rx="8" fill="#DCFCE7" stroke="#059669" stroke-width="2.4"/><text x="55" y="54" text-anchor="middle" font-size="11" fill="#065F46">SENIN</text><text x="55" y="74" text-anchor="middle" font-size="13.5" font-weight="700" fill="#065F46">AD (PASTI!)</text>' +
              '<rect x="102" y="38" width="82" height="48" rx="8" fill="#EFF6FF" stroke="#102C52" stroke-width="1.8"/><text x="143" y="54" text-anchor="middle" font-size="11" fill="#64748B">SELASA</text><text x="143" y="74" text-anchor="middle" font-size="13.5" font-weight="700" fill="#102C52">Desain</text>' +
              '<rect x="190" y="38" width="82" height="48" rx="8" fill="#F8FAFC" stroke="#94A3B8" stroke-dasharray="4 3"/><text x="231" y="54" text-anchor="middle" font-size="11" fill="#64748B">RABU</text><text x="231" y="74" text-anchor="middle" font-size="12.5" fill="#475569">B / C</text>' +
              '<rect x="278" y="38" width="82" height="48" rx="8" fill="#F8FAFC" stroke="#94A3B8" stroke-dasharray="4 3"/><text x="319" y="54" text-anchor="middle" font-size="11" fill="#64748B">KAMIS</text><text x="319" y="74" text-anchor="middle" font-size="12.5" fill="#475569">EP / B</text>' +
              '<rect x="366" y="38" width="80" height="48" rx="8" fill="#F8FAFC" stroke="#94A3B8" stroke-dasharray="4 3"/><text x="406" y="54" text-anchor="middle" font-size="11" fill="#64748B">JUMAT</text><text x="406" y="74" text-anchor="middle" font-size="12.5" fill="#475569">C / EP</text>' +
              '<text x="230" y="110" text-anchor="middle" font-size="12.5" font-weight="700" fill="#DC2626">Kenapa Senin PASTI AD? B dilarang Senin · EP tdk boleh nempel Selasa · C harus setelah AD!</text>' +
              '<text x="230" y="130" text-anchor="middle" font-size="12" font-weight="700" fill="#065F46">Trik: Jangan buang waktu nyusun semua hari — langsung eliminasi 1 slot terkunci!</text>' +
            '</svg></div>' +
          '</div>';
      }

      if (typeof MATERI.bela === "string" && MATERI.bela.indexOf("Pasal 28D ayat (3)") < 0) {
        MATERI.bela +=
          '<h4>3 Pola Soal HOTS Bela Negara SKD 2026 (Anti-Jebakan!)</h4>' +
          '<ul>' +
            '<li><b>1. Cinta Tanah Air = Solusi Nyata &amp; Berkelanjutan:</b> Saat muncul kasus lingkungan/lahan/sosial, pilih tindakan yang <b>menyelesaikan akar masalah &amp; memberdayakan warga</b> (mis. mendampingi olah lahan tanpa bakar). Hindari jebakan: nekat bertindak sendiri tanpa keselamatan, sekadar unggah tagar di medsos, hanya melaporkan sanksi tanpa solusi, atau bersikap pasif.</li>' +
            '<li><b>2. Kaitan Bela Negara &amp; Pasal 28D ayat (3) UUD 1945:</b> Pasal 28D(3) menjamin <i>"Setiap warga negara berhak memperoleh kesempatan yang sama dalam pemerintahan"</i> (termasuk hak pilih/daftar pemilih). Jika sebagai ASN lu menemukan warga belum terdata padahal bukan wewenang langsung lu, sikap tepat adalah <b>melaporkan temuan ke petugas berwenang beserta data valid warga terdampak</b> — JANGAN mengubah data sendiri (melanggar wewenang!) dan JANGAN abai/cuek!</li>' +
            '<li><b>3. Indikator Konkret "Kemampuan Awal Bela Negara" (Sering Format Pilihan 1–5):</b> Mencakup kesiapan <b>fisik, psikis, dan keterampilan dasar</b>: (a) pelatihan kesiapsiagaan bencana, (b) menjaga kebugaran jasmani teratur, (c) keterampilan dasar P3K. <i>Jebakan:</i> menghafal semua bunyi pasal atau menuntut kenaikan anggaran BUKAN indikator kemampuan awal bela negara.</li>' +
          '</ul>';
      }
    }

    /* ===================== 2. TAMBAH 10 SOAL LATIHAN HOTS KE QZ ===================== */
    if (typeof QZ !== "undefined") {
      var mkQ = function (q, o, a, e) { return { q: q, o: o, a: a, e: e, _v197: 1 }; };

      var ADD_QS = {
        analitis: [
          mkQ(
            "Enam produk UMKM (abon, dodol, keripik, kopi, madu, sambal) diurutkan dari pesanan terbanyak (1) sampai tersedikit (6): (1) Abon tepat satu peringkat di bawah keripik; (2) Madu di antara dodol dan keripik; (3) Kopi tepat satu peringkat di bawah sambal; (4) Sambal lebih sedikit daripada madu; (5) Dodol peringkat pertama; (6) Kopi bukan peringkat keenam. Produk peringkat ketiga dan keempat berturut-turut adalah...",
            ["Madu dan sambal", "Sambal dan kopi", "Kopi dan keripik", "Keripik dan abon", "Madu dan kopi"],
            1,
            "Kunci B. Pos 1 = Dodol. Karena Kopi ≠ 6, blok nempel [Keripik–Abon] wajib di Pos 5–6. Sisa Pos 2–3–4 diisi Madu > [Sambal–Kopi] → Urutan lengkap: 1.Dodol, 2.Madu, 3.Sambal, 4.Kopi, 5.Keripik, 6.Abon."
          ),
          mkQ(
            "Lima pelatihan (Analisis Data, Bahasa, Coding, Desain, Etika Publik) dijadwalkan Senin–Jumat (1 per hari): (1) Coding setelah Analisis Data; (2) Desain dan Etika Publik tidak berurutan; (3) Bahasa bukan Senin maupun Jumat; (4) Analisis Data bukan Rabu. Jika Desain dijadwalkan hari Selasa, pernyataan yang PASTI BENAR adalah...",
            [
              "Analisis Data dijadwalkan hari Senin",
              "Bahasa dijadwalkan hari Rabu",
              "Coding dijadwalkan hari Jumat",
              "Etika Publik dijadwalkan hari Kamis",
              "Analisis Data dijadwalkan hari Selasa"
            ],
            0,
            "Kunci A. Karena Desain = Selasa, Etika Publik tidak bisa Senin (nempel Selasa), Bahasa dilarang Senin, dan Coding harus setelah Analisis Data (tidak bisa Senin). Maka Senin PASTI Analisis Data."
          ),
          mkQ(
            "Enam cabang layanan (P, Q, R, S, T, U) dinilai dari peringkat 1 (terbaik) sampai 6: (1) P di peringkat 2; (2) Q tepat satu tingkat di atas R; (3) S lebih tinggi dari T; (4) U di peringkat 6. Cabang yang PASTI menempati peringkat pertama adalah...",
            ["P", "Q", "R", "S", "T"],
            3,
            "Kunci D. Pos 2 = P dan Pos 6 = U. Blok nempel [Q–R] hanya bisa masuk Pos 3–4 atau 4–5. Karena S > T, maka di semua kemungkinan sah, S wajib mengisi Pos 1."
          ),
          mkQ(
            "Lima petugas loket (Fajar, Gita, Hadi, Intan, Joko) piket Senin–Jumat (1 hari per orang): (1) Fajar tepat satu hari sebelum Gita; (2) Joko di hari Selasa; (3) Hadi di hari Rabu; (4) Intan tidak berurutan dengan Hadi. Petugas yang piket pada hari Senin dan Kamis berturut-turut adalah...",
            ["Intan dan Fajar", "Intan dan Gita", "Fajar dan Gita", "Fajar dan Intan", "Gita dan Fajar"],
            0,
            "Kunci A. Selasa = Joko, Rabu = Hadi. Intan tidak boleh nempel Rabu (jadi Senin atau Jumat). Agar blok [Fajar–Gita] dapat 2 hari berurutan (Kamis–Jumat), Intan wajib di Senin. Urutan: Sen=Intan, Sel=Joko, Rab=Hadi, Kam=Fajar, Jum=Gita."
          ),
          mkQ(
            "Lima peserta SKD (A, B, C, D, E) memiliki skor berbeda: Skor A lebih tinggi dari B namun lebih rendah dari C; Skor D lebih tinggi dari C; Skor E tepat di antara B dan A. Peserta dengan skor tertinggi ketiga adalah...",
            ["A", "B", "C", "D", "E"],
            0,
            "Kunci A. Urutan dari tertinggi ke terendah: D > C > A > E > B. Jadi peringkat ketiga adalah A."
          )
        ],

        bela: [
          mkQ(
            "Kemarau panjang memunculkan titik panas di lahan gambut desa. Sebagian warga masih membuka lahan dengan membakar karena dianggap murah, padahal metode olah lahan tanpa bakar sudah tersedia namun belum dikenal luas. Tindakan relawan pemuda desa yang paling mencerminkan kecintaan kepada tanah air adalah...",
            [
              "Memadamkan sendiri seluruh titik api sebelum petugas tiba",
              "Mendampingi warga mengolah lahan tanpa bakar pada musim tanam",
              "Mengunggah foto kabut asap desa disertai tagar lingkungan",
              "Melaporkan tetangga pembakar lahan agar segera dikenai sanksi",
              "Menunggu musim hujan karena kebakaran gambut sulit dikendalikan"
            ],
            1,
            "Kunci B. Cinta tanah air wujud tertingginya adalah aksi nyata yang memberdayakan & berkelanjutan (mengatasi akar masalah). Opsi A nekat membahayakan keselamatan, C sebatas simbolis medsos, D tanpa edukasi, E pasif."
          ),
          mkQ(
            "Menjelang pemungutan suara, seorang pegawai kelurahan menemukan puluhan warga belum masuk daftar pemilih karena data kependudukannya belum dipadankan digital. Ia tidak berwenang mengubah data itu, sementara masa tanggapan tinggal 3 hari. Berdasarkan Pasal 28D ayat (3) UUD 1945, sikap paling tepat adalah...",
            [
              "Memperbaiki sendiri data warga agar tidak melewati batas waktu",
              "Mengikuti saran rekan untuk mengabaikan karena di luar tugasnya",
              "Mengumumkan temuan tersebut di media sosial agar viral",
              "Melaporkan temuan ke petugas berwenang beserta daftar warga terdampak",
              "Menunggu pemutakhiran periode berikutnya agar lebih tertib"
            ],
            3,
            "Kunci D. Pasal 28D(3) menjamin hak warga memperoleh kesempatan yang sama dalam pemerintahan (termasuk hak pilih). Melapor ke petugas berwenang disertai data valid melindungi hak warga tanpa melanggar wewenang (opsi A salah karena melampaui wewenang)."
          ),
          mkQ(
            "Perhatikan kegiatan warga negara berikut: (1) Mengikuti pelatihan kesiapsiagaan bencana kelurahan; (2) Menjaga kebugaran jasmani secara teratur; (3) Menghafal seluruh bunyi pasal konstitusi; (4) Menguasai keterampilan dasar pertolongan pertama; (5) Menuntut penambahan anggaran pertahanan. Wujud kemampuan awal bela negara ditunjukkan oleh nomor...",
            ["(1), (2), dan (3)", "(1), (3), dan (5)", "(1), (2), dan (4)", "(2), (3), dan (4)", "(3), (4), dan (5)"],
            2,
            "Kunci C. Kemampuan awal bela negara mencakup kesiapan fisik, psikis, dan keterampilan dasar menghadapi ancaman/bencana: kesiapsiagaan bencana (1), kebugaran jasmani (2), dan P3K (4). Sekadar menghafal pasal (3) atau menuntut anggaran (5) bukan indikatornya."
          ),
          mkQ(
            "Di grup warga beredar video suntingan provokatif yang menyudutkan kelompok daerah tertentu menjelang hari besar nasional. Tindakan yang paling tepat sebagai wujud kesadaran berbangsa dan bernegara adalah...",
            [
              "Memverifikasi fakta lewat kanal resmi dan meluruskan secara santun",
              "Langsung keluar dari grup agar tidak ikut terseret konflik",
              "Membalas dengan komentar keras agar pengirimnya jera",
              "Meneruskan video ke grup lain sambil menanyakan kebenarannya",
              "Membiarkan saja karena warga akan lupa dengan sendirinya"
            ],
            0,
            "Kunci A. Kesadaran berbangsa menuntut tanggung jawab menjaga persatuan dengan klarifikasi berbasis fakta secara santun. Opsi D justru memperluas sebaran hoaks, B & E pasif, C memicu eskalasi."
          ),
          mkQ(
            "Seorang tenaga kesehatan ASN menerima surat tugas 2 tahun di puskesmas pulau terluar dengan fasilitas terbatas, padahal ia baru menikah. Sikap yang paling mencerminkan nilai rela berkorban untuk bangsa dan negara adalah...",
            [
              "Mengajukan surat keberatan sambil meminta pindah ke kota",
              "Menerima penugasan profesional sambil menyiapkan adaptasi keluarga",
              "Menerima tugas dengan syarat tunjangan dinaikkan dua kali lipat",
              "Menunda keberangkatan hingga seluruh fasilitas pulau dilengkapi",
              "Mengundurkan diri agar dapat bekerja di klinik dekat rumah"
            ],
            1,
            "Kunci B. Rela berkorban berarti mendahulukan kepentingan bangsa dan pelayanan masyarakat di daerah 3T secara profesional tanpa syarat pribadi yang melanggar aturan."
          )
        ]
      };

      Object.keys(ADD_QS).forEach(function (id) {
        if (!Array.isArray(QZ[id])) QZ[id] = [];
        ADD_QS[id].forEach(function (it) {
          if (!QZ[id].some(function (ex) { return ex && ex.q === it.q; })) QZ[id].push(it);
        });
      });
    }
  } catch (e) {
    try { console.error("materi-hots-analitis-bela-v197", e); } catch (_) {}
  }
})();
