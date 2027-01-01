/* ==========================================================================
   Saku CPNS — Uret-Uretan SVG Hafalan Biar Lengket (v161)
   Menambahkan kartu coretan/uret-uretan SVG hafalan khusus (jembatan keledai,
   pasal kunci, tangga hierarki, pecahan istimewa, BerAKHLAK, dll.) di setiap
   bab TWK, TIU, & TKP sesuai Kepmen PANRB 674/2026.
   ========================================================================== */
(function () {
  "use strict";

  var URET = {
    nas: {
      title: "Uret-uretan Hafalan: Timeline 1908–1945 & Astagatra",
      sub: "Hafal 3 tahun keramat + 3 Alamiah vs 5 Sosial = auto tembus soal Nasionalisme!",
      svg:
        '<svg viewBox="0 0 640 210" width="100%" role="img" aria-label="Uret-uretan hafalan Nasionalisme">' +
        '<rect x="6" y="6" width="628" height="198" rx="16" fill="#FFFDF5" stroke="#D97706" stroke-width="2" stroke-dasharray="6 4"/>' +
        '<text x="24" y="34" font-family="Coret,cursive" font-size="18" font-weight="700" fill="#102C52">1) 3 TAHUN KERAMAT NASIONALISME:</text>' +
        '<line x1="36" y1="68" x2="600" y2="68" stroke="#102C52" stroke-width="3" stroke-linecap="round"/>' +
        '<circle cx="95" cy="68" r="10" fill="#FDE68A" stroke="#102C52" stroke-width="2.4"/>' +
        '<text x="95" y="52" text-anchor="middle" font-size="13" font-weight="900" fill="#B45309">1908</text>' +
        '<text x="95" y="92" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1E293B">Budi Utomo</text>' +
        '<text x="95" y="106" text-anchor="middle" font-size="10" fill="#64748B">(20 Mei · Kebangkitan)</text>' +
        '<circle cx="315" cy="68" r="10" fill="#A7F3D0" stroke="#102C52" stroke-width="2.4"/>' +
        '<text x="315" y="52" text-anchor="middle" font-size="13" font-weight="900" fill="#0F766E">1928</text>' +
        '<text x="315" y="92" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1E293B">Sumpah Pemuda</text>' +
        '<text x="315" y="106" text-anchor="middle" font-size="10" fill="#64748B">(28 Okt · 1 Nusa Bangsa Bahasa)</text>' +
        '<circle cx="535" cy="68" r="10" fill="#FECACA" stroke="#102C52" stroke-width="2.4"/>' +
        '<text x="535" y="52" text-anchor="middle" font-size="13" font-weight="900" fill="#DC2626">1945</text>' +
        '<text x="535" y="92" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1E293B">Proklamasi &amp; UUD</text>' +
        '<text x="535" y="106" text-anchor="middle" font-size="10" fill="#64748B">(17 &amp; 18 Agustus)</text>' +
        '<rect x="24" y="122" width="286" height="66" rx="12" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.8"/>' +
        '<text x="38" y="144" font-size="12" font-weight="900" fill="#0369A1">TRIGATRA (3 Alamiah, "Geo-Demo-SKA")</text>' +
        '<text x="38" y="164" font-size="11.5" font-weight="700" fill="#1E293B">• Geografi · Demografi · Sumber Kekayaan Alam</text>' +
        '<text x="38" y="180" font-size="10.5" fill="#475569">Ingat: bawaan alam, bukan buatan politik!</text>' +
        '<rect x="326" y="122" width="290" height="66" rx="12" fill="#FEF3C7" stroke="#D97706" stroke-width="1.8"/>' +
        '<text x="340" y="144" font-size="12" font-weight="900" fill="#92400E">PANCAGATRA (5 Sosial, "I-Po-Ek-Sos-Han")</text>' +
        '<text x="340" y="164" font-size="11.5" font-weight="700" fill="#1E293B">• Ideologi · Politik · Ekonomi · Sosbud · Hankam</text>' +
        '<text x="340" y="180" font-size="10.5" fill="#475569">Nasionalisme = Cinta RI, BUKAN Chauvinisme!</text>' +
        '</svg>'
    },
    int: {
      title: "Uret-uretan Hafalan: 9 Nilai KPK & Pembeda Suap vs Gratifikasi",
      sub: "Jembatan keledai JU-PE-MAN-DI-TA-KE-SEDER-BE-AD + aturan emas 30 hari kerja!",
      svg:
        '<svg viewBox="0 0 640 215" width="100%" role="img" aria-label="Uret-uretan hafalan Integritas">' +
        '<rect x="6" y="6" width="628" height="203" rx="16" fill="#FFFDF5" stroke="#0F766E" stroke-width="2" stroke-dasharray="6 4"/>' +
        '<text x="24" y="34" font-family="Coret,cursive" font-size="18" font-weight="700" fill="#102C52">9 NILAI INTEGRITAS KPK: "JU-PE-MAN-DI-TA-KE-SEDER-BE-AD"</text>' +
        '<rect x="24" y="46" width="592" height="44" rx="10" fill="#ECFDF5" stroke="#10B981" stroke-width="1.6"/>' +
        '<text x="320" y="65" text-anchor="middle" font-size="12" font-weight="800" fill="#065F46">Jujur · Peduli · Mandiri · Disiplin · Tanggung Jawab</text>' +
        '<text x="320" y="82" text-anchor="middle" font-size="12" font-weight="800" fill="#0F766E">Kerja Keras · Sederhana · Berani · Adil</text>' +
        '<rect x="24" y="106" width="186" height="86" rx="12" fill="#FEE2E2" stroke="#DC2626" stroke-width="1.8"/>' +
        '<text x="117" y="128" text-anchor="middle" font-size="13" font-weight="900" fill="#991B1B">SUAP</text>' +
        '<text x="117" y="148" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1E293B">Ada DEAL awal</text>' +
        '<text x="117" y="165" text-anchor="middle" font-size="10.5" fill="#475569">Transaksi 2 arah</text>' +
        '<text x="117" y="181" text-anchor="middle" font-size="10.5" font-weight="700" fill="#DC2626">Pemberi &amp; penerima kena!</text>' +
        '<rect x="226" y="106" width="188" height="86" rx="12" fill="#FEF3C7" stroke="#D97706" stroke-width="1.8"/>' +
        '<text x="320" y="128" text-anchor="middle" font-size="13" font-weight="900" fill="#92400E">GRATIFIKASI</text>' +
        '<text x="320" y="148" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1E293B">Terkait JABATAN</text>' +
        '<text x="320" y="165" text-anchor="middle" font-size="10.5" fill="#475569">Tanpa deal di awal</text>' +
        '<text x="320" y="181" text-anchor="middle" font-size="10.5" font-weight="800" fill="#B45309">Lapor KPK ≤ 30 Hari Kerja!</text>' +
        '<rect x="430" y="106" width="186" height="86" rx="12" fill="#EDE9FE" stroke="#7C3AED" stroke-width="1.8"/>' +
        '<text x="523" y="128" text-anchor="middle" font-size="13" font-weight="900" fill="#5B21B6">PEMERASAN</text>' +
        '<text x="523" y="148" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1E293B">Pejabat MEMAKSA</text>' +
        '<text x="523" y="165" text-anchor="middle" font-size="10.5" fill="#475569">Pakai kuasa/ancaman</text>' +
        '<text x="523" y="181" text-anchor="middle" font-size="10.5" font-weight="700" fill="#6D28D9">Inisiatif dari pejabat!</text>' +
        '</svg>'
    },
    bela: {
      title: "Uret-uretan Hafalan: 5 Pilar Bela Negara & 4 Jalur UU 3/2002",
      sub: "Ingat singkatan CI-SA-SE-RE-KE + Pasal 27(3) & 30(1) UUD 1945!",
      svg:
        '<svg viewBox="0 0 640 205" width="100%" role="img" aria-label="Uret-uretan hafalan Bela Negara">' +
        '<rect x="6" y="6" width="628" height="193" rx="16" fill="#FFFDF5" stroke="#DC2626" stroke-width="2" stroke-dasharray="6 4"/>' +
        '<text x="24" y="34" font-family="Coret,cursive" font-size="18" font-weight="700" fill="#102C52">5 NILAI BELA NEGARA: "CI - SA - SE - RE - KE"</text>' +
        '<g font-size="11.5" font-weight="800">' +
        '<rect x="24" y="48" width="112" height="52" rx="10" fill="#FEE2E2" stroke="#DC2626" stroke-width="1.6"/><text x="80" y="69" text-anchor="middle" fill="#991B1B">CI</text><text x="80" y="88" text-anchor="middle" font-size="10.5" fill="#1E293B">Cinta Tanah Air</text>' +
        '<rect x="144" y="48" width="112" height="52" rx="10" fill="#FEF3C7" stroke="#D97706" stroke-width="1.6"/><text x="200" y="69" text-anchor="middle" fill="#92400E">SA</text><text x="200" y="88" text-anchor="middle" font-size="10.5" fill="#1E293B">Sadar Berbangsa</text>' +
        '<rect x="264" y="48" width="112" height="52" rx="10" fill="#DCFCE7" stroke="#16A34A" stroke-width="1.6"/><text x="320" y="69" text-anchor="middle" fill="#166534">SE</text><text x="320" y="88" text-anchor="middle" font-size="10.5" fill="#1E293B">Setia Pancasila</text>' +
        '<rect x="384" y="48" width="112" height="52" rx="10" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.6"/><text x="440" y="69" text-anchor="middle" fill="#0369A1">RE</text><text x="440" y="88" text-anchor="middle" font-size="10.5" fill="#1E293B">Rela Berkorban</text>' +
        '<rect x="504" y="48" width="112" height="52" rx="10" fill="#EDE9FE" stroke="#7C3AED" stroke-width="1.6"/><text x="560" y="69" text-anchor="middle" fill="#5B21B6">KE</text><text x="560" y="88" text-anchor="middle" font-size="10.5" fill="#1E293B">Kemampuan Awal</text>' +
        '</g>' +
        '<rect x="24" y="116" width="592" height="68" rx="12" fill="#F8FAFC" stroke="#102C52" stroke-width="1.8"/>' +
        '<text x="38" y="138" font-size="12" font-weight="900" fill="#102C52">4 JALUR RESMI (Pasal 9 ayat 2 UU 3/2002) &amp; DASAR KONSTITUSI:</text>' +
        '<text x="38" y="158" font-size="11.5" font-weight="700" fill="#0F766E">1. Pendidikan Kewarganegaraan · 2. Latsarmil · 3. Prajurit TNI · 4. Pengabdian Sesuai Profesi</text>' +
        '<text x="38" y="175" font-size="11" fill="#475569">Konstitusi: Pasal 27(3) (Pembelaan Negara) &amp; Pasal 30(1) (Hankamneg) · Nonfisik: lawan hoaks &amp; kerja jujur!</text>' +
        '</svg>'
    },
    pancasila: {
      title: "Uret-uretan Hafalan: Angka Keramat Garuda & Pembeda Sila 2 vs Sila 5",
      sub: "Anti ketukar Sila 2 & Sila 5 + hafal instan jumlah bulu Garuda Pancasila!",
      svg:
        '<svg viewBox="0 0 640 365" width="100%" role="img" aria-label="Ilustrasi Garuda Pancasila 17-8-19-45 dan pembeda Sila 2 vs Sila 5">' +
        '<rect x="6" y="6" width="628" height="353" rx="16" fill="#FFFDF5" stroke="#D97706" stroke-width="2" stroke-dasharray="6 4"/>' +
        '<text x="320" y="34" text-anchor="middle" font-family="Coret,cursive" font-size="18.5" font-weight="700" fill="#102C52">BULU GARUDA PANCASILA = 17 - 8 - 1945 (Pasal 36A UUD 1945)</text>' +
        /* Gambar ASLI Garuda Pancasila di tengah + 4 garis tunjuk anatomi bulu */
        '<image href="assets/images/svg-ac795b92.svg" x="238" y="44" width="164" height="170" preserveAspectRatio="xMidYMid meet"/>' +
        /* Callout Kiri Atas: 17 Sayap */
        '<line x1="176" y1="90" x2="256" y2="108" stroke="#D97706" stroke-width="2" stroke-dasharray="4 3"/>' +
        '<circle cx="256" cy="108" r="3.5" fill="#D97706"/>' +
        '<rect x="24" y="64" width="152" height="52" rx="10" fill="#FEF3C7" stroke="#D97706" stroke-width="1.6"/>' +
        '<text x="100" y="86" text-anchor="middle" font-size="17" font-weight="900" fill="#B45309">17 Helai</text>' +
        '<text x="100" y="104" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1E293B">Sayap (tiap sisi)</text>' +
        /* Callout Kiri Bawah: 19 Pangkal Ekor */
        '<line x1="176" y1="168" x2="306" y2="164" stroke="#16A34A" stroke-width="2" stroke-dasharray="4 3"/>' +
        '<circle cx="306" cy="164" r="3.5" fill="#16A34A"/>' +
        '<rect x="24" y="142" width="152" height="52" rx="10" fill="#DCFCE7" stroke="#16A34A" stroke-width="1.6"/>' +
        '<text x="100" y="164" text-anchor="middle" font-size="17" font-weight="900" fill="#166534">19 Helai</text>' +
        '<text x="100" y="182" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1E293B">Pangkal Ekor</text>' +
        /* Callout Kanan Atas: 45 Leher */
        '<line x1="464" y1="90" x2="334" y2="86" stroke="#DC2626" stroke-width="2" stroke-dasharray="4 3"/>' +
        '<circle cx="334" cy="86" r="3.5" fill="#DC2626"/>' +
        '<rect x="464" y="64" width="152" height="52" rx="10" fill="#FEE2E2" stroke="#DC2626" stroke-width="1.6"/>' +
        '<text x="540" y="86" text-anchor="middle" font-size="17" font-weight="900" fill="#991B1B">45 Helai</text>' +
        '<text x="540" y="104" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1E293B">Bulu Leher</text>' +
        /* Callout Kanan Bawah: 8 Ekor */
        '<line x1="464" y1="168" x2="334" y2="190" stroke="#0284C7" stroke-width="2" stroke-dasharray="4 3"/>' +
        '<circle cx="334" cy="190" r="3.5" fill="#0284C7"/>' +
        '<rect x="464" y="142" width="152" height="52" rx="10" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.6"/>' +
        '<text x="540" y="164" text-anchor="middle" font-size="17" font-weight="900" fill="#0369A1">8 Helai</text>' +
        '<text x="540" y="182" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1E293B">Bulu Ekor</text>' +
        /* Kotak SILA 2 + Ilustrasi adegan menolong korban bencana + simbol Rantai */
        '<rect x="24" y="226" width="288" height="126" rx="12" fill="#FFF1F2" stroke="#E11D48" stroke-width="1.8"/>' +
        '<text x="38" y="249" font-size="12.5" font-weight="900" fill="#9F1239">SILA 2 (Rantai · Kemanusiaan)</text>' +
        '<text x="38" y="270" font-size="11.2" font-weight="700" fill="#1E293B">Empati, HAM, Anti-Bullying,</text>' +
        '<text x="38" y="287" font-size="11.2" fill="#475569">Tolong korban bencana,</text>' +
        '<text x="38" y="304" font-size="11.2" fill="#475569">perlakuan sama derajat.</text>' +
        '<text x="38" y="333" font-size="10.5" font-weight="800" fill="#BE123C">Kata kunci: rasa kemanusiaan</text>' +
        '<g stroke-linecap="round" stroke-linejoin="round">' +
        /* Latar adegan & simbol rantai emas kecil */
        '<rect x="210" y="248" width="92" height="92" rx="12" fill="#FFFFFF" stroke="#FECDD3" stroke-width="1.4"/>' +
        '<ellipse cx="256" cy="330" rx="34" ry="5" fill="#FFE4E6"/>' +
        /* Simbol Rantai di pojok kanan atas adegan */
        '<rect x="275" y="254" width="10" height="6" rx="3" fill="none" stroke="#D97706" stroke-width="1.8"/>' +
        '<rect x="282" y="254" width="10" height="6" rx="3" fill="none" stroke="#D97706" stroke-width="1.8"/>' +
        /* Hati merah empati */
        '<path d="M256 265 C256 261 250.5 261 250.5 265 C250.5 268.5 256 272 256 272 C256 272 261.5 268.5 261.5 265 C261.5 261 256 261 256 265 Z" fill="#E11D48"/>' +
        /* Tokoh 1 (Relawan/Penolong baju biru navy) */
        '<path d="M229 306 L225 327 M239 306 L243 327" stroke="#1E293B" stroke-width="3" fill="none"/>' +
        '<path d="M226 286 Q234 282 242 286 L244 307 H224 Z" fill="#102C52"/>' +
        '<path d="M241 291 L256 297" stroke="#FDBA74" stroke-width="3.2" fill="none"/>' +
        '<path d="M226 291 L219 301" stroke="#FDBA74" stroke-width="3" fill="none"/>' +
        '<circle cx="234" cy="276" r="8.5" fill="#FFEDD5" stroke="#102C52" stroke-width="1.6"/>' +
        '<path d="M226 274 Q234 265 242 273" fill="#1E293B"/>' +
        '<circle cx="232" cy="276" r="1" fill="#102C52"/><circle cx="237" cy="276" r="1" fill="#102C52"/>' +
        '<path d="M232 279.5 Q234.5 281.5 237 279.5" stroke="#102C52" stroke-width="1.2" fill="none"/>' +
        /* Tokoh 2 (Warga ditolong baju merah-oranye, pegang tangan) */
        '<path d="M271 309 L267 327 M280 309 L285 327" stroke="#1E293B" stroke-width="3" fill="none"/>' +
        '<path d="M268 290 Q276 286 284 290 L285 310 H267 Z" fill="#E11D48"/>' +
        '<path d="M269 295 L256 297" stroke="#FDBA74" stroke-width="3.2" fill="none"/>' +
        '<path d="M283 295 L291 304" stroke="#FDBA74" stroke-width="3" fill="none"/>' +
        '<circle cx="276" cy="280" r="8.5" fill="#FFEDD5" stroke="#102C52" stroke-width="1.6"/>' +
        '<path d="M268 278 Q276 269 284 277" fill="#334155"/>' +
        '<circle cx="273.5" cy="280" r="1" fill="#102C52"/><circle cx="278.5" cy="280" r="1" fill="#102C52"/>' +
        '<path d="M273.5 283.5 Q276 285.5 278.5 283.5" stroke="#102C52" stroke-width="1.2" fill="none"/>' +
        /* Kotak bantuan kecil */
        '<rect x="249" y="315" width="14" height="12" rx="2" fill="#FDE68A" stroke="#D97706" stroke-width="1.3"/>' +
        '<path d="M256 317 V325 M252 321 H260" stroke="#DC2626" stroke-width="1.6"/>' +
        '</g>' +
        /* Kotak SILA 5 + Ilustrasi tokoh pegang timbangan keadilan + Padi Kapas */
        '<rect x="328" y="226" width="288" height="126" rx="12" fill="#ECFDF5" stroke="#059669" stroke-width="1.8"/>' +
        '<text x="342" y="249" font-size="12.5" font-weight="900" fill="#065F46">SILA 5 (Padi Kapas · Keadilan)</text>' +
        '<text x="342" y="270" font-size="11.2" font-weight="700" fill="#1E293B">Kesejahteraan, Gaji layak,</text>' +
        '<text x="342" y="287" font-size="11.2" fill="#475569">BPJS, subsidi tepat sasaran,</text>' +
        '<text x="342" y="304" font-size="11.2" fill="#475569">seimbang hak &amp; kewajiban.</text>' +
        '<text x="342" y="333" font-size="10.5" font-weight="800" fill="#047857">Kata kunci: adil &amp; sejahtera</text>' +
        '<g stroke-linecap="round" stroke-linejoin="round">' +
        '<rect x="514" y="248" width="92" height="92" rx="12" fill="#FFFFFF" stroke="#A7F3D0" stroke-width="1.4"/>' +
        '<ellipse cx="560" cy="330" rx="34" ry="5" fill="#D1FAE5"/>' +
        /* Hiasan tangkai padi kecil kiri atas */
        '<path d="M521 266 Q523 257 528 254" stroke="#D97706" stroke-width="1.6" fill="none"/>' +
        '<circle cx="525" cy="257" r="2" fill="#F59E0B"/><circle cx="522" cy="261" r="2" fill="#F59E0B"/>' +
        /* Tokoh ASN adil berbaju hijau-emerald */
        '<path d="M555 308 L552 327 M565 308 L568 327" stroke="#1E293B" stroke-width="3" fill="none"/>' +
        '<path d="M551 286 Q560 282 569 286 L571 309 H549 Z" fill="#059669"/>' +
        '<path d="M550 291 L536 286 M570 291 L584 286" stroke="#FDBA74" stroke-width="3.2" fill="none"/>' +
        '<circle cx="560" cy="276" r="8.5" fill="#FFEDD5" stroke="#102C52" stroke-width="1.6"/>' +
        '<path d="M552 274 Q560 265 568 273" fill="#1E293B"/>' +
        '<circle cx="557.5" cy="276" r="1" fill="#102C52"/><circle cx="562.5" cy="276" r="1" fill="#102C52"/>' +
        '<path d="M557.5 279.5 Q560 281.5 562.5 279.5" stroke="#102C52" stroke-width="1.2" fill="none"/>' +
        /* Batang & piringan timbangan emas seimbang */
        '<path d="M530 286 H590" stroke="#B45309" stroke-width="2.2"/>' +
        '<path d="M532 286 L525 300 H539 Z" fill="#FEF3C7" stroke="#D97706" stroke-width="1.5"/>' +
        '<path d="M588 286 L581 300 H595 Z" fill="#FEF3C7" stroke="#D97706" stroke-width="1.5"/>' +
        '<text x="532" y="312" text-anchor="middle" font-size="8.5" font-weight="900" fill="#065F46">Hak</text>' +
        '<text x="588" y="312" text-anchor="middle" font-size="8.5" font-weight="900" fill="#065F46">Wajib</text>' +
        '</g>' +
        '</svg>'
    },
    uud: {
      title: "Uret-uretan Hafalan: Pasal Kunci UUD 1945 & Duel MK vs MA",
      sub: "6 pasal yang paling sering keluar di SKD + anti ketukar wewenang MK & MA!",
      svg:
        '<svg viewBox="0 0 640 215" width="100%" role="img" aria-label="Uret-uretan hafalan UUD 1945">' +
        '<rect x="6" y="6" width="628" height="203" rx="16" fill="#FFFDF5" stroke="#102C52" stroke-width="2" stroke-dasharray="6 4"/>' +
        '<text x="24" y="34" font-family="Coret,cursive" font-size="18" font-weight="700" fill="#102C52">PASAL WAJIB HAFAL UUD NRI 1945:</text>' +
        '<rect x="24" y="46" width="190" height="60" rx="10" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.6"/>' +
        '<text x="36" y="66" font-size="12" font-weight="900" fill="#0369A1">Pasal 20 ayat (5)</text>' +
        '<text x="36" y="83" font-size="11" font-weight="700" fill="#1E293B">RUU tak disahkan 30 hari</text>' +
        '<text x="36" y="98" font-size="10.5" fill="#0F766E">→ Otomatis SAH jadi UU!</text>' +
        '<rect x="225" y="46" width="190" height="60" rx="10" fill="#FEF3C7" stroke="#D97706" stroke-width="1.6"/>' +
        '<text x="237" y="66" font-size="12" font-weight="900" fill="#92400E">Pasal 22 (Perppu)</text>' +
        '<text x="237" y="83" font-size="11" font-weight="700" fill="#1E293B">Kegentingan memaksa</text>' +
        '<text x="237" y="98" font-size="10.5" fill="#B45309">→ Ditolak DPR = WAJIB CABUT!</text>' +
        '<rect x="426" y="46" width="190" height="60" rx="10" fill="#DCFCE7" stroke="#16A34A" stroke-width="1.6"/>' +
        '<text x="438" y="66" font-size="12" font-weight="900" fill="#166534">Pasal 1(3) &amp; 14</text>' +
        '<text x="438" y="83" font-size="11" font-weight="700" fill="#1E293B">1(3) Negara Hukum</text>' +
        '<text x="438" y="98" font-size="10.5" fill="#166534">14: Grasi/Rehab(MA) · Amn/Abo(DPR)</text>' +
        '<rect x="24" y="120" width="288" height="72" rx="12" fill="#EDE9FE" stroke="#7C3AED" stroke-width="1.8"/>' +
        '<text x="38" y="142" font-size="13" font-weight="900" fill="#5B21B6">MK (Pasal 24C), "ATAS"</text>' +
        '<text x="38" y="161" font-size="11.5" font-weight="700" fill="#1E293B">Uji UU terhadap UUD 1945</text>' +
        '<text x="38" y="178" font-size="10.5" fill="#475569">Juga: Sengketa lembaga, bubar parpol, PHPU</text>' +
        '<rect x="328" y="120" width="288" height="72" rx="12" fill="#FFF7ED" stroke="#EA580C" stroke-width="1.8"/>' +
        '<text x="342" y="142" font-size="13" font-weight="900" fill="#9A3412">MA (Pasal 24A), "BAWAH"</text>' +
        '<text x="342" y="161" font-size="11.5" font-weight="700" fill="#1E293B">Uji peraturan di bawah UU → UU</text>' +
        '<text x="342" y="178" font-size="10.5" fill="#475569">(PP, Perpres, Perda diuji oleh MA, bukan MK!)</text>' +
        '</svg>'
    },
    nkri: {
      title: "Uret-uretan Hafalan: Tangga Hierarki UU 12/2011 & 6 Urusan Absolut",
      sub: "Ingat tangga 7 tingkat + jembatan keledai PO-PE-KE-YU-MO-A!",
      svg:
        '<svg viewBox="0 0 640 215" width="100%" role="img" aria-label="Uret-uretan hafalan NKRI">' +
        '<rect x="6" y="6" width="628" height="203" rx="16" fill="#FFFDF5" stroke="#0F766E" stroke-width="2" stroke-dasharray="6 4"/>' +
        '<text x="24" y="34" font-family="Coret,cursive" font-size="18" font-weight="700" fill="#102C52">TANGGA HIERARKI PERATURAN (Pasal 7 ayat 1 UU 12/2011):</text>' +
        '<g font-size="11" font-weight="800">' +
        '<rect x="24" y="46" width="84" height="34" rx="8" fill="#102C52"/><text x="66" y="67" text-anchor="middle" fill="#FDE68A">1. UUD 45</text>' +
        '<rect x="114" y="46" width="86" height="34" rx="8" fill="#1E3A5F"/><text x="157" y="67" text-anchor="middle" fill="#FFFFFF">2. TAP MPR</text>' +
        '<rect x="206" y="46" width="96" height="34" rx="8" fill="#0F766E"/><text x="254" y="67" text-anchor="middle" fill="#FFFFFF">3. UU/Perppu</text>' +
        '<rect x="308" y="46" width="62" height="34" rx="8" fill="#0284C7"/><text x="339" y="67" text-anchor="middle" fill="#FFFFFF">4. PP</text>' +
        '<rect x="376" y="46" width="76" height="34" rx="8" fill="#D97706"/><text x="414" y="67" text-anchor="middle" fill="#FFFFFF">5. Perpres</text>' +
        '<rect x="458" y="46" width="76" height="34" rx="8" fill="#7C3AED"/><text x="496" y="67" text-anchor="middle" fill="#FFFFFF">6. Perda Pv</text>' +
        '<rect x="540" y="46" width="76" height="34" rx="8" fill="#64748B"/><text x="578" y="67" text-anchor="middle" fill="#FFFFFF">7. Perda K/K</text>' +
        '</g>' +
        '<rect x="24" y="96" width="592" height="96" rx="12" fill="#FEF3C7" stroke="#D97706" stroke-width="1.8"/>' +
        '<text x="38" y="119" font-size="12.5" font-weight="900" fill="#92400E">6 URUSAN ABSOLUT PUSAT (UU 23/2014), "PO - PE - KE - YU - MO - A":</text>' +
        '<text x="38" y="142" font-size="12" font-weight="800" fill="#102C52">1. Politik Luar Negeri · 2. Pertahanan · 3. Keamanan · 4. Yustisi · 5. Moneter/Fiskal · 6. Agama</text>' +
        '<text x="38" y="164" font-size="11" font-weight="700" fill="#0F766E">Desentralisasi = Otonom · Dekonsentrasi = Gubernur wakil pusat · Tugas Pembantuan = Pusat biayai daerah</text>' +
        '<text x="38" y="182" font-size="10.5" fill="#475569">Deklarasi Djuanda / UNCLOS: Laut Teritorial = 12 mil laut · ZEE = 200 mil laut!</text>' +
        '</svg>'
    },
    bti: {
      title: "Uret-uretan Hafalan: Identitas Negara Be-Ba-La-La & Pasal Keberagaman",
      sub: "Hafal 4 pasal identitas dalam 5 detik: 35 · 36 · 36A · 36B!",
      svg:
        '<svg viewBox="0 0 640 195" width="100%" role="img" aria-label="Uret-uretan hafalan Bhinneka Tunggal Ika">' +
        '<rect x="6" y="6" width="628" height="183" rx="16" fill="#FFFDF5" stroke="#7C3AED" stroke-width="2" stroke-dasharray="6 4"/>' +
        '<text x="24" y="34" font-family="Coret,cursive" font-size="18" font-weight="700" fill="#102C52">IDENTITAS NEGARA, "BE - BA - LA - LA" (UUD 1945):</text>' +
        '<g font-weight="800">' +
        '<rect x="24" y="48" width="140" height="54" rx="10" fill="#FEE2E2" stroke="#DC2626" stroke-width="1.6"/><text x="94" y="69" text-anchor="middle" font-size="13" fill="#991B1B">Pasal 35</text><text x="94" y="89" text-anchor="middle" font-size="11.5" fill="#1E293B">BEndera Merah Putih</text>' +
        '<rect x="174" y="48" width="140" height="54" rx="10" fill="#FEF3C7" stroke="#D97706" stroke-width="1.6"/><text x="244" y="69" text-anchor="middle" font-size="13" fill="#92400E">Pasal 36</text><text x="244" y="89" text-anchor="middle" font-size="11.5" fill="#1E293B">BAhasa Indonesia</text>' +
        '<rect x="324" y="48" width="140" height="54" rx="10" fill="#DCFCE7" stroke="#16A34A" stroke-width="1.6"/><text x="394" y="69" text-anchor="middle" font-size="13" fill="#166534">Pasal 36A</text><text x="394" y="89" text-anchor="middle" font-size="11.5" fill="#1E293B">LAmbang Garuda</text>' +
        '<rect x="474" y="48" width="142" height="54" rx="10" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.6"/><text x="545" y="69" text-anchor="middle" font-size="13" fill="#0369A1">Pasal 36B</text><text x="545" y="89" text-anchor="middle" font-size="11.5" fill="#1E293B">LAgu Indonesia Raya</text>' +
        '</g>' +
        '<rect x="24" y="116" width="592" height="56" rx="12" fill="#F5F3FF" stroke="#7C3AED" stroke-width="1.6"/>' +
        '<text x="38" y="138" font-size="12" font-weight="800" fill="#5B21B6">Kitab Sutasoma (Mpu Tantular): "Tan Hana Dharma Mangrwa" (tiada kebenaran mendua)</text>' +
        '<text x="38" y="158" font-size="11.5" font-weight="700" fill="#1E293B">Pasal Keberagaman: 18B(2) Masyarakat Hukum Adat · 28I(3) Identitas Budaya · 29(2) Kebebasan Beragama</text>' +
        '</svg>'
    },
    bhs: {
      title: "Uret-uretan Hafalan: Rumus Kalimat Efektif & Jebakan EYD V",
      sub: "Cek 3 hal ini dalam 10 detik: S+P jelas, tanpa pleonasme, dan ejaan EYD V!",
      svg:
        '<svg viewBox="0 0 640 190" width="100%" role="img" aria-label="Uret-uretan hafalan Bahasa Indonesia">' +
        '<rect x="6" y="6" width="628" height="178" rx="16" fill="#FFFDF5" stroke="#0284C7" stroke-width="2" stroke-dasharray="6 4"/>' +
        '<text x="24" y="34" font-family="Coret,cursive" font-size="18" font-weight="700" fill="#102C52">CEK KILAT BAHASA INDONESIA (EYD V):</text>' +
        '<rect x="24" y="46" width="286" height="120" rx="12" fill="#FEE2E2" stroke="#DC2626" stroke-width="1.6"/>' +
        '<text x="38" y="68" font-size="12.5" font-weight="900" fill="#991B1B">✕ SALAH / TIDAK EFEKTIF</text>' +
        '<text x="38" y="90" font-size="11.5" fill="#1E293B">• "Bagi peserta wajib hadir" (tanpa Subjek)</text>' +
        '<text x="38" y="109" font-size="11.5" fill="#1E293B">• "Walaupun hujan, namun tetap hadir"</text>' +
        '<text x="38" y="128" font-size="11.5" fill="#1E293B">• "Para hadirin sekalian" (pleonasme)</text>' +
        '<text x="38" y="147" font-size="11.5" fill="#1E293B">• "pasca sarjana" / "diluar" / "di jual"</text>' +
        '<rect x="328" y="46" width="288" height="120" rx="12" fill="#DCFCE7" stroke="#16A34A" stroke-width="1.6"/>' +
        '<text x="342" y="68" font-size="12.5" font-weight="900" fill="#166534">✓ BENAR &amp; BAKU (EYD V)</text>' +
        '<text x="342" y="90" font-size="11.5" font-weight="700" fill="#1E293B">• "Peserta wajib hadir" (S + P jelas)</text>' +
        '<text x="342" y="109" font-size="11.5" font-weight="700" fill="#1E293B">• Pilih SATU konjungsi saja!</text>' +
        '<text x="342" y="128" font-size="11.5" font-weight="700" fill="#1E293B">• "Hadirin" saja (ringkas &amp; hemat)</text>' +
        '<text x="342" y="147" font-size="11.5" font-weight="700" fill="#1E293B">• "pascasarjana" · "di luar" · "dijual"</text>' +
        '</svg>'
    },
    verbal: {
      title: "Uret-uretan Hafalan: Tabel Sakti Silogisme & Hukum De Morgan",
      sub: "Hafal 3 pola sah & 1 jebakan sesat pikir yang paling sering keluar di TIU!",
      svg:
        '<svg viewBox="0 0 640 226" width="100%" role="img" aria-label="Uret-uretan hafalan TIU Verbal">' +
        '<rect x="6" y="6" width="628" height="214" rx="16" fill="#FFFDF5" stroke="#0F766E" stroke-width="2" stroke-dasharray="6 4"/>' +
        '<text x="24" y="32" font-family="Coret,cursive" font-size="18" font-weight="700" fill="#102C52">RUMUS SAKTI PENALARAN LOGIS (SILOGISME):</text>' +
        '<text x="24" y="48" font-size="11" font-weight="700" fill="#475569">Kamus simbol:  → = maka   ·   ¬ / ~ = tidak/bukan   ·   ∧ = dan/tapi   ·   ∨ = atau</text>' +
        '<rect x="24" y="58" width="188" height="60" rx="10" fill="#DCFCE7" stroke="#16A34A" stroke-width="1.6"/>' +
        '<text x="118" y="79" text-anchor="middle" font-size="12" font-weight="900" fill="#166534">✓ MODUS TOLLENS</text>' +
        '<text x="118" y="100" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1E293B">P → Q, ternyata ¬Q ⇒ ¬P</text>' +
        '<rect x="226" y="58" width="188" height="60" rx="10" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.6"/>' +
        '<text x="320" y="79" text-anchor="middle" font-size="12" font-weight="900" fill="#0369A1">✓ SILOGISME RANTAI</text>' +
        '<text x="320" y="100" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1E293B">P → Q dan Q → R ⇒ P → R</text>' +
        '<rect x="428" y="58" width="188" height="60" rx="10" fill="#FEE2E2" stroke="#DC2626" stroke-width="1.8"/>' +
        '<text x="522" y="79" text-anchor="middle" font-size="12" font-weight="900" fill="#991B1B">✕ SESAT PIKIR!</text>' +
        '<text x="522" y="100" text-anchor="middle" font-size="12" font-weight="800" fill="#DC2626">P → Q, ternyata Q ⇒ P (SALAH!)</text>' +
        '<rect x="24" y="128" width="592" height="78" rx="10" fill="#FEF3C7" stroke="#D97706" stroke-width="1.6"/>' +
        '<text x="38" y="149" font-size="12" font-weight="800" fill="#92400E">DE MORGAN:  ¬(P ∧ Q) = ¬P ∨ ¬Q   ·   ¬(P ∨ Q) = ¬P ∧ ¬Q   ·   ¬(P → Q) = P ∧ ¬Q</text>' +
        '<text x="38" y="169" font-size="10.8" font-weight="700" fill="#78350F">Paham cepat: P → Q setara ¬P ∨ Q ("tidak P atau Q"), ingkarannya P ∧ ¬Q ("P terjadi, Q tidak")!</text>' +
        '<text x="38" y="191" font-size="11.5" font-weight="700" fill="#1E293B">KUANTOR: "Semua" + "Sebagian" hanya boleh disimpulkan "Sebagian" (jangan pilih "Semua"!)</text>' +
        '</svg>'
    },
    numerik: {
      title: "Uret-uretan Hafalan: Pecahan Istimewa & Rumus Cepat TIU Numerik",
      sub: "Hafal tabel pecahan + 3 rumus sakti ini = hemat 15 menit saat ujian!",
      svg:
        '<svg viewBox="0 0 640 205" width="100%" role="img" aria-label="Uret-uretan hafalan TIU Numerik">' +
        '<rect x="6" y="6" width="628" height="193" rx="16" fill="#FFFDF5" stroke="#D97706" stroke-width="2" stroke-dasharray="6 4"/>' +
        '<text x="24" y="34" font-family="Coret,cursive" font-size="18" font-weight="700" fill="#102C52">PECAHAN ISTIMEWA WAJIB LENGKET:</text>' +
        '<g font-size="11.5" font-weight="800">' +
        '<rect x="24" y="46" width="94" height="44" rx="9" fill="#FEF3C7" stroke="#D97706" stroke-width="1.5"/><text x="71" y="64" text-anchor="middle" fill="#92400E">1/8</text><text x="71" y="81" text-anchor="middle" fill="#1E293B">12,5%</text>' +
        '<rect x="124" y="46" width="94" height="44" rx="9" fill="#FEF3C7" stroke="#D97706" stroke-width="1.5"/><text x="171" y="64" text-anchor="middle" fill="#92400E">1/6</text><text x="171" y="81" text-anchor="middle" fill="#1E293B">16,67%</text>' +
        '<rect x="224" y="46" width="94" height="44" rx="9" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.5"/><text x="271" y="64" text-anchor="middle" fill="#0369A1">1/3</text><text x="271" y="81" text-anchor="middle" fill="#1E293B">33,33%</text>' +
        '<rect x="324" y="46" width="94" height="44" rx="9" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.5"/><text x="371" y="64" text-anchor="middle" fill="#0369A1">3/8</text><text x="371" y="81" text-anchor="middle" fill="#1E293B">37,5%</text>' +
        '<rect x="424" y="46" width="94" height="44" rx="9" fill="#DCFCE7" stroke="#16A34A" stroke-width="1.5"/><text x="471" y="64" text-anchor="middle" fill="#166534">5/8</text><text x="471" y="81" text-anchor="middle" fill="#1E293B">62,5%</text>' +
        '<rect x="524" y="46" width="92" height="44" rx="9" fill="#DCFCE7" stroke="#16A34A" stroke-width="1.5"/><text x="570" y="64" text-anchor="middle" fill="#166534">7/8</text><text x="570" y="81" text-anchor="middle" fill="#1E293B">87,5%</text>' +
        '</g>' +
        '<rect x="24" y="106" width="592" height="76" rx="12" fill="#F8FAFC" stroke="#102C52" stroke-width="1.8"/>' +
        '<text x="38" y="128" font-size="12" font-weight="900" fill="#102C52">3 RUMUS CEPAT ANTI-HITUNG MANUAL:</text>' +
        '<text x="38" y="149" font-size="11.5" font-weight="800" fill="#0F766E">• Aljabar: a² − b² = (a+b)(a−b)   ·   (a+b)² − (a−b)² = 4ab</text>' +
        '<text x="38" y="169" font-size="11.5" font-weight="800" fill="#B45309">• Berbalik Nilai (pekerja × hari): p1 × h1 = p2 × h2   ·   Kerja Bareng: 1/t = 1/tA + 1/tB</text>' +
        '</svg>'
    },
    figural: {
      title: "Uret-uretan Hafalan: Checklist 4 Langkah Baca Pola Figural",
      sub: "Jangan nebak! Scan 4 unsur ini berurutan supaya ketemu polanya dalam 20 detik!",
      svg:
        '<svg viewBox="0 0 640 165" width="100%" role="img" aria-label="Uret-uretan hafalan TIU Figural">' +
        '<rect x="6" y="6" width="628" height="153" rx="16" fill="#FFFDF5" stroke="#7C3AED" stroke-width="2" stroke-dasharray="6 4"/>' +
        '<text x="24" y="34" font-family="Coret,cursive" font-size="18" font-weight="700" fill="#102C52">URUTAN SCAN FIGURAL: "RO - CER - JUM - WAR"</text>' +
        '<g font-weight="800">' +
        '<rect x="24" y="50" width="140" height="90" rx="12" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.6"/><text x="94" y="74" text-anchor="middle" font-size="13" fill="#0369A1">1. ROtasi</text><text x="94" y="96" text-anchor="middle" font-size="11" fill="#1E293B">Putar 45° / 90° / 180°</text><text x="94" y="114" text-anchor="middle" font-size="10.5" fill="#475569">Searah / lawan jam</text>' +
        '<rect x="174" y="50" width="140" height="90" rx="12" fill="#FEF3C7" stroke="#D97706" stroke-width="1.6"/><text x="244" y="74" text-anchor="middle" font-size="13" fill="#92400E">2. CERmin</text><text x="244" y="96" text-anchor="middle" font-size="11" fill="#1E293B">Refleksi Kiri-Kanan</text><text x="244" y="114" text-anchor="middle" font-size="10.5" fill="#475569">Atau Atas-Bawah</text>' +
        '<rect x="324" y="50" width="140" height="90" rx="12" fill="#DCFCE7" stroke="#16A34A" stroke-width="1.6"/><text x="394" y="74" text-anchor="middle" font-size="13" fill="#166534">3. JUMlah</text><text x="394" y="96" text-anchor="middle" font-size="11" fill="#1E293B">Tambah / kurang sisi</text><text x="394" y="114" text-anchor="middle" font-size="10.5" fill="#475569">Titik, garis, sudut</text>' +
        '<rect x="474" y="50" width="142" height="90" rx="12" fill="#EDE9FE" stroke="#7C3AED" stroke-width="1.6"/><text x="545" y="74" text-anchor="middle" font-size="13" fill="#5B21B6">4. WARna</text><text x="545" y="96" text-anchor="middle" font-size="11" fill="#1E293B">Hitam ↔ Putih</text><text x="545" y="114" text-anchor="middle" font-size="10.5" fill="#475569">Tukar arsir/isi</text>' +
        '</g>' +
        '</svg>'
    },
    tkp_core: {
      title: "Uret-uretan Hafalan: Kompas Skor 5 ASN BerAKHLAK (UU 20/2023)",
      sub: "Pegang 7 nilai BerAKHLAK + 4 filter wajib buat ngunci jawaban poin 5 di TKP!",
      svg:
        '<svg viewBox="0 0 640 195" width="100%" role="img" aria-label="Uret-uretan hafalan TKP BerAKHLAK">' +
        '<rect x="6" y="6" width="628" height="183" rx="16" fill="#FFFDF5" stroke="#0F766E" stroke-width="2" stroke-dasharray="6 4"/>' +
        '<text x="24" y="34" font-family="Coret,cursive" font-size="18" font-weight="700" fill="#102C52">CORE VALUES ASN "BerAKHLAK" (Bangga Melayani Bangsa):</text>' +
        '<g font-size="10.5" font-weight="800">' +
        '<rect x="24" y="46" width="80" height="44" rx="8" fill="#DCFCE7" stroke="#16A34A"/><text x="64" y="65" text-anchor="middle" font-size="12" fill="#166534">Ber</text><text x="64" y="80" text-anchor="middle" fill="#1E293B">Pelayanan</text>' +
        '<rect x="109" y="46" width="80" height="44" rx="8" fill="#E0F2FE" stroke="#0284C7"/><text x="149" y="65" text-anchor="middle" font-size="12" fill="#0369A1">A</text><text x="149" y="80" text-anchor="middle" fill="#1E293B">Akuntabel</text>' +
        '<rect x="194" y="46" width="80" height="44" rx="8" fill="#FEF3C7" stroke="#D97706"/><text x="234" y="65" text-anchor="middle" font-size="12" fill="#92400E">K</text><text x="234" y="80" text-anchor="middle" fill="#1E293B">Kompeten</text>' +
        '<rect x="279" y="46" width="80" height="44" rx="8" fill="#EDE9FE" stroke="#7C3AED"/><text x="319" y="65" text-anchor="middle" font-size="12" fill="#5B21B6">H</text><text x="319" y="80" text-anchor="middle" fill="#1E293B">Harmonis</text>' +
        '<rect x="364" y="46" width="80" height="44" rx="8" fill="#FEE2E2" stroke="#DC2626"/><text x="404" y="65" text-anchor="middle" font-size="12" fill="#991B1B">L</text><text x="404" y="80" text-anchor="middle" fill="#1E293B">Loyal</text>' +
        '<rect x="449" y="46" width="80" height="44" rx="8" fill="#FFF7ED" stroke="#EA580C"/><text x="489" y="65" text-anchor="middle" font-size="12" fill="#9A3412">A</text><text x="489" y="80" text-anchor="middle" fill="#1E293B">Adaptif</text>' +
        '<rect x="534" y="46" width="82" height="44" rx="8" fill="#ECFDF5" stroke="#0D9488"/><text x="575" y="65" text-anchor="middle" font-size="12" fill="#0F766E">K</text><text x="575" y="80" text-anchor="middle" fill="#1E293B">Kolaboratif</text>' +
        '</g>' +
        '<rect x="24" y="106" width="592" height="66" rx="12" fill="#F8FAFC" stroke="#102C52" stroke-width="1.8"/>' +
        '<text x="38" y="129" font-size="12" font-weight="900" fill="#102C52">FILTER KUNCI POIN 5 TKP:</text>' +
        '<text x="38" y="149" font-size="11.5" font-weight="800" fill="#0F766E">✓ Aktif ambil solusi (bukan pasif/lempar) · ✓ Tetap ikut SOP &amp; UU PDP · ✓ Adil tanpa pilih kasih</text>' +
        '<text x="38" y="165" font-size="10.5" fill="#DC2626">✕ Hindari opsi emosional, main hakim sendiri, atau melanggar aturan demi cepat!</text>' +
        '</svg>'
    }
  };

  function pickUret(id) {
    if (!id) return null;
    id = String(id).toLowerCase();
    if (URET[id]) return URET[id];
    if (id === "pilar") return URET.pancasila;
    if (/silo|induktif|analitis|verbal/.test(id)) return URET.verbal;
    if (/hitung|deret|banding|cerita|ctabel|numerik/.test(id)) return URET.numerik;
    if (/fig/.test(id)) return URET.figural;
    if (/pel|jej|sos|tik|prof|anti/.test(id)) return URET.tkp_core;
    return null;
  }

  /* Coret-coretan buku tulis khusus di dalam accordion 'Logika dasar' (TIU Silogisme) */
  var LOGIKA_DASAR_HTML =
    '<div class="mc-cx skd-logika-coret">' +
      '<div><span>CORETAN TIU</span><b>Cara cepat ingkaran (negasi)</b></div>' +
      '<div>' +
        '<svg viewBox="0 0 560 225" width="100%" style="max-width:560px;display:block;margin:0 auto" font-family="Coret,cursive" role="img" aria-label="Coretan ingkaran logika dasar">' +
        '<g filter="url(#ddWob)">' +
          /* Stikman kiri pegang tanda NOT / ingkar janji */
          '<circle cx="48" cy="48" r="14" fill="#DBEAFE" stroke="#111827" stroke-width="2.4"/>' +
          '<circle cx="43" cy="45" r="1.6" fill="#111827"/><circle cx="53" cy="45" r="1.6" fill="#111827"/>' +
          '<path d="M43 54 Q48 50 53 54" stroke="#111827" stroke-width="2" fill="none" stroke-linecap="round"/>' +
          '<path d="M48 62 L48 112 M48 76 L26 92 M48 76 L76 68 M48 112 L34 146 M48 112 L62 146" stroke="#111827" stroke-width="2.6" stroke-linecap="round"/>' +
          '<rect x="64" y="42" width="60" height="30" rx="8" fill="#FEE2E2" stroke="#DC2626" stroke-width="2.2"/>' +
          '<text x="94" y="62" text-anchor="middle" font-size="16" font-weight="700" fill="#DC2626">¬ NOT</text>' +
          '<text x="48" y="168" text-anchor="middle" font-size="13" font-weight="700" fill="#DC2626">Ingkar =</text>' +
          '<text x="48" y="185" text-anchor="middle" font-size="13" font-weight="700" fill="#DC2626">Bantah!</text>' +

          /* 3 Aturan Emas Ingkaran (kanan) */
          '<rect x="136" y="14" width="412" height="54" rx="11" fill="#EFF6FF" fill-opacity=".75" stroke="#2563EB" stroke-width="2"/>' +
          '<text x="152" y="37" font-size="15.5" font-weight="700" fill="#111827">1. "Semua A adalah B"</text>' +
          '<text x="344" y="37" font-size="15.5" font-weight="700" fill="#DC2626">→ Ada A yang BUKAN B</text>' +
          '<text x="152" y="57" font-size="13.5" fill="#475569">Cukup 1 pengecualian buat ngebantah kata "semua"!</text>' +

          '<rect x="136" y="80" width="412" height="54" rx="11" fill="#ECFDF5" fill-opacity=".75" stroke="#059669" stroke-width="2"/>' +
          '<text x="152" y="103" font-size="15.5" font-weight="700" fill="#111827">2. "Ada A yang B"</text>' +
          '<text x="344" y="103" font-size="15.5" font-weight="700" fill="#0F766E">→ TIDAK ADA A yang B</text>' +
          '<text x="152" y="123" font-size="13.5" fill="#475569">(Sama artinya dengan: Semua A bukan B)</text>' +

          '<rect x="136" y="146" width="412" height="66" rx="11" fill="#FFFBEB" fill-opacity=".85" stroke="#D97706" stroke-width="2.2"/>' +
          '<text x="152" y="169" font-size="15.5" font-weight="700" fill="#111827">3. "Jika P maka Q" (P → Q)</text>' +
          '<text x="358" y="169" font-size="15.5" font-weight="700" fill="#B45309">→ P, TAPI bukan Q</text>' +
          '<text x="152" y="190" font-size="13.5" fill="#78350F">Contoh: "Jika hujan, bawa payung"</text>' +
          '<text x="152" y="205" font-size="13.5" font-weight="700" fill="#DC2626">Ingkar janji: Hujan (P terjadi), TAPI nggak bawa payung (¬Q)!</text>' +
        '</g></svg>' +
      '</div>' +
      '<div>Ingat trik <b>ingkar janji</b>: ingkaran <b>Jika P maka Q</b> bukan pakai "jika... maka..." lagi, tapi <b>P terjadi DAN Q tidak terjadi (P ∧ ¬Q)</b>!</div>' +
    '</div>';

  /* ---- v432: Coret-coretan SVG Langkah-per-Langkah P -> Q === ~P v Q -> ~(~P v Q) === P ^ ~Q ---- */
  var IMPLI_CORET_HTML =
    '<div class="cr-b skd-impli-coret" style="margin:12px 0;padding:12px 14px;border-radius:14px;border:1.5px dashed rgba(16,44,82,.22);background:#FFFDF7">' +
      '<div style="font:800 13px/1.35 Figtree,system-ui,sans-serif;color:#102C52;margin-bottom:8px;padding-right:96px">Coret-coretan Langkah-per-Langkah: Dari P → Q sampai jadi P ∧ ~Q</div>' +
      '<svg viewBox="0 0 600 356" width="100%" role="img" aria-label="Coret-coretan langkah per langkah ekuivalensi P ke Q menjadi tidak P atau Q lalu ingkarannya menjadi P dan tidak Q" style="display:block;max-width:100%;height:auto">' +
        '<g font-family="Coret,Figtree,system-ui,sans-serif">' +
          /* Kamus simbol mini */
          '<rect x="10" y="6" width="580" height="30" rx="9" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1.4"/>' +
          '<text x="300" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">Kamus:   → = maka    ·    ~ / ¬ = tidak/bukan    ·    ∨ = atau    ·    ∧ = dan/tapi</text>' +

          /* Langkah 1: P -> Q */
          '<rect x="20" y="48" width="560" height="54" rx="12" fill="#EFF6FF" stroke="#2563EB" stroke-width="2"/>' +
          '<text x="36" y="70" font-size="12.5" font-weight="800" fill="#1D4ED8">LANGKAH 1 · BENTUK ASLI (JANJI)</text>' +
          '<text x="36" y="92" font-size="16" font-weight="800" fill="#0F172A">P → Q</text>' +
          '<text x="112" y="92" font-size="14" font-weight="700" fill="#334155">= "Jika hujan (P), maka bawa payung (Q)"</text>' +

          /* Panah 1 -> 2 */
          '<path d="M300 104 V128 M293 121 L300 129 L307 121" fill="none" stroke="#0F766E" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<text x="314" y="121" font-size="12" font-weight="800" fill="#0F766E">ubah bentuk (ekuivalen / sama artinya)</text>' +

          /* Langkah 2: ~P v Q */
          '<rect x="20" y="134" width="560" height="58" rx="12" fill="#ECFDF5" stroke="#059669" stroke-width="2"/>' +
          '<text x="36" y="156" font-size="12.5" font-weight="800" fill="#047857">LANGKAH 2 · UBAH JADI "BUKAN - ATAU"</text>' +
          '<text x="36" y="180" font-size="16" font-weight="800" fill="#0F172A">~P ∨ Q</text>' +
          '<text x="116" y="180" font-size="14" font-weight="700" fill="#334155">= "Tidak hujan (~P) ATAU (∨) bawa payung (Q)"</text>' +

          /* Panah 2 -> 3 */
          '<path d="M300 194 V218 M293 211 L300 219 L307 211" fill="none" stroke="#DC2626" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<text x="314" y="211" font-size="12" font-weight="800" fill="#DC2626">sekarang kita BANTAH / INGKARI dengan ~ (...)</text>' +

          /* Langkah 3: Bongkar ~(~P v Q) dengan 3 panah warna */
          '<rect x="20" y="224" width="560" height="122" rx="12" fill="#FFFBEB" stroke="#D97706" stroke-width="2"/>' +
          '<text x="36" y="246" font-size="12.5" font-weight="800" fill="#B45309">LANGKAH 3 · BONGKAR  ~(~P ∨ Q)  SATU PER SATU (DE MORGAN)</text>' +

          /* 3 kolom transformasi */
          '<rect x="38" y="256" width="156" height="44" rx="8" fill="#FFFFFF" stroke="#2563EB" stroke-width="1.6"/>' +
          '<text x="116" y="274" text-anchor="middle" font-size="13.5" font-weight="800" fill="#1D4ED8">~(~P)  →  P</text>' +
          '<text x="116" y="292" text-anchor="middle" font-size="11.5" fill="#475569">dobel "tidak" = hilang!</text>' +

          '<rect x="222" y="256" width="156" height="44" rx="8" fill="#FFFFFF" stroke="#D97706" stroke-width="1.6"/>' +
          '<text x="300" y="274" text-anchor="middle" font-size="13.5" font-weight="800" fill="#B45309">∨ (atau)  →  ∧ (dan)</text>' +
          '<text x="300" y="292" text-anchor="middle" font-size="11.5" fill="#475569">tukar jadi "dan / tapi"</text>' +

          '<rect x="406" y="256" width="156" height="44" rx="8" fill="#FFFFFF" stroke="#DC2626" stroke-width="1.6"/>' +
          '<text x="484" y="274" text-anchor="middle" font-size="13.5" font-weight="800" fill="#DC2626">~(Q)  →  ~Q</text>' +
          '<text x="484" y="292" text-anchor="middle" font-size="11.5" fill="#475569">Q dibalik jadi tidak Q</text>' +

          /* Hasil akhir */
          '<rect x="38" y="308" width="524" height="30" rx="8" fill="#FEE2E2" stroke="#DC2626" stroke-width="1.6"/>' +
          '<text x="300" y="328" text-anchor="middle" font-size="14" font-weight="800" fill="#991B1B">HASIL:  P ∧ ~Q  =  "Hujan terjadi (P), TAPI tidak bawa payung (~Q)" ✓</text>' +
        '</g>' +
      '</svg>' +
    '</div>';

  function mountImpliCoret(materi) {
    materi.querySelectorAll("details.mc").forEach(function (d) {
      var sum = d.querySelector("summary");
      if (!sum || !/Rumus\s+ubah\s+bentuk\s+dan\s+ingkaran/i.test(sum.textContent || "")) return;
      if (d.querySelector(".skd-impli-coret")) return;
      var mb = d.querySelector(".mb") || d;
      var tmp = document.createElement("div");
      tmp.innerHTML = IMPLI_CORET_HTML;
      var node = tmp.firstChild;
      if (mb.firstChild) mb.insertBefore(node, mb.firstChild);
      else mb.appendChild(node);
    });
  }

  function mountLogikaDasarCoret(materi) {
    materi.querySelectorAll("details.mc").forEach(function (d) {
      var sum = d.querySelector("summary");
      if (!sum || !/Logika\s+dasar/i.test(sum.textContent || "")) return;
      if (d.querySelector(".skd-logika-coret")) return;
      var doneBtn = d.querySelector("button");
      var tmp = document.createElement("div");
      tmp.innerHTML = LOGIKA_DASAR_HTML;
      var node = tmp.firstChild;
      if (doneBtn && doneBtn.parentNode) doneBtn.parentNode.insertBefore(node, doneBtn);
      else d.appendChild(node);
    });
  }

  function mountUretCard() {
    var lesson = document.getElementById("lesson");
    if (!lesson || lesson.hidden) return;
    var materi = lesson.querySelector(".lc.materi");
    if (!materi) return;
    mountLogikaDasarCoret(materi);
    mountImpliCoret(materi);
    var lid = (window.__les && window.__les.id) || "";
    var data = pickUret(lid);
    if (!data) return;

    var ex = materi.querySelector("#skdUretFold, #skdUretCard");
    if (ex && ex.dataset.lid === lid) return;
    if (ex) ex.remove();

    var fold = document.createElement("details");
    fold.id = "skdUretFold";
    fold.dataset.lid = lid;
    fold.className = "skd-uret-fold";
    fold.innerHTML =
      '<summary><span>✏️ ' + data.title + '</span><span class="skd-uret-fold-tag">Buka Peta Visual</span></summary>' +
      '<section id="skdUretCard" class="card skd-uret-card">' +
        '<p class="uret-sub">' + data.sub + '</p>' +
        '<div class="uret-svg">' + data.svg + '</div>' +
      '</section>';

    // Pasang terlipat rapi setelah kartu pertama agar tidak menumpuk dengan Inti 60 Detik
    var firstMc = materi.querySelector("details.mc");
    if (firstMc && firstMc.parentNode) firstMc.parentNode.insertBefore(fold, firstMc.nextSibling);
    else materi.appendChild(fold);
  }

  function init() {
    mountUretCard();
    if (typeof window.__skdWatch === "function") window.__skdWatch(mountUretCard);
    new MutationObserver(window.__debounce ? window.__debounce(mountUretCard, 300) : mountUretCard)
      .observe(document.getElementById("lesson") || document.body, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
