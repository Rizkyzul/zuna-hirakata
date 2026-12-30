import { useState } from 'react';
import { Mic, Volume2, Sparkles, Keyboard } from 'lucide-react';
import { BASIC_KANA, BASIC_ROWS, DAKUTEN_KANA, YOON_KANA } from '../data/kana.js';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis.js';
import { VocabIllustration } from '../components/VocabIllustration.jsx';

const SIMILAR_PAIRS = [
  {
    script: 'Katakana',
    items: [
      { char: 'シ', romaji: 'shi', tip: 'Garis pendek agak mendatar, goresan utama dari bawah naik ke kanan atas.' },
      { char: 'ツ', romaji: 'tsu', tip: 'Garis pendek agak vertikal, goresan utama turun dari kanan atas ke kiri bawah.' },
    ],
  },
  {
    script: 'Katakana',
    items: [
      { char: 'ソ', romaji: 'so', tip: 'Goresan pertama tegak, goresan kedua turun dari atas ke bawah.' },
      { char: 'ン', romaji: 'n', tip: 'Goresan pertama mendatar, goresan kedua naik dari kiri bawah ke kanan atas.' },
    ],
  },
  {
    script: 'Hiragana',
    items: [
      { char: 'ぬ', romaji: 'nu', tip: 'Berakhir dengan simpul kecil (loop) di kanan bawah seperti angka 2.' },
      { char: 'め', romaji: 'me', tip: 'Mirip ぬ tetapi ujungnya melengkung mulus tanpa simpul.' },
    ],
  },
  {
    script: 'Hiragana',
    items: [
      { char: 'ね', romaji: 'ne', tip: 'Berujung simpul kecil di kanan bawah.' },
      { char: 'れ', romaji: 're', tip: 'Berujung melengkung tajam ke kanan keluar.' },
      { char: 'わ', romaji: 'wa', tip: 'Berujung melengkung lebar ke bawah seperti lingkaran terbuka.' },
    ],
  },
  {
    script: 'Hiragana',
    items: [
      { char: 'さ', romaji: 'sa', tip: 'Hanya memiliki SATU garis horizontal di bagian atas.' },
      { char: 'き', romaji: 'ki', tip: 'Memiliki DUA garis horizontal paralel di bagian atas.' },
    ],
  },
];

export function Guide({ settings }) {
  const tts = useSpeechSynthesis({ rate: settings?.speechRate || 0.9 });
  const [chartTab, setChartTab] = useState('basic');
  const fontClass = settings?.kanaFont === 'serif' ? 'font-kanaSerif' : 'font-kanaSans';

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
          Panduan Belajar
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Tips memakai fitur suara, mengenal pasangan huruf yang mirip, dan tabel referensi kana interaktif.
        </p>
      </div>

      {/* Cara Kerja Suara & Ketik */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 p-5 shadow-soft dark:shadow-soft-dark">
          <div className="w-10 h-10 rounded-xl bg-peach-bg dark:bg-vermilion-900/40 text-vermilion-500 flex items-center justify-center mb-3">
            <Mic className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
            Menggunakan Jawaban Suara
          </h2>
          <ul className="mt-2.5 space-y-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed list-disc pl-5">
            <li>Tekan tombol merah <strong>Jawab dengan suara</strong> (atau <kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-xs">Spasi</kbd> di desktop).</li>
            <li>Secara default menggunakan <code>ja-JP</code> dan menerima homofon umum (mis. kanji <strong>蚊</strong> untuk <strong>ka</strong>).</li>
            <li>Bila kurang akurat di perangkatmu, ganti ke <code>id-ID</code> di menu <strong>Pengaturan</strong>.</li>
            <li>Bekerja optimal di Chrome, Edge, dan Safari. Di Firefox atau browser yang belum mendukung, mode ketik tetap berjalan penuh.</li>
          </ul>
        </section>

        <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 p-5 shadow-soft dark:shadow-soft-dark">
          <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-paper-darkElev text-slate-700 dark:text-slate-200 flex items-center justify-center mb-3">
            <Keyboard className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
            Romaji Alternatif yang Diterima
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Baik sistem Hepburn maupun Kunrei-shiki diterima otomatis saat mengetik atau berbicara:
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {[
              ['し / シ', 'shi / si'],
              ['ち / チ', 'chi / ti'],
              ['つ / ツ', 'tsu / tu'],
              ['ふ / フ', 'fu / hu'],
              ['を / ヲ', 'wo / o'],
              ['ん / ン', 'n / nn'],
            ].map(([kana, roma]) => (
              <span
                key={kana}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-paper-darkElev border border-slate-200 dark:border-slate-700 text-xs font-semibold"
              >
                <span className={`${fontClass} text-sm`}>{kana}</span>
                <span className="text-vermilion-600 dark:text-vermilion-300">{roma}</span>
              </span>
            ))}
          </div>
          <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
            Pintasan desktop: <strong>Enter</strong> cek/lanjut, <strong>Spasi</strong> rekam suara, <strong>Esc</strong> batal rekam, <strong>→</strong> lewati/lanjut.
          </p>
        </section>
      </div>

      {/* Huruf yang mirip bentuknya */}
      <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 p-5 shadow-soft dark:shadow-soft-dark">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-5 h-5 text-vermilion-500" aria-hidden="true" />
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
            Cara Membedakan Huruf yang Mirip
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {SIMILAR_PAIRS.map((group, idx) => (
            <div
              key={idx}
              className={`rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-paper-darkElev p-3.5 ${
                SIMILAR_PAIRS.length % 2 === 1 && idx === SIMILAR_PAIRS.length - 1
                  ? 'md:col-span-2'
                  : ''
              }`}
            >
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-peach-text dark:text-vermilion-300">
                {group.script}
              </span>
              <div className="mt-2 space-y-2.5">
                {group.items.map((it) => (
                  <div key={it.char} className="flex items-start gap-3">
                    <button
                      type="button"
                      onClick={() => tts.speak(it.char)}
                      className="w-12 h-12 shrink-0 rounded-xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-700 flex items-center justify-center hover:border-vermilion-400 transition-colors"
                      aria-label={`Dengarkan ${it.romaji}`}
                    >
                      <span lang="ja" className={`${fontClass} text-2xl text-slate-900 dark:text-slate-50`}>
                        {it.char}
                      </span>
                    </button>
                    <div className="min-w-0">
                      <div className="text-xs font-extrabold uppercase text-slate-900 dark:text-slate-100">
                        {it.romaji}
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-snug mt-0.5">
                        {it.tip}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Rencana 7 Hari Pemula */}
      <section className="rounded-2xl bg-white dark:bg-[#11182D] border border-slate-200/80 dark:border-[#27345A] p-5 shadow-soft dark:shadow-soft-dark">
        <div className="flex items-center gap-2 mb-3">
          <span className="hanko-seal w-6 h-6 rounded text-xs font-bold inline-flex items-center justify-center">七</span>
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
            Rencana 7 Hari Hafal Hiragana &amp; Katakana
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
          {[
            { d: 'Hari 1–2', t: 'Hiragana Vokal & Baris K–T', desc: 'Fokus baris あ, か, さ, た. Tonton animasi goresan lalu ketik 20 soal.' },
            { d: 'Hari 3–4', t: 'Hiragana N–W & ん', desc: 'Selesaikan な, は, ま, や, ら, わ. Latih pasangan ぬ/め dan ね/れ/わ.' },
            { d: 'Hari 5', t: 'Katakana Dasar & Kembar', desc: 'Hafalkan katakana kata serapan. Bedakan シ/ツ dan ソ/ン.' },
            { d: 'Hari 6–7', t: 'Dakuten, Yoon & Speed 60dtk', desc: 'Aktifkan が/ぱ & きゃ, targetkan 25+ benar di Speed 60dtk → lanjut zuna JFT!' },
          ].map((s) => (
            <div key={s.d} className="rounded-xl bg-slate-50 dark:bg-[#192340] border border-slate-200/80 dark:border-[#27345A] p-3.5 space-y-1">
              <span className="inline-block px-2 py-0.5 rounded bg-[#C9352B]/15 text-[#C9352B] dark:text-[#FFB3A8] font-extrabold text-[10.5px]">
                {s.d}
              </span>
              <div className="font-extrabold text-slate-900 dark:text-white">{s.t}</div>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contoh Kata Dakuten & Yoon dengan Audio */}
      <section className="rounded-2xl bg-white dark:bg-[#11182D] border border-slate-200/80 dark:border-[#27345A] p-5 shadow-soft dark:shadow-soft-dark space-y-3">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
            Contoh Kata Dakuten (が/ぱ) &amp; Yoon (きゃ/しょ)
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Ketuk kartu kata untuk langsung mendengar pengucapan aslinya.
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {[
            { jp: 'がくせい', roma: 'gakusei', id: 'pelajar' },
            { jp: 'でんわ', roma: 'denwa', id: 'telepon' },
            { jp: 'ぱん / パン', roma: 'pan', id: 'roti' },
            { jp: 'ばす / バス', roma: 'basu', id: 'bus' },
            { jp: 'きょう', roma: 'kyou', id: 'hari ini' },
            { jp: 'しゅくだい', roma: 'shukudai', id: 'PR / tugas' },
            { jp: 'おちゃ', roma: 'ocha', id: 'teh Jepang' },
            { jp: 'りょこう', roma: 'ryokou', id: 'wisata' },
          ].map((w) => (
            <button
              key={w.jp}
              type="button"
              onClick={() => tts.speak(w.jp.split('/')[0].trim())}
              className="rounded-xl bg-slate-50 dark:bg-[#192340] border border-slate-200/80 dark:border-[#27345A] hover:border-vermilion-400 p-3 text-left transition-colors flex items-center gap-2.5"
            >
              <VocabIllustration item={{ jp: w.jp, meaning: w.id }} size="sm" />
              <div className="min-w-0">
                <div className={`jp ${fontClass} text-base font-extrabold text-slate-900 dark:text-white truncate`}>
                  {w.jp}
                </div>
                <div className="text-[10.5px] font-bold text-vermilion-600 dark:text-rose-300">{w.roma}</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">{w.id}</div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Tabel Kana Interaktif */}
      <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 p-5 shadow-soft dark:shadow-soft-dark">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
              Tabel Kana Interaktif
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Ketuk huruf mana saja untuk mendengar pelafalannya.
            </p>
          </div>
          <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-paper-darkElev">
            {[
              { id: 'basic', label: 'Dasar (46)' },
              { id: 'dakuten', label: 'Dakuten (25)' },
              { id: 'yoon', label: 'Yoon (33)' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setChartTab(t.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                  chartTab === t.id
                    ? 'bg-white dark:bg-paper-darkCard text-slate-900 dark:text-slate-50 shadow-sm'
                    : 'text-slate-500'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {chartTab === 'basic' ? (
          <div className="space-y-2.5">
            {BASIC_ROWS.map((row) => {
              const items = BASIC_KANA.filter((k) => k.row === row);
              return (
                <div key={row} className="flex items-start gap-2">
                  <span className="w-9 shrink-0 pt-2.5 text-[11px] font-extrabold text-slate-400 dark:text-slate-500">
                    {row}
                  </span>
                  <div className="grid grid-cols-5 gap-1.5 sm:gap-2 flex-1">
                    {items.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => tts.speak(item.hira)}
                        className="group min-h-[64px] p-1.5 rounded-xl bg-slate-50 dark:bg-paper-darkElev border border-slate-200/80 dark:border-slate-800 hover:border-vermilion-400 hover:bg-peach-bg/40 dark:hover:bg-vermilion-950/30 flex flex-col items-center justify-center transition-all"
                        aria-label={`${item.romaji}, hiragana ${item.hira}, katakana ${item.kata}`}
                      >
                        <div className="flex items-baseline gap-1">
                          <span lang="ja" className={`${fontClass} text-lg sm:text-xl font-medium text-slate-900 dark:text-slate-50`}>
                            {item.hira}
                          </span>
                          <span lang="ja" className={`${fontClass} text-sm text-slate-500 dark:text-slate-400`}>
                            {item.kata}
                          </span>
                        </div>
                        <span className="mt-0.5 text-[10px] font-bold uppercase text-vermilion-600 dark:text-vermilion-300 inline-flex items-center gap-0.5">
                          {item.romaji}
                          <Volume2 className="w-2.5 h-2.5 opacity-100 md:opacity-0 md:group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity" aria-hidden="true" />
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
            {(chartTab === 'dakuten' ? DAKUTEN_KANA : YOON_KANA).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => tts.speak(item.hira)}
                className="min-h-[64px] p-2 rounded-xl bg-slate-50 dark:bg-paper-darkElev border border-slate-200/80 dark:border-slate-800 hover:border-vermilion-400 flex flex-col items-center justify-center transition-all"
                aria-label={`${item.romaji}, hiragana ${item.hira}, katakana ${item.kata}`}
              >
                <div className="flex items-baseline gap-1.5">
                  <span lang="ja" className={`${fontClass} text-lg font-medium text-slate-900 dark:text-slate-50`}>
                    {item.hira}
                  </span>
                  <span lang="ja" className={`${fontClass} text-sm text-slate-500 dark:text-slate-400`}>
                    {item.kata}
                  </span>
                </div>
                <span className="mt-0.5 text-[10px] font-bold uppercase text-vermilion-600 dark:text-vermilion-300">
                  {item.romaji}
                </span>
              </button>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
