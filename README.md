# zuna HiraKata

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38BDF8?logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-D3402A)

Aplikasi web interaktif untuk menghafal **Hiragana** & **Katakana** dengan jawaban **suara** (Web Speech API) maupun **ketik**, dilengkapi latihan menulis urutan goresan, kosakata & frasa sehari-hari, tantangan waktu/nyawa, *spaced repetition* sederhana, dan target harian dengan pengingat notifikasi browser.

---

## Fitur Utama

### 1. Dataset Kana, Kata & Frasa
- **46 huruf *gojuuon* dasar** (`A, KA, SA, TA, NA, HA, MA, YA, RA, WA, N`) lengkap dengan romaji alternatif (`si`, `ti`, `tu`, `hu`, `wo`/`o`, `n`/`nn`).
- **Dataset opsional:** Dakuten/Handakuten (`GA, ZA, DA, BA, PA` — 25 huruf) dan Yoon (`KYA, SHA, CHA, …` — 33 bunyi majemuk).
- **Bentuk soal fleksibel:**
  - **1 Huruf** — fokus pengenalan satu kana.
  - **Kata (2–4 huruf)** — kosakata Jepang asli dengan arti bahasa Indonesia setelah menjawab.
  - **Frasa & Khusus** — sapaan sehari-hari (`おはよう`, `こんにちは`, `ありがとう`, `すみません`, `おいしい`, `おやすみ`), *sokuon* (`っ`/`ッ`), vokal panjang (`ー`/`おう`/`えい`), dan aturan partikel (`は→wa`, `へ→e`, `を→o`) lengkap dengan catatan penjelasan.
  - **Campur** — gabungan seimbang huruf, kata, dan frasa.

### 2. Pilihan Level & Aksara Fleksibel
- **Aksara:** `Hiragana`, `Katakana`, atau **`Gabungan` (`あア`)**.
- **Pemilihan level kustom:**
  - **Sampai baris** (kumulatif, mis. `A – TO`).
  - **Hanya 1 baris** (fokus satu baris, mis. `SA – SO`).
  - **Pilih bebas** (multi-select baris, mis. `KA · SA · RA`).
- **Paket instan:**
  - **Huruf Kembar** — khusus huruf rawan tertukar (`シ/ツ`, `ソ/ン`, `ぬ/め`, `ね/れ/わ`, `さ/き`, dll.).
  - **Favorit (`★`)** — tandai huruf sulit dari kartu soal, halaman Menulis, atau heatmap Pencapaian.

### 3. Mode Latihan & Tantangan
- **Huruf → Bunyi:** jawab romaji dengan suara atau ketik.
- **Bunyi → Huruf:** 4 pilihan dengan distraktor yang mirip bentuknya.
- **Tebak Jenis:** identifikasi Hiragana/Katakana lalu jawab bunyinya.
- **Campuran:** kombinasi acak ketiga mode.
- **Mode Tantangan:**
  - **Normal** (10 / 20 / 50 / tanpa batas).
  - **Speed 60dtk** — berpacu waktu dengan rekor tertinggi per level.
  - **Survival 3 Nyawa** — bertahan dengan 3 nyawa.

### 4. Latihan Menulis (Urutan Goresan)
- Halaman khusus **`/menulis`** dan tombol **`Coba Tulis`** inline pada kartu soal huruf tunggal (otomatis disembunyikan sebelum menjawab pada Mode 2 agar tidak membocorkan bentuk huruf).
- Kanvas sentuh/mouse dengan garis bantu *genkouyoushi*, panduan huruf tipis (bisa ditutup), penghitung goresan, **Undo**, **Hapus**, audio pelafalan, dan panduan urutan goresan 46 huruf dasar.

### 5. Suara & Pelafalan (Web Speech API)
- Pengenalan suara default **`ja-JP`** (`maxAlternatives: 5`) dengan normalisasi katakana → hiragana → romaji, dukungan *sokuon* (`っ`/`ッ`), tanda panjang (`ー`), dan toleransi homofon umum (mis. `蚊` → `ka`).
- Opsi bahasa **`id-ID`** di Pengaturan bila `ja-JP` kurang akurat di perangkat tertentu.
- *Text-to-Speech* Jepang (`speechSynthesis`) dengan kecepatan yang dapat diatur.
- Fallback otomatis ke mode ketik bila browser tidak mendukung pengenalan suara.

### 6. Target Harian, Progres & Pencapaian
- **Onboarding Target Harian Terkunci:** saat pertama kali membuka aplikasi, pengguna memilih target pribadi (`10`, `20`, `30`, `50`, atau angka kustom `5–200` soal/hari) yang kemudian dikunci untuk menjaga konsistensi.
- **Pengingat Motivasi Browser:** notifikasi browser berbasis Web Notifications API dengan pilihan jam pengingat (`08:00`–`21:00`) dan pengingat *in-app* bila target hari ini belum tuntas.
  > *Catatan:* Notifikasi berjalan saat tab aplikasi aktif atau di latar belakang; pengiriman push ketika browser tertutup sepenuhnya memerlukan server Web Push/VAPID eksternal.
- **Statistik & Spaced Repetition** (`localStorage` kunci `zuna-hirakata:v1`): bobot Leitner `0–5`, streak harian, 12 badge pencapaian, grafik akurasi 14 hari (SVG), heatmap 46 huruf, serta ekspor/impor progres JSON dan reset data.

### 7. Desain & Aksesibilitas
- Palet *cool mist / slate-indigo* & tinta *sumi* (`#1D2434`) dengan aksen vermilion lembut (`#D3402A`) dan ilustrasi SVG Gunung Fuji, danau, cemara, serta torii.
- Mode terang & gelap (`prefers-color-scheme` + toggle manual), pilihan font kana (`Noto Sans JP` / `Noto Serif JP`), `100dvh`, *safe-area inset*, `prefers-reduced-motion`, dan `aria-live`.
- Responsif mobile-first dari **`320px`** hingga **`1440px`** tanpa horizontal scroll.

---

## Pintasan Keyboard (Desktop)

| Tombol | Fungsi |
| :--- | :--- |
| `Enter` | Cek jawaban / lanjut ke soal berikutnya |
| `Spasi` | Mulai / hentikan rekaman suara (saat tidak mengetik di input) |
| `Esc` | Batalkan rekaman suara / tutup modal |
| `→` | Tandai lupa & tampilkan jawaban / lanjut ke soal berikutnya |
| `1` – `4` | Pilih opsi pada Mode 2 (Bunyi → Huruf) |

---

## Struktur Proyek

```text
src/
  data/
    kana.js                  # Dataset gojuuon, dakuten, yoon, kata, frasa, homofon, panduan goresan
  hooks/
    useSpeechRecognition.js  # Wrapper Web Speech API (STT)
    useSpeechSynthesis.js    # Wrapper SpeechSynthesis (TTS)
    useLocalStorage.js       # State global tersinkron ke localStorage & tema
    useQuiz.js               # State machine kuis (normal, speed 60dtk, survival 3 nyawa)
  lib/
    matcher.js               # Normalisasi & pencocokan jawaban (romaji, kana, homofon, sokuon)
    questionGenerator.js     # Spaced repetition, distraktor mirip, kata & frasa
    scoring.js               # Statistik Leitner, streak, badge, data grafik 14 hari
    storage.js               # Persistensi, migrasi skema, ekspor/impor JSON
    notifications.js         # Pengingat motivasi browser (Web Notifications API)
    soundEffects.js          # Efek suara ringan via Web Audio API
    matcher.test.js          # Unit test matcher (Vitest)
    questionGenerator.test.js# Unit test generator & level (Vitest)
  components/
    Header.jsx               # Navigasi atas (desktop) & bawah/bar (mobile)
    Logo.jsx                 # Logo ikon balon gelombang suara zuna HiraKata
    JapaneseBackdrop.jsx     # Ilustrasi SVG Gunung Fuji, danau, cemara & torii
    DailyGoalModal.jsx       # Modal penetapan Target Harian terkunci
    DailyGoalRing.jsx        # Cincin progres target harian (SVG)
    LevelPicker.jsx          # Chip baris A–N, Huruf Kembar, Favorit & Bentuk Soal
    ModeTabs.jsx             # Tab aksara (Hiragana/Katakana/Gabungan) & mode latihan
    QuizCard.jsx             # Kartu soal lengkap + timer/nyawa + kanvas tulis inline
    KanaStage.jsx            # Area tampilan kana/kata + tombol Favorit & Dengarkan
    AnswerInput.jsx          # Input romaji dengan tombol Cek inline
    VoiceButton.jsx          # Tombol rekam suara dengan animasi gelombang
    ChoiceGrid.jsx           # Grid 4 pilihan untuk Mode 2
    StrokeCanvas.jsx         # Kanvas menulis genkouyoushi interaktif
    ResultScreen.jsx         # Ringkasan skor, rekor, kata salah & badge baru
    AchievementsPage.jsx     # KPI, grafik 14 hari, heatmap 46 huruf, badge & backup JSON
    SettingsPanel.jsx        # Drawer pengaturan tema, suara, target terkunci & pengingat
    Toast.jsx                # Pesan status aria-live
    ConfirmDialog.jsx        # Dialog konfirmasi ulang sesi / reset data
  pages/
    Home.jsx                 # Beranda, ring target harian & konfigurasi cepat
    Quiz.jsx                 # Halaman sesi latihan
    WritePractice.jsx        # Halaman latihan menulis urutan goresan (/menulis)
    Achievements.jsx         # Halaman pencapaian (/pencapaian)
    Guide.jsx                # Halaman panduan & tabel kana interaktif (/panduan)
  App.jsx
  main.jsx
  index.css
```

---

## Menjalankan Secara Lokal

### Prasyarat
- **Node.js** 18+ (disarankan LTS)
- **npm** 9+

### Instalasi & Pengembangan

```bash
# 1. Install dependensi
npm install

# 2. Jalankan server development
npm run dev
```

Buka URL yang ditampilkan di terminal (umumnya `http://localhost:5173`).

> **Catatan:** Fitur mikrofon (Web Speech API) memerlukan **`localhost`** atau **`HTTPS`**.

### Pengujian & Build Produksi

```bash
# Jalankan unit test (Vitest)
npm test

# Mode watch untuk pengujian
npm run test:watch

# Build produksi ke folder dist/
npm run build

# Pratinjau hasil build produksi
npm run preview
```

---

## Deploy

### Vercel
1. Push repositori ini ke GitHub/GitLab.
2. Impor proyek di [Vercel](https://vercel.com).
3. Konfigurasi otomatis:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. File `vercel.json` sudah disertakan untuk menangani SPA routing.

### Netlify
1. Push repositori ini ke GitHub/GitLab.
2. Buat site baru di [Netlify](https://www.netlify.com).
3. Gunakan pengaturan:
   - Build Command: `npm run build`
   - Publish Directory: `dist`
4. File `public/_redirects` sudah disertakan untuk menangani SPA routing.

---

## Kontribusi

Silakan baca [CONTRIBUTING.md](CONTRIBUTING.md) untuk panduan menambah kosakata, frasa, homofon suara, maupun mengajukan Pull Request.

## Lisensi

Proyek ini dirilis di bawah [Lisensi MIT](LICENSE).
