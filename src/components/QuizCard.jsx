import { useEffect, useState } from 'react';
import {
  RotateCcw,
  SkipForward,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Flag,
  Timer,
  Heart,
  PenLine,
  Lightbulb,
} from 'lucide-react';
import { ScriptTabs } from './ModeTabs.jsx';
import { KanaStage } from './KanaStage.jsx';
import { AnswerInput } from './AnswerInput.jsx';
import { VoiceButton } from './VoiceButton.jsx';
import { ChoiceGrid } from './ChoiceGrid.jsx';
import { StrokeCanvas } from './StrokeCanvas.jsx';

export function QuizCard({
  question,
  quizState,
  script,
  levelLabel,
  kanaFont,
  favorites = [],
  onToggleFavorite,
  onChangeScript,
  onSubmitRomaji,
  onSubmitChoice,
  onSubmitScriptGuess,
  onMarkForgot,
  onNext,
  onRequestRestart,
  onFinishUnlimited,
  onSpeak,
  isSpeaking,
  ttsSupported,
  voice,
  speechLang = 'ja-JP',
  onChangeSpeechLang,
}) {
  const [typedValue, setTypedValue] = useState('');
  const [selectedChoiceId, setSelectedChoiceId] = useState(null);
  const [showWritePad, setShowWritePad] = useState(false);

  useEffect(() => {
    setTypedValue('');
    setSelectedChoiceId(null);
    setShowWritePad(false);
  }, [question?.uid]);

  const {
    feedback,
    targetCount,
    currentIndex,
    correctCount,
    historyResults,
    scriptGuess,
    scriptGuessWrong,
    challengeMode,
    timeLeft,
    lives,
  } = quizState;
  const isUnlimited = targetCount === 0;
  const isFinalFeedback = Boolean(feedback && feedback.status !== 'retry');
  const needsScriptGuess = question.type === 'guess-script' && !scriptGuess;
  const isFavorite = !question.target?.isWord && favorites.includes(question.target?.id);

  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      const isTypingField = tag === 'input' || tag === 'textarea' || tag === 'select';

      if (e.key === 'Escape' && voice.isListening) {
        e.preventDefault();
        voice.abort(false);
        return;
      }

      if (isFinalFeedback && (e.key === 'ArrowRight' || (e.key === 'Enter' && !isTypingField))) {
        e.preventDefault();
        onNext();
        return;
      }

      if (e.key === 'ArrowRight' && !isTypingField && !isFinalFeedback) {
        e.preventDefault();
        onMarkForgot();
        return;
      }

      if (
        e.code === 'Space' &&
        !isTypingField &&
        question.type !== 'sound-to-kana' &&
        !needsScriptGuess &&
        !isFinalFeedback &&
        voice.isSupported
      ) {
        e.preventDefault();
        if (voice.isListening) {
          voice.abort(false);
        } else {
          voice.start();
        }
        return;
      }

      if (
        question.type === 'sound-to-kana' &&
        !isFinalFeedback &&
        ['1', '2', '3', '4'].includes(e.key)
      ) {
        const choice = question.choices?.[Number(e.key) - 1];
        if (choice) {
          e.preventDefault();
          setSelectedChoiceId(choice.id);
          onSubmitChoice(choice);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [voice, isFinalFeedback, question, needsScriptGuess, onNext, onMarkForgot, onSubmitChoice]);

  const handleRomajiSubmit = (val) => {
    if (voice.isListening) voice.abort(true);
    const res = onSubmitRomaji(val, { usedVoice: false });
    if (res?.retry) {
      setTypedValue('');
    }
  };

  const handleChoiceSelect = (item) => {
    setSelectedChoiceId(item.id);
    onSubmitChoice(item);
  };

  const totalSegments = isUnlimited ? Math.max(10, historyResults.length + 1) : targetCount;

  return (
    <section
      aria-label="Kartu soal latihan"
      className="w-full rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 shadow-soft dark:shadow-soft-dark p-4 sm:p-6"
    >
      {/* Header Kartu: Tabs + Level Badge + Tombol Ulang */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <ScriptTabs script={script} onChangeScript={onChangeScript} />

        <div className="flex items-center justify-between sm:justify-end gap-2">
          <span
            className="inline-flex items-center px-3 py-1 rounded-full text-xs font-extrabold tracking-wide bg-peach-bg text-peach-text border border-peach-border dark:bg-vermilion-900/40 dark:text-vermilion-200 dark:border-vermilion-800/70 whitespace-nowrap"
            aria-label={`Level ${levelLabel}`}
          >
            {levelLabel}
          </span>

          <button
            type="button"
            onClick={onRequestRestart}
            className="min-h-[38px] inline-flex items-center gap-1.5 px-2.5 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Ulangi sesi latihan"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Ulang</span>
          </button>
        </div>
      </div>

      {/* Info progres + penghitung benar / Timer Speed / Nyawa Survival */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-semibold">
        <span className="text-slate-600 dark:text-slate-300">
          {challengeMode === 'speed' ? (
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-extrabold ${
                timeLeft <= 10
                  ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300 animate-pulse'
                  : 'bg-sky-50 text-sky-700 dark:bg-sky-950/50 dark:text-sky-300'
              }`}
              aria-live="off"
            >
              <Timer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{timeLeft} dtk</span>
            </span>
          ) : challengeMode === 'survival' ? (
            <span className="inline-flex items-center gap-1" aria-label={`Sisa nyawa ${lives} dari 3`}>
              {[0, 1, 2].map((idx) => (
                <Heart
                  key={idx}
                  className={`w-4 h-4 transition-all ${
                    idx < lives
                      ? 'text-rose-500 fill-rose-500'
                      : 'text-slate-300 dark:text-slate-700'
                  }`}
                  aria-hidden="true"
                />
              ))}
              <span className="ml-1 text-xs font-bold text-slate-600 dark:text-slate-300">
                Soal {currentIndex + 1}
              </span>
            </span>
          ) : isUnlimited ? (
            <>
              Soal <strong className="text-sumi dark:text-slate-50">{currentIndex + 1}</strong> · Tanpa batas
            </>
          ) : (
            <>
              Soal <strong className="text-sumi dark:text-slate-50">{currentIndex + 1}</strong> dari{' '}
              <strong className="text-sumi dark:text-slate-50">{targetCount}</strong>
            </>
          )}
        </span>
        <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 font-bold">
          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
          <span>{correctCount} benar</span>
        </span>
      </div>

      {/* Progress bar bersegmen */}
      <div
        className="mt-2 flex gap-1 w-full"
        role="progressbar"
        aria-valuenow={Math.min(historyResults.length, totalSegments)}
        aria-valuemin={0}
        aria-valuemax={totalSegments}
        aria-label="Progres sesi latihan"
      >
        {Array.from({ length: Math.min(totalSegments, 25) }).map((_, i) => {
          const mapIdx = totalSegments > 25 ? Math.floor((i / 25) * totalSegments) : i;
          const res = historyResults[mapIdx];
          const isCurrent = mapIdx === currentIndex && !isFinalFeedback;
          return (
            <span
              key={i}
              className={`h-1.5 flex-1 rounded-full transition-colors ${
                res === 'correct'
                  ? 'bg-emerald-500'
                  : res === 'wrong'
                  ? 'bg-rose-500'
                  : isCurrent
                  ? 'bg-vermilion-500'
                  : 'bg-slate-200/90 dark:bg-slate-800'
              }`}
            />
          );
        })}
      </div>

      {/* Stage huruf kana dengan ilustrasi Jepang */}
      <div className="mt-4">
        <KanaStage
          question={question}
          kanaFont={kanaFont}
          feedbackStatus={feedback?.status || null}
          onSpeak={() => onSpeak(question.target.hira)}
          isSpeaking={isSpeaking}
          ttsSupported={ttsSupported}
          isFavorite={isFavorite}
          onToggleFavorite={onToggleFavorite}
        />
      </div>

      {/* Latihan menulis inline opsional untuk huruf tunggal (tidak membocorkan jawaban di Mode 2 sebelum dijawab) */}
      {!question.target?.isWord &&
        challengeMode === 'normal' &&
        (question.type !== 'sound-to-kana' || isFinalFeedback) && (
          <div className="mt-2.5 flex justify-end">
          <button
            type="button"
            onClick={() => setShowWritePad((v) => !v)}
            className={`min-h-[34px] px-3 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 border transition-colors ${
              showWritePad
                ? 'bg-peach-bg text-peach-text border-peach-border dark:bg-vermilion-900/40 dark:text-vermilion-200 dark:border-vermilion-800/70'
                : 'bg-slate-50 dark:bg-paper-darkElev text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-vermilion-300'
            }`}
          >
            <PenLine className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{showWritePad ? 'Tutup Kanvas Tulis' : 'Coba Tulis'}</span>
          </button>
        </div>
        )}

      {showWritePad && !question.target?.isWord && (
        <div className="mt-3 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-paper-darkElev/40 animate-slide-up">
          <StrokeCanvas
            kana={question.target}
            script={question.script}
            kanaFont={kanaFont}
            onSpeak={onSpeak}
            compact
          />
        </div>
      )}

      {/* Feedback Banner */}
      {feedback && (
        <div
          className={`mt-4 rounded-xl px-4 py-3 border flex items-start gap-2.5 text-sm font-semibold animate-slide-up ${
            feedback.status === 'correct'
              ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
              : feedback.status === 'retry'
              ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-200'
              : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200'
          }`}
        >
          {feedback.status === 'correct' ? (
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          ) : (
            <XCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          )}
          <div className="flex-1 min-w-0">
            <p>{feedback.message}</p>
            {feedback.status !== 'retry' && question.target.ruleNote && (
              <p className="text-xs font-medium opacity-90 mt-1 flex items-start gap-1.5">
                <Lightbulb className="w-3.5 h-3.5 shrink-0 text-amber-500 mt-0.5" aria-hidden="true" />
                <span>{question.target.ruleNote}</span>
              </p>
            )}
            {feedback.status !== 'correct' &&
              feedback.status !== 'retry' &&
              question.target.alt?.length > 0 && (
                <p className="text-xs font-medium opacity-85 mt-0.5">
                  Alternatif diterima: {question.target.alt.join(', ')}
                </p>
              )}
          </div>
        </div>
      )}

      {/* Area Interaksi */}
      <div className="mt-4 space-y-3">
        {question.type === 'sound-to-kana' ? (
          <>
            <ChoiceGrid
              choices={question.choices}
              script={question.script}
              targetId={question.target.id}
              selectedId={selectedChoiceId}
              feedback={isFinalFeedback ? feedback : null}
              kanaFont={kanaFont}
              onSelect={handleChoiceSelect}
            />
            {!isFinalFeedback && (
              <button
                type="button"
                onClick={onMarkForgot}
                className="w-full min-h-[48px] px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-paper-darkElev text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <SkipForward className="w-4 h-4" aria-hidden="true" />
                <span>Lupa</span>
              </button>
            )}
          </>
        ) : needsScriptGuess ? (
          <div className="space-y-2.5">
            <p className="text-center text-sm font-bold text-sumi dark:text-slate-200">
              Langkah 1: Huruf ini termasuk jenis apa?
            </p>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => onSubmitScriptGuess('hira')}
                className="min-h-[54px] rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-paper-darkElev hover:border-vermilion-500 hover:bg-peach-bg/50 dark:hover:bg-vermilion-950/30 font-bold text-sumi dark:text-slate-100 transition-all"
              >
                Hiragana
              </button>
              <button
                type="button"
                onClick={() => onSubmitScriptGuess('kata')}
                className="min-h-[54px] rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-paper-darkElev hover:border-vermilion-500 hover:bg-peach-bg/50 dark:hover:bg-vermilion-950/30 font-bold text-sumi dark:text-slate-100 transition-all"
              >
                Katakana
              </button>
            </div>
          </div>
        ) : !isFinalFeedback ? (
          <>
            {question.type === 'guess-script' && scriptGuess && (
              <div className="flex items-center justify-center gap-2 text-xs font-bold">
                <span
                  className={`px-2.5 py-1 rounded-full ${
                    scriptGuessWrong
                      ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-200'
                      : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200'
                  }`}
                >
                  {scriptGuessWrong
                    ? `Ini ${question.script === 'hira' ? 'Hiragana' : 'Katakana'}`
                    : `✓ ${question.script === 'hira' ? 'Hiragana' : 'Katakana'}`}
                </span>
                <span className="text-slate-500 dark:text-slate-400">
                  Langkah 2: Sebut/ketik bunyinya
                </span>
              </div>
            )}

            <AnswerInput
              value={typedValue}
              onChange={setTypedValue}
              onSubmit={handleRomajiSubmit}
              disabled={isFinalFeedback}
            />

            {/* Tombol Suara + Lupa berdampingan seperti referensi di desktop, bertumpuk di mobile sempit */}
            <div className="flex flex-col sm:flex-row gap-2.5 pt-0.5">
              <div className="flex-1">
                <VoiceButton
                  isSupported={voice.isSupported}
                  isListening={voice.isListening}
                  liveTranscript={voice.liveTranscript}
                  disabled={isFinalFeedback}
                  onStart={() => {
                    voice.clearError();
                    voice.start();
                  }}
                  onStop={() => voice.stop()}
                  onCancel={() => voice.abort(false)}
                />
              </div>

              <button
                type="button"
                onClick={() => {
                  if (voice.isListening) voice.abort(true);
                  onMarkForgot();
                }}
                className="sm:w-32 min-h-[54px] px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-paper-darkElev text-sumi dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors shrink-0"
              >
                <SkipForward className="w-4 h-4 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                <span>Lupa</span>
              </button>
            </div>

            {/* Pilihan cepat bahasa pengenalan suara */}
            {voice.isSupported && onChangeSpeechLang && (
              <div className="flex flex-wrap items-center justify-center gap-2 pt-0.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                <span>Bahasa mic:</span>
                <div className="inline-flex p-0.5 rounded-lg bg-slate-100 dark:bg-paper-darkElev border border-slate-200/70 dark:border-slate-800">
                  {[
                    { id: 'ja-JP', label: 'Jepang (ja-JP)' },
                    { id: 'id-ID', label: 'Indonesia (id-ID)' },
                  ].map((opt) => {
                    const active = speechLang === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          if (voice.isListening) voice.abort(true);
                          onChangeSpeechLang(opt.id);
                        }}
                        aria-pressed={active}
                        className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition-colors ${
                          active
                            ? 'bg-white dark:bg-paper-darkCard text-vermilion-600 dark:text-vermilion-300 shadow-sm'
                            : 'text-slate-500 dark:text-slate-400 hover:text-sumi dark:hover:text-slate-200'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </>
        ) : null}

        {isFinalFeedback && (
          <button
            type="button"
            onClick={onNext}
            className="w-full min-h-[52px] px-6 rounded-xl bg-vermilion-500 hover:bg-vermilion-600 text-white font-bold text-base inline-flex items-center justify-center gap-2 shadow-md shadow-vermilion-500/20 transition-all"
          >
            <span>
              {!isUnlimited && currentIndex + 1 >= targetCount
                ? 'Lihat Hasil'
                : 'Soal Berikutnya'}
            </span>
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </button>
        )}

        {isUnlimited && !isFinalFeedback && quizState.answeredCount > 0 && (
          <button
            type="button"
            onClick={onFinishUnlimited}
            className="w-full min-h-[44px] px-4 rounded-xl border border-vermilion-200 dark:border-vermilion-800 text-vermilion-600 dark:text-vermilion-300 hover:bg-peach-bg/50 dark:hover:bg-vermilion-950/30 font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Flag className="w-4 h-4" aria-hidden="true" />
            <span>Selesai &amp; Lihat Skor</span>
          </button>
        )}
      </div>

      {/* Petunjuk shortcut keyboard (hanya desktop) */}
      <p className="hidden md:block mt-4 text-center text-[11px] font-medium text-slate-400 dark:text-slate-500">
        Pintasan: <kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">Enter</kbd> cek/lanjut ·{' '}
        <kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">Spasi</kbd> rekam ·{' '}
        <kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">Esc</kbd> batal ·{' '}
        <kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">→</kbd> lewati
      </p>
    </section>
  );
}
