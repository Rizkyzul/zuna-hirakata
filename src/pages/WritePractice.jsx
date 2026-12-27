import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Star, Sparkles, PlayCircle, PenTool } from 'lucide-react';
import { BASIC_KANA, TWIN_KANA_IDS } from '../data/kana.js';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis.js';
import { StrokeCanvas } from '../components/StrokeCanvas.jsx';
import { KanjiStrokeAnimator } from '../components/KanjiStrokeAnimator.jsx';

export function WritePractice({ data, onToggleFavorite }) {
  const { settings, favorites = [] } = data;
  const tts = useSpeechSynthesis({ rate: settings?.speechRate || 0.9 });
  const fontClass = settings?.kanaFont === 'serif' ? 'font-kanaSerif' : 'font-kanaSans';

  const [script, setScript] = useState(settings?.script === 'kata' ? 'kata' : 'hira');
  const [filterTwins, setFilterTwins] = useState(false);
  const [index, setIndex] = useState(0);
  const [viewMode, setViewMode] = useState('anim'); // anim | trace

  const list = useMemo(() => {
    if (filterTwins) {
      const set = new Set(TWIN_KANA_IDS);
      return BASIC_KANA.filter((k) => set.has(k.id));
    }
    return BASIC_KANA;
  }, [filterTwins]);

  const safeIndex = Math.min(index, Math.max(0, list.length - 1));
  const current = list[safeIndex] || BASIC_KANA[0];
  const isFav = favorites.includes(current.id);

  const handleToggleFilter = () => {
    setFilterTwins((v) => !v);
    setIndex(0);
  };

  const handlePrev = () => setIndex((i) => (i <= 0 ? list.length - 1 : i - 1));
  const handleNext = () => setIndex((i) => (i >= list.length - 1 ? 0 : i + 1));

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-sumi dark:text-slate-50">
            Latihan Menulis
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Ikuti panduan goresan dengan jari atau mouse untuk memperkuat ingatan bentuk huruf.
          </p>
        </div>
      </div>

      {/* Kartu Kanvas Utama */}
      <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 shadow-soft dark:shadow-soft-dark p-4 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          {/* Pilih Hiragana / Katakana */}
          <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-paper-darkElev border border-slate-200/70 dark:border-slate-800">
            {[
              { id: 'hira', label: 'Hiragana', sample: 'あ' },
              { id: 'kata', label: 'Katakana', sample: 'ア' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setScript(t.id)}
                className={`min-h-[38px] px-3 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition-all ${
                  script === t.id
                    ? 'bg-white dark:bg-paper-darkCard text-vermilion-600 dark:text-vermilion-300 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                <span className="font-kanaSans text-sm">{t.sample}</span>
                <span>{t.label}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleToggleFilter}
              aria-pressed={filterTwins}
              className={`min-h-[38px] px-3 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 transition-colors ${
                filterTwins
                  ? 'bg-vermilion-500 text-white border-vermilion-500'
                  : 'bg-slate-50 dark:bg-paper-darkElev text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Huruf Kembar</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleFavorite?.(current.id)}
              aria-pressed={isFav}
              className={`h-[38px] w-[38px] rounded-xl border inline-flex items-center justify-center transition-colors ${
                isFav
                  ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-300 dark:border-amber-700 text-amber-500'
                  : 'bg-slate-50 dark:bg-paper-darkElev border-slate-200 dark:border-slate-700 text-slate-400 hover:text-amber-500'
              }`}
              aria-label={isFav ? 'Hapus dari favorit' : 'Tandai favorit'}
            >
              <Star className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Info huruf aktif */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2">
            <span className="text-xl font-extrabold uppercase text-sumi dark:text-slate-50">
              {current.romaji}
            </span>
            {current.alt?.length > 0 && (
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                (alt: {current.alt.join(', ')})
              </span>
            )}
          </div>
          <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500">
            Huruf {safeIndex + 1} dari {list.length}
          </p>
        </div>

        {/* Toggle Animasi Goresan KanjiVG vs Kanvas Tulis */}
        <div className="grid grid-cols-2 p-1 rounded-xl bg-slate-100 dark:bg-[#192340] gap-1 text-xs font-bold">
          <button
            type="button"
            onClick={() => setViewMode('anim')}
            className={`py-2 rounded-lg inline-flex items-center justify-center gap-1.5 transition-all ${
              viewMode === 'anim'
                ? 'bg-white dark:bg-[#11182D] text-vermilion-600 dark:text-[#EF5A4E] shadow-sm'
                : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            <PlayCircle className="w-4 h-4" /> Animasi Goresan
          </button>
          <button
            type="button"
            onClick={() => setViewMode('trace')}
            className={`py-2 rounded-lg inline-flex items-center justify-center gap-1.5 transition-all ${
              viewMode === 'trace'
                ? 'bg-white dark:bg-[#11182D] text-vermilion-600 dark:text-[#EF5A4E] shadow-sm'
                : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            <PenTool className="w-4 h-4" /> Kanvas Menulis
          </button>
        </div>

        {/* Animasi KanjiVG atau Kanvas menulis */}
        {viewMode === 'anim' ? (
          <KanjiStrokeAnimator char={script === 'kata' ? current.kata : current.hira} size={260} />
        ) : (
          <StrokeCanvas
            kana={current}
            script={script}
            kanaFont={settings?.kanaFont}
            onSpeak={tts.speak}
          />
        )}

        {/* Navigasi Sebelumnya / Berikutnya */}
        <div className="flex items-center justify-between gap-3 pt-1">
          <button
            type="button"
            onClick={handlePrev}
            className="flex-1 min-h-[46px] px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-paper-darkElev hover:bg-slate-100 dark:hover:bg-slate-800 text-sm font-bold text-sumi dark:text-slate-100 inline-flex items-center justify-center gap-1.5 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            <span>Sebelumnya</span>
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="flex-1 min-h-[46px] px-4 rounded-xl bg-vermilion-500 hover:bg-vermilion-600 text-white text-sm font-bold inline-flex items-center justify-center gap-1.5 shadow-sm transition-colors"
          >
            <span>Berikutnya</span>
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Pilih huruf cepat */}
      <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 shadow-soft dark:shadow-soft-dark p-4">
        <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
          Pilih Huruf ({list.length})
        </h2>
        <div className="grid grid-cols-6 sm:grid-cols-9 gap-1.5">
          {list.map((item, i) => {
            const active = i === safeIndex;
            const fav = favorites.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setIndex(i)}
                className={`relative min-h-[46px] rounded-xl border flex flex-col items-center justify-center transition-all ${
                  active
                    ? 'bg-vermilion-500 text-white border-vermilion-500 shadow-sm'
                    : 'bg-slate-50 dark:bg-paper-darkElev text-sumi dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-vermilion-300'
                }`}
              >
                {fav && (
                  <Star
                    className={`absolute top-0.5 right-0.5 w-2.5 h-2.5 ${
                      active ? 'text-amber-200 fill-amber-200' : 'text-amber-500 fill-amber-500'
                    }`}
                    aria-hidden="true"
                  />
                )}
                <span lang="ja" className={`${fontClass} text-lg leading-none`}>
                  {script === 'kata' ? item.kata : item.hira}
                </span>
                <span className="text-[9px] font-bold uppercase opacity-75 mt-0.5">
                  {item.romaji}
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
