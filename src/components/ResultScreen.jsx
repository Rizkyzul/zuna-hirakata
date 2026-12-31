import { Trophy, Clock, Target, RotateCcw, RefreshCw, Volume2, Sparkles, ExternalLink } from 'lucide-react';
import { formatDuration } from '../lib/scoring.js';
import { VocabIllustration } from './VocabIllustration.jsx';

export function ResultScreen({
  correctCount,
  answeredCount,
  durationMs,
  wrongItems = [],
  newlyUnlockedBadges = [],
  levelLabel,
  challengeMode = 'normal',
  speedBest = null,
  kanaFont = 'sans',
  onPracticeWrong,
  onPlayAgain,
  onSpeak,
}) {
  const accuracy = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;
  const fontClass = kanaFont === 'serif' ? 'font-kanaSerif' : 'font-kanaSans';

  const praise =
    challengeMode === 'speed'
      ? `Waktu habis! Kamu menjawab benar ${correctCount} soal dalam 60 detik.${
          speedBest ? ` Rekor terbaik: ${speedBest}.` : ''
        }`
      : challengeMode === 'survival'
      ? `Tantangan Survival selesai! Kamu bertahan melewati ${correctCount} jawaban benar.`
      : accuracy === 100
      ? 'Sempurna! Luar biasa!'
      : accuracy >= 85
      ? 'Hebat! Hampir sempurna.'
      : accuracy >= 65
      ? 'Bagus! Terus berlatih.'
      : 'Semangat! Ulangi huruf yang masih keliru.';

  return (
    <section
      aria-label="Hasil sesi latihan"
      className="w-full rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 shadow-soft dark:shadow-soft-dark p-5 sm:p-7 animate-pop-in"
    >
      <div className="text-center">
        <div className="mx-auto w-14 h-14 rounded-2xl bg-peach-bg dark:bg-vermilion-900/40 text-vermilion-500 flex items-center justify-center mb-3">
          <Trophy className="w-7 h-7" aria-hidden="true" />
        </div>
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-extrabold bg-peach-bg text-peach-text border border-peach-border dark:bg-vermilion-900/40 dark:text-vermilion-200 dark:border-vermilion-800/70">
          Level {levelLabel}
        </span>
        <h2 className="mt-2.5 text-2xl font-extrabold text-slate-900 dark:text-slate-50">
          Sesi Selesai!
        </h2>
        <p className="mt-1 text-sm font-medium text-slate-600 dark:text-slate-300">{praise}</p>
      </div>

      {/* KPI Ringkasan */}
      <div className="mt-6 grid grid-cols-3 gap-2.5 sm:gap-3">
        <div className="rounded-xl bg-slate-50 dark:bg-paper-darkElev border border-slate-200/70 dark:border-slate-800 p-3 text-center">
          <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
            Skor
          </div>
          <div className="mt-1 text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-50">
            {correctCount}/{answeredCount}
          </div>
        </div>
        <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/70 dark:border-emerald-900 p-3 text-center">
          <div className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-300 uppercase tracking-wide">
            <Target className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Akurasi</span>
          </div>
          <div className="mt-1 text-xl sm:text-2xl font-extrabold text-emerald-700 dark:text-emerald-300">
            {accuracy}%
          </div>
        </div>
        <div className="rounded-xl bg-slate-50 dark:bg-paper-darkElev border border-slate-200/70 dark:border-slate-800 p-3 text-center">
          <div className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Waktu</span>
          </div>
          <div className="mt-1 text-base sm:text-xl font-extrabold text-slate-900 dark:text-slate-50 leading-tight">
            {formatDuration(durationMs)}
          </div>
        </div>
      </div>

      {/* Badge baru yang terbuka */}
      {newlyUnlockedBadges.length > 0 && (
        <div className="mt-5 rounded-xl border border-amber-200 dark:border-amber-800/80 bg-amber-50/90 dark:bg-amber-950/30 p-3.5">
          <div className="flex items-center gap-1.5 text-xs font-extrabold text-amber-800 dark:text-amber-200 uppercase tracking-wide">
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <span>Badge Baru Terbuka!</span>
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {newlyUnlockedBadges.map((b) => (
              <span
                key={b.id}
                className="inline-flex items-center px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-amber-300/70 dark:border-amber-700 text-xs font-bold text-amber-900 dark:text-amber-100"
              >
                {b.title}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Daftar huruf yang salah */}
      {wrongItems.length > 0 && (
        <div className="mt-6">
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 mb-2.5">
            Huruf yang perlu diulang ({wrongItems.length})
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {wrongItems.map(({ kana, script }) => {
              const glyph = script === 'kata' ? kana.kata : kana.hira;
              return (
                <button
                  key={kana.id}
                  type="button"
                  onClick={() => onSpeak(kana.hira)}
                  className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200/80 dark:border-rose-900 hover:border-rose-400 transition-colors text-left"
                  aria-label={`Dengarkan ${kana.romaji}`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    {kana.isWord && kana.meaning && (
                      <VocabIllustration item={{ jp: glyph, reading: kana.hira, meaning: kana.meaning }} size="sm" />
                    )}
                    <span lang="ja" className={`${fontClass} ${kana.isWord ? 'text-lg' : 'text-2xl'} font-medium text-rose-800 dark:text-rose-200 whitespace-nowrap`}>
                      {glyph}
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-extrabold uppercase text-slate-900 dark:text-slate-100 truncate">
                        {kana.romaji}
                      </div>
                      {kana.meaning ? (
                        <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                          {kana.meaning}
                        </div>
                      ) : kana.alt?.length > 0 ? (
                        <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                          alt: {kana.alt.join('/')}
                        </div>
                      ) : null}
                    </div>
                  </div>
                  <Volume2 className="w-4 h-4 text-rose-500 shrink-0" aria-hidden="true" />
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Aksi */}
      <div className="mt-6 flex flex-col sm:flex-row gap-2.5">
        {wrongItems.length > 0 && (
          <button
            type="button"
            onClick={onPracticeWrong}
            className="flex-1 min-h-[50px] px-4 rounded-xl border-2 border-vermilion-500 text-vermilion-600 dark:text-vermilion-300 hover:bg-peach-bg/60 dark:hover:bg-vermilion-950/40 font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
          >
            <RefreshCw className="w-4 h-4" aria-hidden="true" />
            <span>Latih huruf yang salah saja</span>
          </button>
        )}
        <button
          type="button"
          onClick={onPlayAgain}
          className="flex-1 min-h-[50px] px-4 rounded-xl bg-vermilion-500 hover:bg-vermilion-600 text-white font-bold text-sm inline-flex items-center justify-center gap-2 shadow-md shadow-vermilion-500/20 transition-colors"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span>Main lagi</span>
        </button>
      </div>

      {accuracy >= 80 && (
        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-center text-xs text-slate-500 dark:text-slate-400">
          Sudah lancar membaca kana? Lanjut belajar kalimat, audio &amp; SSW di{' '}
          <a
            href="https://zuna-jft.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-[#0F6B5B] dark:text-[#76C9BA] hover:underline inline-flex items-center gap-0.5"
          >
            zuna JFT <ExternalLink className="w-3 h-3" aria-hidden="true" />
          </a>
        </div>
      )}
    </section>
  );
}
