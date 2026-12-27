import { useState } from 'react';
import { Star, Volume2 } from 'lucide-react';
import { BASIC_KANA } from '../../data/kana.js';

function getHeatmapCellStyle(stat) {
  if (!stat || (stat.correct === 0 && stat.wrong === 0)) {
    return 'bg-slate-100 dark:bg-paper-darkElev text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-800';
  }
  const box = stat.box || 0;
  const total = (stat.correct || 0) + (stat.wrong || 0);
  const acc = total > 0 ? stat.correct / total : 0;
  if (box >= 4 || (box >= 3 && acc >= 0.8)) return 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 border-emerald-300 dark:border-emerald-800';
  if (box >= 2 || acc >= 0.55) return 'bg-amber-100 dark:bg-amber-950/50 text-amber-900 dark:text-amber-200 border-amber-300 dark:border-amber-800';
  return 'bg-rose-100 dark:bg-rose-950/60 text-rose-900 dark:text-rose-200 border-rose-300 dark:border-rose-800';
}

export function KanaHeatmap({ kanaStats, favorites, fontClass, selectedKana, setSelectedKana, onToggleFavorite, onSpeak }) {
  const [heatmapScript, setHeatmapScript] = useState('hira');
  const favSet = new Set(favorites || []);

  return (
    <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 p-4 sm:p-5 shadow-soft dark:shadow-soft-dark">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">Heatmap Penguasaan (46 Huruf)</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Ketuk huruf untuk melihat detail statistik &amp; dengarkan pelafalan.</p>
        </div>
        <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-paper-darkElev">
          {[{ id: 'hira', label: 'Hiragana' }, { id: 'kata', label: 'Katakana' }].map((t) => (
            <button key={t.id} type="button" onClick={() => setHeatmapScript(t.id)} className={`px-3 py-1.5 rounded-lg text-xs font-bold ${heatmapScript === t.id ? 'bg-white dark:bg-paper-darkCard text-slate-900 dark:text-slate-100 shadow-sm' : 'text-slate-500'}`}>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-3 text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-3">
        <span className="inline-flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-emerald-300 dark:bg-emerald-700" /> Dikuasai</span>
        <span className="inline-flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-amber-300 dark:bg-amber-700" /> Belajar</span>
        <span className="inline-flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-rose-300 dark:bg-rose-700" /> Lemah</span>
        <span className="inline-flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-slate-200 dark:bg-slate-700" /> Belum dilatih</span>
      </div>

      <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-1.5 sm:gap-2">
        {BASIC_KANA.map((item) => {
          const stat = kanaStats?.[item.id];
          const isSelected = selectedKana?.id === item.id;
          const isFav = favSet.has(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => { setSelectedKana(item); onSpeak?.(item.hira); }}
              className={`relative min-h-[52px] rounded-xl border flex flex-col items-center justify-center p-1 transition-all ${getHeatmapCellStyle(stat)} ${isSelected ? 'ring-2 ring-vermilion-500 scale-[1.03]' : ''}`}
              aria-label={`${item.romaji}: ${stat?.correct || 0} benar, ${stat?.wrong || 0} salah${isFav ? ', favorit' : ''}`}
            >
              {isFav && <Star className="absolute top-1 right-1 w-2.5 h-2.5 text-amber-500 fill-amber-500" aria-hidden="true" />}
              <span lang="ja" className={`${fontClass} text-lg font-medium leading-none`}>{heatmapScript === 'kata' ? item.kata : item.hira}</span>
              <span className="text-[10px] font-bold uppercase opacity-75 mt-1">{item.romaji}</span>
            </button>
          );
        })}
      </div>

      {selectedKana && (() => {
        const s = kanaStats?.[selectedKana.id] || { correct: 0, wrong: 0, box: 0 };
        const isFav = favSet.has(selectedKana.id);
        return (
          <div className="mt-4 rounded-xl bg-slate-50 dark:bg-paper-darkElev border border-slate-200 dark:border-slate-800 p-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span lang="ja" className={`${fontClass} text-3xl text-slate-900 dark:text-slate-50`}>{selectedKana.hira} / {selectedKana.kata}</span>
              <div>
                <div className="text-sm font-extrabold uppercase text-slate-900 dark:text-slate-50">{selectedKana.romaji}</div>
                <div className="text-xs text-slate-600 dark:text-slate-400">Benar: <strong>{s.correct}</strong> · Salah: <strong>{s.wrong}</strong> · Box: <strong>{s.box}/5</strong></div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {onToggleFavorite && (
                <button type="button" onClick={() => onToggleFavorite(selectedKana.id)} aria-pressed={isFav} className={`min-h-[40px] px-3 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 ${isFav ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-300 dark:border-amber-700 text-amber-700 dark:text-amber-300' : 'bg-white dark:bg-paper-darkCard border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'}`}>
                  <Star className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} aria-hidden="true" />
                  <span>{isFav ? 'Difavoritkan' : 'Favoritkan'}</span>
                </button>
              )}
              <button type="button" onClick={() => onSpeak?.(selectedKana.hira)} className="min-h-[40px] px-3 rounded-xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-700 text-xs font-bold inline-flex items-center gap-1.5">
                <Volume2 className="w-4 h-4 text-vermilion-500" aria-hidden="true" /><span>Dengarkan</span>
              </button>
            </div>
          </div>
        );
      })()}
    </section>
  );
}
