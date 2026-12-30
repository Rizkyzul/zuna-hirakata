import { Volume2, Star } from 'lucide-react';
import { JapaneseBackdrop } from './JapaneseBackdrop.jsx';
import { VocabIllustration } from './VocabIllustration.jsx';

export function KanaStage({
  question,
  kanaFont = 'sans',
  feedbackStatus = null,
  onSpeak,
  isSpeaking = false,
  ttsSupported = true,
  isFavorite = false,
  onToggleFavorite,
}) {
  const fontClass = kanaFont === 'serif' ? 'font-kanaSerif' : 'font-kanaSans';
  const isPromptRomaji = question.type === 'sound-to-kana';
  const isWord = Boolean(question.target?.isWord);
  const glyphLen = question.glyph?.length || 1;
  const romajiLen = question.target?.romaji?.length || 1;
  const canFavorite = !isWord && Boolean(onToggleFavorite);

  const backdropTone =
    feedbackStatus === 'correct'
      ? 'correct'
      : feedbackStatus === 'wrong' || feedbackStatus === 'forgot'
      ? 'wrong'
      : 'default';

  const animClass =
    feedbackStatus === 'correct'
      ? 'animate-pop-in'
      : feedbackStatus === 'wrong' || feedbackStatus === 'retry'
      ? 'animate-shake-x'
      : '';

  const targetGlyphColor =
    feedbackStatus === 'correct'
      ? 'text-emerald-700 dark:text-emerald-300'
      : feedbackStatus === 'wrong' || feedbackStatus === 'forgot'
      ? 'text-rose-700 dark:text-rose-300'
      : 'text-sumi dark:text-slate-50';

  const glyphFontSize = isWord
    ? glyphLen >= 5
      ? 'clamp(2.15rem, 9.2vw, 3.85rem)'
      : glyphLen === 4
      ? 'clamp(2.5rem, 11vw, 4.5rem)'
      : glyphLen === 3
      ? 'clamp(3.05rem, 13vw, 5.25rem)'
      : 'clamp(3.8rem, 15.5vw, 6.5rem)'
    : undefined;

  const romajiFontSize = isWord
    ? romajiLen >= 8
      ? 'clamp(1.75rem, 7.2vw, 3.1rem)'
      : romajiLen >= 6
      ? 'clamp(2.1rem, 8.6vw, 3.6rem)'
      : 'clamp(2.5rem, 10.5vw, 4.25rem)'
    : 'clamp(4rem, 16vw, 7rem)';

  return (
    <div
      className={`kana-stage-box relative min-h-[14.5rem] sm:min-h-[17.5rem] w-full rounded-2xl border border-slate-200/70 dark:border-slate-800/80 flex flex-col items-center justify-center px-4 py-6 overflow-hidden ${animClass}`}
    >
      <JapaneseBackdrop tone={backdropTone} />

      {/* Tombol Bookmark/Favorit (pojok kiri atas untuk huruf tunggal) */}
      {canFavorite && (
        <button
          type="button"
          onClick={() => onToggleFavorite(question.target.id)}
          className={`absolute top-3 left-3 z-10 h-[38px] w-[38px] rounded-full border inline-flex items-center justify-center transition-all backdrop-blur-sm ${
            isFavorite
              ? 'bg-amber-50/95 dark:bg-amber-950/60 border-amber-300 dark:border-amber-700 text-amber-500'
              : 'bg-white/80 dark:bg-slate-900/70 border-slate-200/80 dark:border-slate-700 text-slate-400 hover:text-amber-500'
          }`}
          aria-pressed={isFavorite}
          aria-label={isFavorite ? 'Hapus dari favorit' : 'Tandai sebagai huruf favorit/sulit'}
          title={isFavorite ? 'Hapus dari favorit' : 'Tandai favorit'}
        >
          <Star className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} aria-hidden="true" />
        </button>
      )}

      {/* Instruksi ringkas untuk Mode 2 / Mode 3 / Kata / Frasa */}
      {(question.type === 'guess-script' || isPromptRomaji || isWord) && (
        <div className="relative z-10 mb-2 flex flex-wrap items-center justify-center gap-1.5 px-10">
          {question.target.ruleTag ? (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-white/88 dark:bg-slate-900/75 text-peach-text dark:text-vermilion-200 border border-peach-border/80 dark:border-vermilion-800/70">
              {question.target.ruleTag}
            </span>
          ) : isWord ? (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-white/85 dark:bg-slate-900/75 text-sumi-soft dark:text-slate-200 border border-slate-200/70 dark:border-slate-700">
              {question.target.meaning ? `Kata · ${glyphLen} huruf` : `Gabungan · ${glyphLen} huruf`}
            </span>
          ) : null}
          {(question.type === 'guess-script' || isPromptRomaji) && (
            <span className="inline-flex items-center px-3 py-0.5 rounded-full text-xs font-bold bg-white/85 dark:bg-slate-900/75 text-sumi-soft dark:text-slate-200 border border-slate-200/70 dark:border-slate-700">
              {question.type === 'guess-script'
                ? 'Tebak Jenis + Bunyi'
                : question.script === 'kata'
                ? 'Pilih KATAKANA yang benar'
                : 'Pilih HIRAGANA yang benar'}
            </span>
          )}
        </div>
      )}

      {/* Ilustrasi konteks kata/frasa */}
      {isWord && question.target?.meaning && (
        <div className="relative z-10 mb-2 flex items-center justify-center gap-2">
          <VocabIllustration
            item={{
              jp: question.glyph || question.target.hira,
              reading: question.target.hira,
              meaning: question.target.meaning,
            }}
            size="sm"
            hideMotif={isPromptRomaji && !feedbackStatus}
          />
          {feedbackStatus && (
            <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-white/90 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700 text-sumi dark:text-slate-100">
              {question.target.meaning}
            </span>
          )}
        </div>
      )}

      {/* Glyph utama */}
      <div className="relative z-10 flex items-center justify-center select-none -mt-1 sm:-mt-3 max-w-full">
        {isPromptRomaji ? (
          <span
            className={`font-extrabold uppercase tracking-tight text-center drop-shadow-[0_2px_10px_rgba(255,255,255,0.75)] dark:drop-shadow-none ${targetGlyphColor}`}
            style={{ fontSize: romajiFontSize, lineHeight: 1.08 }}
          >
            {question.target.romaji}
          </span>
        ) : (
          <span
            lang="ja"
            style={glyphFontSize ? { fontSize: glyphFontSize, lineHeight: 1.1 } : undefined}
            className={`${isWord ? '' : 'kana-display'} font-bold whitespace-nowrap drop-shadow-[0_2px_10px_rgba(255,255,255,0.75)] dark:drop-shadow-none ${fontClass} ${targetGlyphColor}`}
          >
            {question.glyph}
          </span>
        )}
      </div>

      {/* Tombol Dengarkan */}
      {ttsSupported && (
        <button
          type="button"
          onClick={onSpeak}
          className={`absolute top-3 right-3 z-10 min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition-all bg-white/85 dark:bg-slate-900/75 backdrop-blur-sm hover:bg-white dark:hover:bg-slate-800 ${
            isSpeaking
              ? 'border-vermilion-400 text-vermilion-600 dark:text-vermilion-300 shadow-sm'
              : 'border-slate-200/80 dark:border-slate-700 text-sumi-soft dark:text-slate-200'
          }`}
          aria-label={`Dengarkan pelafalan ${question.target.romaji}`}
        >
          <Volume2
            className={`w-4 h-4 ${isSpeaking ? 'animate-pulse text-vermilion-500' : ''}`}
            aria-hidden="true"
          />
          <span className="hidden sm:inline">{isSpeaking ? 'Memutar…' : 'Dengarkan'}</span>
        </button>
      )}
    </div>
  );
}
