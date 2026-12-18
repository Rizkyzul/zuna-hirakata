# Panduan Kontribusi — zuna HiraKata

Terima kasih sudah tertarik berkontribusi pada **zuna HiraKata**! Kontribusi dalam bentuk perbaikan bug, penambahan kosakata/frasa, perluasan daftar homofon suara, maupun penyempurnaan aksesibilitas sangat diterima.

## Alur Kontribusi

1. Fork repositori ini dan buat branch baru:
   ```bash
   git checkout -b feat/nama-fitur
   ```
2. Pasang dependensi dan jalankan server pengembangan:
   ```bash
   npm install
   npm run dev
   ```
3. Lakukan perubahan kode yang rapi dan konsisten dengan struktur folder `src/`.
4. Pastikan seluruh unit test dan build produksi lolos sebelum mengirim Pull Request:
   ```bash
   npm test
   npm run build
   ```
5. Buat Pull Request dengan deskripsi singkat mengenai perubahan yang dilakukan.

## Menambah Kosakata, Frasa, atau Homofon

- **Kosakata (`2–4` huruf):** Tambahkan entri `makeWord([...charIds], 'arti bahasa Indonesia', preferredScript?)` pada `KANA_WORDS` di `src/data/kana.js`. Variasi ejaan romaji alternatif (`shi`/`si`, `chi`/`ti`, `tsu`/`tu`, `fu`/`hu`, dll.) dibangkitkan secara otomatis.
- **Frasa & aturan bacaan khusus:** Tambahkan entri pada `PHRASES_AND_RULES` di `src/data/kana.js` lengkap dengan `ruleTag` dan `ruleNote`.
- **Toleransi homofon suara (`ja-JP`):** Tambahkan pasangan `'kanji': 'romaji'` pada `JA_HOMOPHONES` di `src/data/kana.js`.

## Standar Kualitas

- Bebas error/warning di console browser.
- Tidak ada horizontal scroll di lebar layar `320px` hingga `1440px`.
- Menjaga kontras WCAG AA pada mode terang maupun gelap serta label ARIA untuk aksesibilitas.
- Tambahkan atau perbarui unit test Vitest saat mengubah logika di `src/lib/`.
