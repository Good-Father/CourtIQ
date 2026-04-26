/* =========================================================
   CourtIQ — Self-Rating Tenis NTRP
   script.js — Data, kalkulator, controller, PDF export
   ========================================================= */

/* ---------- DATA: 50 PERTANYAAN DALAM 6 BAGIAN ---------- */

const SECTIONS = [
  {
    id: 'kompetisi',
    title: 'Bagian 1: Fakta Kompetisi & Hasil Pertandingan',
    desc: 'Acuan utama untuk Reality Check. Jawaban di bagian ini akan menentukan apakah rating teknis Anda dipotong, dikonfirmasi, atau dibatasi.',
    questions: [
      { n: 1, text: 'Apa level tertinggi kompetisi formal yang pernah Anda ikuti?', hint: '1=Tidak pernah · 3=Liga lokal rekreasi · 4=Tim inti sekolah · 5=Universitas/Junior Nasional · 7=Sirkuit Pro ATP/ITF' },
      { n: 2, text: 'Jika Anda bertanding 1 set melawan pemain level 3.5 yang sudah memiliki rating resmi, bagaimana skornya?', hint: '1-2=Kalah telak · 3.5=Skor ketat · 4+=Menang mudah' },
      { n: 3, text: 'Jika bertanding melawan pemain level 4.0 yang tervalidasi, seberapa kompetitif Anda?', hint: '1=Hancur · 3=Kalah tapi masuk reli · 5=Bisa rebut beberapa game · 7=Bisa menang' },
      { n: 4, text: 'Berapa rata-rata frekuensi latihan dan pertandingan kompetitif Anda dalam seminggu?', hint: '1=Hampir tidak pernah · 3=1-2 kali · 5=4-5 kali · 7=Setiap hari (atlet)' },
      { n: 5, text: 'Apakah Anda memiliki rutinitas latihan untuk mengikuti turnamen daerah/nasional?', hint: '1=Tidak ada program · 4=Mengikuti pelatih reguler · 7=Program atlet penuh waktu' },
    ]
  },
  {
    id: 'mental',
    title: 'Bagian 2: Manajemen Kesalahan & Mentalitas',
    desc: 'Percentage Tennis — kemampuan mengelola kesalahan dan mempertahankan permainan di bawah tekanan.',
    questions: [
      { n: 6, text: 'Saat poin kritis (deuce/break point), apakah Anda lebih sering kehilangan poin karena kesalahan sendiri (unforced error) atau karena pemaksaan dari lawan (forced error)?', hint: '1=Selalu unforced · 4=Seimbang · 7=Hampir selalu forced (lawan yang memaksa)' },
      { n: 7, text: 'Seberapa tahan mental Anda saat tertinggal skor jauh (misal 2-5)? Apakah permainan Anda hancur secara fisik dan mental?', hint: '1=Langsung hancur · 4=Goyah tapi bertahan · 7=Tetap fokus dan sering comeback' },
      { n: 8, text: 'Apakah Anda bermain dengan sabar membangun poin dari garis belakang (rally tolerance) tanpa memaksakan winner dari posisi sulit?', hint: '1=Selalu memaksa winner · 7=Sangat sabar, percentage tennis sempurna' },
      { n: 9, text: 'Seberapa sering double fault yang Anda lakukan saat berada dalam tekanan besar?', hint: '1=Sangat sering · 4=Beberapa kali per set · 7=Hampir tidak pernah' },
      { n: 10, text: 'Seberapa konsisten eksekusi taktik Anda di set ketiga saat fisik sudah kelelahan?', hint: '1=Permainan kolaps · 4=Menurun tapi bertahan · 7=Sama tajam dengan set pertama' },
    ]
  },
  {
    id: 'taktik',
    title: 'Bagian 3: Antisipasi, Adaptasi & Taktik',
    desc: 'Kemampuan membaca permainan, mengubah taktik, dan punya senjata andalan.',
    questions: [
      { n: 11, text: 'Mampukah Anda mengenali kelemahan spesifik lawan setelah 2-3 game pertama dan segera mengubah taktik untuk mengeksploitasinya?', hint: '1=Tidak pernah memikirkannya · 7=Selalu, otomatis' },
      { n: 12, text: 'Seberapa baik Anda dapat "membaca" isyarat ayunan raket, posisi bahu, dan arah toss bola lawan sebelum bola dipukul?', hint: '1=Tidak bisa · 7=Bisa antisipasi konsisten' },
      { n: 13, text: 'Bisakah Anda dengan sengaja mengubah kecepatan (pace) dan jenis putaran (spin) untuk memecah ritme permainan lawan?', hint: '1=Hanya satu pace · 7=Variasi penuh dan terkontrol' },
      { n: 14, text: 'Dalam ganda, seberapa baik kerja sama rotasi Anda dan pasangan dalam menutup ruang kosong?', hint: '1=Sering tabrakan/kosong · 7=Rotasi mulus seperti pro' },
      { n: 15, text: 'Apakah Anda memiliki satu tembakan khusus (weapon) yang dominan dan dapat diandalkan mendulang poin kapan saja?', hint: '1=Tidak ada senjata · 7=Senjata dominan tingkat tinggi' },
    ]
  },
  {
    id: 'groundstrokes',
    title: 'Bagian 4: Groundstrokes (Forehand & Backhand)',
    desc: 'Kualitas pukulan dasar Anda di kondisi pertandingan — bukan saat latihan ringan.',
    questions: [
      { n: 16, text: 'Seberapa konsisten forehand Anda memukul dengan kedalaman (depth) mendekati garis baseline lawan pada tempo permainan sedang?', hint: '1=Sering pendek/keluar · 7=Konsisten dalam dan akurat' },
      { n: 17, text: 'Mampukah Anda menghasilkan winner atau memaksa kesalahan lawan menggunakan forehand saat mendapat bola pendek (tanggung)?', hint: '1=Sering buang peluang · 7=Konsisten finish poin' },
      { n: 18, text: 'Seberapa solid forehand Anda saat ditekan dan dipaksa memukul sambil berlari jauh?', hint: '1=Selalu gagal · 7=Tetap kontrol dan akurat' },
      { n: 19, text: 'Mampukah Anda dengan sengaja mengarahkan bola backhand lurus menyusur garis (down the line) dengan aman?', hint: '1=Tidak berani coba · 7=Senjata down the line andal' },
      { n: 20, text: 'Saat lawan memberikan bola pantulan tinggi yang dalam (heavy topspin/moonball) ke arah backhand, seberapa konsisten Anda mengembalikannya?', hint: '1=Selalu gagal · 7=Bisa serang balik' },
      { n: 21, text: 'Dapatkah Anda menjadikan pukulan backhand sebagai senjata ofensif untuk menekan lawan?', hint: '1=Hanya bertahan · 7=Backhand ofensif kuat' },
      { n: 22, text: 'Seberapa baik kualitas backhand slice Anda untuk bertahan saat terdesak?', hint: '1=Tidak bisa slice · 7=Slice rendah, tipis, akurat' },
      { n: 23, text: 'Seberapa jarang Anda mengakali kelemahan backhand dengan berlari memutar tubuh agar bisa memukul forehand (run-around forehand)?', hint: '1=Selalu run-around · 7=Backhand sebagus forehand, tidak perlu run-around' },
      { n: 24, text: 'Mampukah Anda menggunakan topspin berat untuk menjaga bola bertenaga tinggi tetap jatuh di dalam garis?', hint: '1=Bola sering keluar · 7=Topspin tebal terkontrol' },
      { n: 25, text: 'Seberapa cepat recovery footwork (langkah pemulihan) Anda kembali ke tengah setelah memukul dari sudut lapangan?', hint: '1=Lambat, sering tertangkap · 7=Sangat cepat, selalu siap' },
    ]
  },
  {
    id: 'servis',
    title: 'Bagian 5: Servis & Pengembalian (Return of Serve)',
    desc: 'Servis adalah satu-satunya pukulan yang sepenuhnya Anda kontrol. Return menentukan tempo poin.',
    questions: [
      { n: 26, text: 'Apakah Anda menggunakan Continental grip untuk servis dan mampu melakukan pronasi dengan benar?', hint: '1=Forehand grip "frying pan" · 7=Continental + pronasi sempurna' },
      { n: 27, text: 'Seberapa konsisten persentase masuk servis pertama Anda dengan menggunakan kekuatan (power)?', hint: '1=<40% masuk · 4=±60% · 7=>70% dengan tenaga' },
      { n: 28, text: 'Mampukah Anda menempatkan servis pertama secara terarah (ke sisi T, ke badan, atau sudut luar) secara sengaja?', hint: '1=Asal masuk · 7=3 placement terarah' },
      { n: 29, text: 'Apakah servis kedua Anda memiliki spin (kick atau slice) dan kedalaman yang solid sehingga lawan tidak langsung mematikannya?', hint: '1=Pelan tanpa spin · 7=Kick/slice tinggi & dalam' },
      { n: 30, text: 'Mampukah Anda menghasilkan ace atau poin servis langsung pada laga level Anda?', hint: '1=Tidak pernah · 7=Beberapa ace per set' },
      { n: 31, text: 'Seberapa konsisten Anda mengembalikan servis pertama lawan yang berkecepatan tinggi?', hint: '1=Sering meleset · 7=Block return akurat' },
      { n: 32, text: 'Mampukah Anda langsung menyerang dan mengambil alih kendali poin saat menerima servis kedua lawan yang lemah?', hint: '1=Tidak agresif · 7=Selalu offensive return' },
      { n: 33, text: 'Bisakah Anda melakukan variasi pengembalian (return), seperti mem-blok bola atau chip pendek saat menerima servis keras?', hint: '1=Hanya 1 jenis · 7=Block, chip, drive, slice — semua' },
      { n: 34, text: 'Dalam nomor ganda, seberapa konsisten Anda mengarahkan return menjauh dari pemain net (pemain depan) lawan?', hint: '1=Sering ditangkap net · 7=Selalu placement aman' },
      { n: 35, text: 'Seberapa baik Anda mengembalikan servis berputar (kick serve) yang memantul di atas bahu Anda?', hint: '1=Selalu gagal · 7=Bisa serang balik' },
    ]
  },
  {
    id: 'net',
    title: 'Bagian 6: Permainan Net (Voli), Overhead & Transisi',
    desc: 'Net play membedakan pemain rekreasi dari pemain serius. Transisi yang baik = poin gratis.',
    questions: [
      { n: 36, text: 'Apakah Anda percaya diri dan secara proaktif sering maju ke net untuk menyelesaikan poin?', hint: '1=Selalu di baseline · 7=Selalu cari approach ke net' },
      { n: 37, text: 'Seberapa mematikan eksekusi pukulan approach shot (pukulan pendekatan) Anda sebelum maju ke net?', hint: '1=Approach lemah, dipassing · 7=Approach dalam, sulit di-passing' },
      { n: 38, text: 'Saat di net, mampukah Anda mengarahkan voli forehand ke ruang kosong dengan kontrol kedalaman yang baik?', hint: '1=Voli pendek nyangkut · 7=Voli dalam terarah' },
      { n: 39, text: 'Mampukah Anda mengeksekusi voli backhand yang solid dan dalam tanpa mengubah grip ke frying-pan (forehand grip)?', hint: '1=Selalu ganti grip · 7=Continental, voli backhand sekuat forehand' },
      { n: 40, text: 'Bisakah Anda melakukan voli setengah pantulan (half-volley) saat bola jatuh di kaki Anda?', hint: '1=Tidak bisa · 7=Half-volley bersih dan dalam' },
      { n: 41, text: 'Seberapa andal refleks voli Anda saat menahan pukulan passing shot keras dari lawan?', hint: '1=Selalu kalah refleks · 7=Refleks tajam dan stabil' },
      { n: 42, text: 'Mampukah Anda mengeksekusi drop volley atau menggunakan sentuhan (touch) untuk membunuh bola di net?', hint: '1=Tidak ada touch · 7=Drop volley senjata andalan' },
      { n: 43, text: 'Dalam ganda, seberapa agresif Anda melakukan poaching (memotong bola di depan net) untuk mencegat bola menyilang?', hint: '1=Tidak pernah poach · 7=Sering poach mematikan' },
      { n: 44, text: 'Mampukah Anda mematikan poin menggunakan overhead smash secara konsisten dari bola lob yang mudah?', hint: '1=Sering miss smash · 7=100% finish' },
      { n: 45, text: 'Bisakah Anda melakukan overhead smash dengan baik sambil bergerak mundur (melompat) menangkap lob lawan yang dalam?', hint: '1=Tidak bisa retreat smash · 7=Mahir scissor jump smash' },
      { n: 46, text: 'Seberapa jarang Anda gagal menempatkan overhead smash ke dalam lapangan?', hint: '1=Sering keluar · 7=Hampir tidak pernah miss' },
      { n: 47, text: 'Saat berada dalam tekanan berat di garis belakang, seberapa andal eksekusi pukulan lob defensif Anda untuk membeli waktu?', hint: '1=Lob terlalu pendek/keluar · 7=Lob dalam, beli waktu' },
      { n: 48, text: 'Mampukah Anda melakukan lob ofensif (topspin lob) untuk melewati pemain net?', hint: '1=Tidak bisa topspin lob · 7=Topspin lob senjata' },
      { n: 49, text: 'Apakah Anda menguasai eksekusi drop shot yang tersembunyi (disguised) dari garis belakang?', hint: '1=Telegraf jelas · 7=Disguise sempurna, sering tipu' },
      { n: 50, text: 'Secara keseluruhan pertandingan, seberapa mampukah Anda mempertahankan kualitas, arah, kontrol, dan kekuatan tembakan di bawah tekanan rasa lelah?', hint: '1=Kualitas anjlok · 7=Tetap tajam sampai akhir' },
    ]
  }
];

const TIERS = [
  { min: 1.0, max: 2.5, name: 'Pemula – Menengah Bawah',
    desc: 'Belum stabil secara mekanik, sering membuat kesalahan sendiri, tidak nyaman bermanuver taktis. Pertandingan sering ditentukan oleh siapa yang tidak memasukkan bola ke net.' },
  { min: 3.0, max: 3.5, name: 'Menengah USTA Rata-rata',
    desc: 'Anda sudah mulai konsisten di reli tempo sedang. Footwork membaik, mampu bersaing dalam grup rekreasional dan menggunakan beberapa taktik ganda.' },
  { min: 4.0, max: 4.5, name: 'Mahir / Varsity / Top Klub',
    desc: 'Anda memiliki keandalan kontrol, kedalaman (depth), bisa membedakan forced/unforced error, servis pertama andal, serta punya perencanaan poin yang bagus.' },
  { min: 5.0, max: 7.0, name: 'Eks-Atlet / Elit Nasional',
    desc: 'Antisipasi, mentalitas, senjata andalan (weapon), dan persentase pukulan di luar kendali orang biasa. Sangat stabil meski tertekan.' },
];

/* ---------- STATE ---------- */
const STORAGE_KEY = 'courtiq.answers.v1';
let answers = loadAnswers();
let currentSectionIdx = 0;
let radarChart = null;

function loadAnswers() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw);
  } catch (e) { return {}; }
}
function saveAnswers() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(answers)); } catch (e) {}
}

/* ---------- NAVIGATION ---------- */
function goToScreen(name) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById('screen-' + name).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function startQuestionnaire() {
  goToScreen('quiz');
  currentSectionIdx = 0;
  renderTabs();
  renderSection();
}

/* ---------- RENDER ---------- */
function renderTabs() {
  const container = document.getElementById('section-tabs');
  container.innerHTML = '';
  SECTIONS.forEach((s, idx) => {
    const tab = document.createElement('button');
    tab.className = 'section-tab';
    tab.textContent = `${idx + 1}. ${s.title.split(':')[1].trim().split('&')[0].trim()}`;
    if (idx === currentSectionIdx) tab.classList.add('active');
    if (isSectionComplete(idx)) tab.classList.add('completed');
    tab.onclick = () => { currentSectionIdx = idx; renderSection(); renderTabs(); };
    container.appendChild(tab);
  });
}

function isSectionComplete(idx) {
  return SECTIONS[idx].questions.every(q => answers[q.n] !== undefined);
}

function renderSection() {
  const section = SECTIONS[currentSectionIdx];
  document.getElementById('section-title').textContent = section.title;
  document.getElementById('section-desc').textContent = section.desc;
  const list = document.getElementById('questions-list');
  list.innerHTML = '';
  section.questions.forEach(q => {
    const val = answers[q.n] !== undefined ? answers[q.n] : 4.0;
    const div = document.createElement('div');
    div.className = 'question';
    div.innerHTML = `
      <div>
        <span class="question-num">${q.n}</span>
        <span class="question-text">${q.text}</span>
      </div>
      <div class="question-hint">💡 ${q.hint}</div>
      <div class="slider-wrap">
        <input type="range" min="1" max="7" step="0.5" value="${val}"
               id="q-${q.n}" oninput="updateAnswer(${q.n}, this.value)">
        <span class="slider-value" id="val-${q.n}">${parseFloat(val).toFixed(1)}</span>
      </div>
    `;
    list.appendChild(div);
  });
  document.getElementById('btn-prev').disabled = currentSectionIdx === 0;
  const isLast = currentSectionIdx === SECTIONS.length - 1;
  document.getElementById('btn-next').textContent = isLast ? 'Lihat Hasil →' : 'Bagian Berikutnya →';
  updateProgress();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateAnswer(qNum, val) {
  answers[qNum] = parseFloat(val);
  document.getElementById('val-' + qNum).textContent = parseFloat(val).toFixed(1);
  saveAnswers();
  updateProgress();
  renderTabs();
}

function updateProgress() {
  const filled = Object.keys(answers).length;
  const pct = (filled / 50) * 100;
  document.getElementById('progress-fill').style.width = pct + '%';
  document.getElementById('progress-text').textContent = `Bagian ${currentSectionIdx + 1} dari 6`;
  document.getElementById('progress-count').textContent = `${filled} / 50`;
}

function nextSection() {
  if (currentSectionIdx < SECTIONS.length - 1) {
    currentSectionIdx++;
    renderSection();
    renderTabs();
  } else {
    if (Object.keys(answers).length < 50) {
      const missing = 50 - Object.keys(answers).length;
      if (!confirm(`Anda belum mengisi ${missing} pertanyaan. Tetap lihat hasil? (Pertanyaan kosong akan dihitung sebagai 4.0)`)) return;
    }
    showResult();
  }
}
function prevSection() {
  if (currentSectionIdx > 0) {
    currentSectionIdx--;
    renderSection();
    renderTabs();
  }
}

/* ---------- KALKULATOR + REALITY CHECK ---------- */
function calculateRating() {
  const fillEmpty = (n) => answers[n] !== undefined ? answers[n] : 4.0;

  let technicalSum = 0;
  for (let n = 6; n <= 50; n++) technicalSum += fillEmpty(n);
  const technicalAvg = technicalSum / 45;

  const q1 = fillEmpty(1), q2 = fillEmpty(2), q3 = fillEmpty(3);

  let final = technicalAvg;
  let realityType = 'neutral';
  let realityNote = '';
  let realityFormula = '';

  // ATURAN A: Pemotongan jika kalah telak vs 3.5 resmi
  if (q2 <= 2.0 && technicalAvg >= 3.5) {
    final = Math.min(final, 3.0);
    realityType = 'cut';
    realityNote = '⚠️ <strong>Rating dipotong ke 3.0.</strong> Self-assessment teknik Anda menunjukkan ' +
      technicalAvg.toFixed(2) + ', namun jawaban Q2 menunjukkan Anda <em>kalah telak</em> melawan pemain 3.5 yang sudah tervalidasi. Sesuai aturan margin 0.5 poin, level maksimum Anda adalah 3.0.';
    realityFormula = `Aturan A diterapkan: Q2 ≤ 2.0 (kalah telak) AND avg teknik ≥ 3.5 → cap = 3.0`;
  }
  // ATURAN B: Konfirmasi karena ada bukti kompetisi formal kuat
  else if (q1 >= 4.0 && technicalAvg >= 3.5) {
    realityType = 'confirmed';
    realityNote = '✅ <strong>Rating dikonfirmasi valid.</strong> Anda memiliki bukti sejarah kompetisi formal (Q1 ≥ 4.0 = tim sekolah/varsity/universitas/pro) yang mendukung self-assessment teknik Anda.';
    realityFormula = `Aturan B diterapkan: Q1 ≥ 4.0 (sejarah kompetisi formal) AND avg teknik ≥ 3.5 → rating valid`;
  }
  // ATURAN C: Pembatasan jika tidak ada sejarah formal sama sekali
  else if (q1 <= 2.0 && technicalAvg > 4.5) {
    final = Math.min(final, 4.5);
    realityType = 'cut';
    realityNote = '⚠️ <strong>Rating dibatasi ke 4.5.</strong> Tanpa sejarah kompetisi formal (Q1 ≤ 2.0), batas atas rating organik adalah 4.5 — sebagus apa pun teknik pukulan Anda di latihan. Bermainlah di turnamen resmi untuk membuktikannya.';
    realityFormula = `Aturan C diterapkan: Q1 ≤ 2.0 (tanpa kompetisi formal) AND avg teknik > 4.5 → cap = 4.5`;
  }
  // ATURAN D: Kalibrasi via Q3 (kompetitif vs 4.0)
  else if (q3 <= 1.5 && technicalAvg >= 4.0) {
    final = Math.min(final, 3.5);
    realityType = 'cut';
    realityNote = '⚠️ <strong>Rating dipotong ke 3.5.</strong> Anda menilai diri sendiri di level mahir (' +
      technicalAvg.toFixed(2) + '), tetapi jawaban Q3 menunjukkan Anda <em>tidak kompetitif sama sekali</em> melawan pemain 4.0 tervalidasi.';
    realityFormula = `Aturan D diterapkan: Q3 ≤ 1.5 (hancur vs 4.0) AND avg teknik ≥ 4.0 → cap = 3.5`;
  }
  // Default: neutral
  else {
    realityNote = 'ℹ️ Tidak ada koreksi yang diterapkan. Rating Anda adalah hasil murni dari rata-rata 45 pertanyaan teknis & mental (Bagian 2-6).';
    realityFormula = `Tidak ada aturan Reality Check yang aktif. Rating final = rata-rata teknik`;
  }

  // Clamp dan bulatkan ke 0.5 terdekat
  final = Math.max(1.0, Math.min(7.0, final));
  final = Math.round(final * 2) / 2;

  // Hitung rata-rata per bagian
  const sectionAvgs = SECTIONS.map(s => {
    const sum = s.questions.reduce((acc, q) => acc + fillEmpty(q.n), 0);
    return { id: s.id, title: s.title, avg: sum / s.questions.length };
  });

  return { final, technicalAvg, q1, q2, q3, realityType, realityNote, realityFormula, sectionAvgs };
}

function getTier(rating) {
  return TIERS.find(t => rating >= t.min && rating <= t.max) || TIERS[0];
}

/* ---------- RENDER RESULT ---------- */
function showResult() {
  goToScreen('result');
  const r = calculateRating();
  document.getElementById('result-number').textContent = r.final.toFixed(1);
  const tier = getTier(r.final);
  document.getElementById('result-tier').textContent = tier.name;
  document.getElementById('result-tier-desc').textContent = tier.desc;

  // Reality check card
  const realityCard = document.getElementById('reality-card');
  realityCard.classList.remove('confirmed', 'cut');
  if (r.realityType === 'confirmed') realityCard.classList.add('confirmed');
  if (r.realityType === 'cut') realityCard.classList.add('cut');
  document.getElementById('reality-note').innerHTML = r.realityNote +
    `<br><br><small><strong>Rata-rata teknik (Q6–Q50):</strong> ${r.technicalAvg.toFixed(2)} · ` +
    `<strong>Q1 (level kompetisi):</strong> ${r.q1.toFixed(1)} · ` +
    `<strong>Q2 (vs 3.5):</strong> ${r.q2.toFixed(1)} · ` +
    `<strong>Q3 (vs 4.0):</strong> ${r.q3.toFixed(1)}</small>`;
  document.getElementById('reality-formula').textContent = r.realityFormula;

  renderRadar(r.sectionAvgs);
  renderBreakdown(r.sectionAvgs);
  renderRecommendations(r.sectionAvgs);
  renderAllAnswers();
}

function renderRadar(sectionAvgs) {
  const ctx = document.getElementById('radar-chart').getContext('2d');
  if (radarChart) radarChart.destroy();
  radarChart = new Chart(ctx, {
    type: 'radar',
    data: {
      labels: ['1. Kompetisi', '2. Mental', '3. Taktik', '4. Groundstroke', '5. Servis', '6. Net & Voli'],
      datasets: [{
        label: 'Rating per Bagian',
        data: sectionAvgs.map(s => s.avg),
        backgroundColor: 'rgba(46, 125, 58, 0.2)',
        borderColor: '#2E7D3A',
        borderWidth: 2,
        pointBackgroundColor: '#D4E84F',
        pointBorderColor: '#2E7D3A',
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      scales: {
        r: {
          min: 1, max: 7,
          ticks: { stepSize: 1, backdropColor: 'transparent', color: '#4A5A52' },
          grid: { color: '#E2EBE5' },
          angleLines: { color: '#E2EBE5' },
          pointLabels: { font: { size: 12, weight: '600' }, color: '#1A2E20' }
        }
      },
      plugins: {
        legend: { display: false }
      }
    }
  });
}

function interpretSection(id, avg) {
  const v = avg.toFixed(1);
  const map = {
    kompetisi: avg < 3 ? 'Sejarah kompetisi terbatas — fokus ikut turnamen lokal dulu.' :
                avg < 4.5 ? 'Sudah ada pengalaman kompetitif — terus tingkatkan jam terbang.' :
                'Bukti sejarah kompetisi kuat.',
    mental: avg < 3 ? 'Mentalitas mudah goyah — latih routine pre-point dan breathing.' :
            avg < 4.5 ? 'Mental cukup baik di tempo normal — uji di tekanan tinggi.' :
            'Mental tahan banting, ini aset besar.',
    taktik: avg < 3 ? 'Permainan masih reaktif — mulai pelajari pola permainan.' :
            avg < 4.5 ? 'Sudah punya rencana, tinggal eksekusi konsisten.' :
            'Taktik level tinggi, bisa baca permainan.',
    groundstrokes: avg < 3 ? 'Groundstroke belum stabil — fokus konsistensi dulu, baru depth.' :
                   avg < 4.5 ? 'Groundstroke andal — kerjakan offensive shot.' :
                   'Groundstroke senjata utama.',
    servis: avg < 3 ? 'Servis masih lemah — Continental grip + pronasi adalah PR utama.' :
            avg < 4.5 ? 'Servis sudah kompetitif — tambah variasi placement.' :
            'Servis adalah weapon.',
    net: avg < 3 ? 'Net play minim — latih voli & approach untuk variasi.' :
         avg < 4.5 ? 'Net play berkembang — tambah touch (drop volley).' :
         'Net play matang.',
  };
  return map[id] + ` (rata-rata bagian: ${v})`;
}

function renderBreakdown(sectionAvgs) {
  const container = document.getElementById('section-breakdown');
  container.innerHTML = '';
  sectionAvgs.forEach((s, idx) => {
    const interp = interpretSection(s.id, s.avg);
    const row = document.createElement('div');
    row.className = 'section-row';
    row.innerHTML = `
      <strong>Bagian ${idx + 1}: ${SECTIONS[idx].title.split(':')[1].split('&')[0].trim()}</strong>
      <span class="avg">${s.avg.toFixed(2)}</span>
      <div class="interp">${interp}</div>
    `;
    container.appendChild(row);
  });
}

function renderRecommendations(sectionAvgs) {
  const sorted = [...sectionAvgs].sort((a, b) => a.avg - b.avg);
  const weakest = sorted.slice(0, 3);
  const recMap = {
    kompetisi: { icon: '🏆', title: 'Bangun Bukti Sejarah Kompetisi',
      desc: 'Daftar 1 turnamen lokal per bulan. Tanpa data pertandingan riil, rating teknik manapun sulit divalidasi.' },
    mental: { icon: '🧠', title: 'Latihan Mental & Rutinitas Antar-Poin',
      desc: 'Praktikkan breathing 4-7-8 antar poin, pre-serve routine konsisten, dan visualisasi sebelum match. 15 menit/hari cukup.' },
    taktik: { icon: '♟️', title: 'Pelajari Pola Permainan & Rekam Match',
      desc: 'Rekam 1 set Anda per minggu. Catat 3 pola: bagaimana lawan menyerang, kapan Anda kehilangan poin, apa winning pattern Anda.' },
    groundstrokes: { icon: '🎾', title: 'Drill Konsistensi & Depth',
      desc: 'Drill cross-court 100 bola dengan target di area 1m dari baseline. Ulangi 3 kali per sesi. Konsistensi >80% sebelum tambah pace.' },
    servis: { icon: '💥', title: 'Servis: Grip, Pronasi, Toss',
      desc: 'Continental grip wajib. Latih toss berdiri di garis baseline (target 30cm di depan kepala). 50 servis pertama dan 50 kedua tiap sesi.' },
    net: { icon: '🥅', title: 'Approach + Voli + Smash',
      desc: 'Tiap sesi alokasikan 15 menit khusus net play. Drill: pelatih feed groundstroke pendek → approach + voli → smash. Repetisi 3 set.' },
  };
  const container = document.getElementById('recommendations');
  container.innerHTML = '';
  weakest.forEach(s => {
    const r = recMap[s.id];
    const div = document.createElement('div');
    div.className = 'recommendation';
    div.innerHTML = `
      <div class="rec-icon">${r.icon}</div>
      <div class="rec-content">
        <strong>${r.title}</strong>
        <p>${r.desc}</p>
      </div>
    `;
    container.appendChild(div);
  });
}

function renderAllAnswers() {
  const container = document.getElementById('all-answers');
  container.innerHTML = '';
  for (let n = 1; n <= 50; n++) {
    const v = answers[n] !== undefined ? answers[n].toFixed(1) : '—';
    const div = document.createElement('div');
    div.innerHTML = `<span>Q${n}</span> <strong>${v}</strong>`;
    container.appendChild(div);
  }
}

/* ---------- ACTIONS ---------- */
function resetQuiz() {
  if (!confirm('Yakin ingin tes ulang? Semua jawaban akan dihapus.')) return;
  answers = {};
  currentSectionIdx = 0;
  saveAnswers();
  goToScreen('welcome');
}

function exportPDF() {
  const element = document.getElementById('result-content');
  const today = new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' });
  const r = calculateRating();
  const opts = {
    margin: 10,
    filename: `CourtIQ-Rating-${r.final.toFixed(1)}-${today.replace(/\s/g, '-')}.pdf`,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2, backgroundColor: '#ffffff' },
    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
    pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
  };
  // sembunyikan tombol
  document.querySelectorAll('.no-print').forEach(el => el.style.display = 'none');
  html2pdf().set(opts).from(element).save().then(() => {
    document.querySelectorAll('.no-print').forEach(el => el.style.display = '');
  });
}

function shareResult() {
  const r = calculateRating();
  const text = `Rating CourtIQ saya: ${r.final.toFixed(1)} (${getTier(r.final).name}). Cek punyamu di CourtIQ!`;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text + ' ' + window.location.href).then(() => {
      alert('✅ Hasil sudah disalin ke clipboard!');
    });
  } else {
    alert(text);
  }
}

/* ---------- INIT ---------- */
window.addEventListener('DOMContentLoaded', () => {
  // Jika sudah ada jawaban tersimpan, tawarkan resume
  if (Object.keys(answers).length > 0 && Object.keys(answers).length < 50) {
    setTimeout(() => {
      if (confirm(`Kami menemukan ${Object.keys(answers).length} jawaban yang Anda simpan sebelumnya. Lanjutkan dari yang tersimpan?`)) {
        startQuestionnaire();
      }
    }, 500);
  } else if (Object.keys(answers).length === 50) {
    setTimeout(() => {
      if (confirm('Anda sudah pernah menyelesaikan tes. Lihat hasil sebelumnya?')) {
        showResult();
      }
    }, 500);
  }
});
