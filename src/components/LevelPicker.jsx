import { Layers, Star, Sparkles } from 'lucide-react';
import {
  PHRASES_AND_RULES,
  getAvailableRows,
  getKanaPool,
  getLevelLabel,
  getWordsForPool,
} from '../data/kana.js';

export function LevelPicker({
  levelRow,
  levelMode,
  customRows = [],
  favorites = [],
  wordMode = 'mixed',
  script = 'hira',
  includeDakuten = false,
  includeYoon = false,
  kanaFont = 'sans',
  onChangeLevel,
  onChangeLevelMode,
  onChangeCustomRows,
  onChangeWordMode,
}) {
  const rows = getAvailableRows({ includeDakuten, includeYoon });
  const pool = getKanaPool({
    levelRow,
    levelMode,
    customRows,
    favorites,
    includeDakuten,
    includeYoon,
  });
  const words = getWordsForPool(pool);
  const label = getLevelLabel(pool, { levelMode, customRows, favorites });
  const selectedIndex = rows.indexOf(levelRow);
  const customSet = new Set(customRows || []);
  const fontClass = kanaFont === 'serif' ? 'font-kanaSerif' : 'font-kanaSans';

  const handleRowClick = (row) => {
    if (levelMode === 'custom' && onChangeCustomRows) {
      const next = new Set(customSet);
      if (next.has(row)) {
        if (next.size > 1) next.delete(row);
      } else {
        next.add(row);
      }
      onChangeCustomRows(rows.filter((r) => next.has(r)));
      return;
    }
    if (levelMode === 'twins' || levelMode === 'favorites') {
      onChangeLevelMode('cumulative');
    }
    onChangeLevel(row);
  };

  return (
    <div className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 shadow-soft dark:shadow-soft-dark p-4 sm:p-5 space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-sm font-bold text-sumi dark:text-slate-100">
            Pilih Level Huruf (A – N)
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {levelMode === 'cumulative'
              ? 'Berlatih dari baris pertama sampai baris yang dipilih.'
              : levelMode === 'single'
              ? 'Fokus berlatih pada satu baris yang dipilih.'
              : levelMode === 'custom'
              ? 'Centang bebas baris mana saja yang ingin dilatih.'
              : levelMode === 'twins'
              ? 'Paket khusus huruf yang paling sering tertukar (シ/ツ, ソ/ン, ぬ/め, dll).'
              : favorites.length > 0
              ? 'Berlatih huruf yang kamu tandai bintang sebagai favorit/sulit.'
              : 'Belum ada huruf favorit — tandai bintang pada kartu soal terlebih dahulu.'}
          </p>
        </div>
        <span
          className="inline-flex items-center px-3 py-1 rounded-full text-xs font-extrabold tracking-wide bg-peach-bg text-peach-text border border-peach-border dark:bg-vermilion-900/40 dark:text-vermilion-200 dark:border-vermilion-800/70"
          aria-label={`Level aktif ${label}`}
        >
          {label}
        </span>
      </div>

      {/* Paket instan: Huruf Kembar & Favorit */}
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() =>
            onChangeLevelMode(levelMode === 'twins' ? 'cumulative' : 'twins')
          }
          aria-pressed={levelMode === 'twins'}
          className={`min-h-[44px] px-3 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-all ${
            levelMode === 'twins'
              ? 'bg-vermilion-500 text-white border-vermilion-500 shadow-sm'
              : 'bg-slate-50 dark:bg-paper-darkElev text-sumi dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-vermilion-300'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Huruf Kembar</span>
        </button>

        <button
          type="button"
          disabled={favorites.length === 0 && levelMode !== 'favorites'}
          onClick={() =>
            onChangeLevelMode(levelMode === 'favorites' ? 'cumulative' : 'favorites')
          }
          aria-pressed={levelMode === 'favorites'}
          className={`min-h-[44px] px-3 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed ${
            levelMode === 'favorites'
              ? 'bg-amber-500 text-white border-amber-500 shadow-sm'
              : 'bg-slate-50 dark:bg-paper-darkElev text-sumi dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-amber-400'
          }`}
        >
          <Star
            className={`w-3.5 h-3.5 shrink-0 ${
              favorites.length > 0 && levelMode !== 'favorites' ? 'text-amber-500 fill-amber-500' : ''
            }`}
            aria-hidden="true"
          />
          <span>Favorit ({favorites.length})</span>
        </button>
      </div>

      {/* Mode: kumulatif vs hanya baris ini vs pilih bebas */}
      <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-paper-darkElev">
        {[
          { id: 'cumulative', label: 'Sampai baris' },
          { id: 'single', label: 'Hanya 1 baris' },
          { id: 'custom', label: 'Pilih bebas' },
        ].map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => onChangeLevelMode(m.id)}
            aria-pressed={levelMode === m.id}
            className={`min-h-[40px] px-2 rounded-lg text-[11px] sm:text-xs font-bold transition-all ${
              levelMode === m.id
                ? 'bg-white dark:bg-paper-darkCard text-sumi dark:text-slate-50 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-sumi dark:hover:text-slate-100'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {/* Grid chip baris */}
      <div className="grid grid-cols-4 sm:grid-cols-6 gap-2" role="group" aria-label="Baris kana">
        {rows.map((row, idx) => {
          const isSelected =
            levelMode === 'custom'
              ? customSet.has(row)
              : levelMode !== 'twins' && levelMode !== 'favorites' && row === levelRow;
          const isIncluded =
            levelMode === 'cumulative' && idx <= selectedIndex && selectedIndex !== -1;

          return (
            <button
              key={row}
              type="button"
              onClick={() => handleRowClick(row)}
              aria-pressed={isSelected}
              className={`min-h-[46px] px-2 rounded-xl text-xs sm:text-sm font-bold border transition-all ${
                isSelected
                  ? 'bg-vermilion-500 text-white border-vermilion-500 shadow-sm scale-[1.02]'
                  : isIncluded
                  ? 'bg-peach-bg text-peach-text border-peach-border dark:bg-vermilion-950/50 dark:text-vermilion-200 dark:border-vermilion-800/70'
                  : 'bg-slate-50 dark:bg-paper-darkElev text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:border-vermilion-300'
              }`}
            >
              {row}
            </button>
          );
        })}
      </div>

      {/* Bentuk Soal: 1 Huruf / Kata (2-4) / Frasa & Khusus / Campur */}
      {onChangeWordMode && (
        <div className="pt-3.5 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-sumi dark:text-slate-200">
              <Layers className="w-3.5 h-3.5 text-vermilion-500" aria-hidden="true" />
              <span>Bentuk Soal</span>
            </span>
            <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              {wordMode === 'phrase'
                ? `${PHRASES_AND_RULES.length} frasa & aturan`
                : `${words.length} kosakata tersedia`}
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-paper-darkElev">
            {[
              { id: 'single', label: '1 Huruf' },
              { id: 'word', label: 'Kata (2–4)' },
              { id: 'phrase', label: 'Frasa & Khusus' },
              { id: 'mixed', label: 'Campur' },
            ].map((opt) => {
              const active = wordMode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChangeWordMode(opt.id)}
                  aria-pressed={active}
                  className={`min-h-[40px] px-2 rounded-lg text-xs font-bold transition-all ${
                    active
                      ? 'bg-white dark:bg-paper-darkCard text-vermilion-600 dark:text-vermilion-300 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-sumi dark:hover:text-slate-100'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Pratinjau */}
      <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {wordMode === 'phrase'
              ? `Pratinjau Frasa & Aturan (${PHRASES_AND_RULES.length})`
              : wordMode === 'word'
              ? `Pratinjau Kata (${words.length})`
              : `Pratinjau Huruf (${pool.length})`}
          </span>
          <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            {script === 'both'
              ? 'Hiragana + Katakana'
              : script === 'kata'
              ? 'Katakana'
              : 'Hiragana'}
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto thin-scroll pr-1">
          {wordMode === 'phrase'
            ? PHRASES_AND_RULES.map((p) => (
                <span
                  key={p.id}
                  title={`${p.romaji.toUpperCase()} — ${p.meaning} (${p.ruleTag})`}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-paper-darkElev border border-slate-200/70 dark:border-slate-800 text-xs"
                >
                  <span className={`${fontClass} text-sm font-medium text-sumi dark:text-slate-100`}>
                    {script === 'kata' || (script === 'both' && p.preferredScript === 'kata')
                      ? p.kata
                      : p.hira}
                  </span>
                  <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase">
                    {p.romaji}
                  </span>
                </span>
              ))
            : wordMode === 'word' && words.length > 0
            ? words.map((w) => (
                <span
                  key={w.id}
                  title={`${w.romaji.toUpperCase()} — ${w.meaning}`}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-paper-darkElev border border-slate-200/70 dark:border-slate-800 text-xs"
                >
                  <span className={`${fontClass} text-sm font-medium text-sumi dark:text-slate-100`}>
                    {script === 'kata' ? w.kata : w.hira}
                  </span>
                  <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase">
                    {w.romaji}
                  </span>
                </span>
              ))
            : pool.map((item) => (
                <span
                  key={item.id}
                  title={`${item.romaji.toUpperCase()}${
                    item.alt?.length ? ` (${item.alt.join(', ')})` : ''
                  }`}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-50 dark:bg-paper-darkElev border border-slate-200/70 dark:border-slate-800 text-xs"
                >
                  <span className={`${fontClass} text-sm font-medium text-sumi dark:text-slate-100`}>
                    {script === 'kata'
                      ? item.kata
                      : script === 'both'
                      ? `${item.hira}${item.kata}`
                      : item.hira}
                  </span>
                  <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase">
                    {item.romaji}
                  </span>
                </span>
              ))}
        </div>
      </div>
    </div>
  );
}
