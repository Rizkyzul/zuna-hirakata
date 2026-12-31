import { useCallback, useMemo, useRef, useState } from 'react';
import { SlidersHorizontal, Sparkles, Timer, Heart } from 'lucide-react';
import { getKanaPool, getLevelLabel } from '../data/kana.js';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition.js';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis.js';
import { useQuiz } from '../hooks/useQuiz.js';
import { playDing, playWrongTone } from '../lib/soundEffects.js';
import { QuizCard } from '../components/QuizCard.jsx';
import { ModeTabs } from '../components/ModeTabs.jsx';
import { ResultScreen } from '../components/ResultScreen.jsx';
import { Toast } from '../components/Toast.jsx';
import { ConfirmDialog } from '../components/ConfirmDialog.jsx';
import { LevelPicker } from '../components/LevelPicker.jsx';

export function Quiz({
  data,
  onUpdateSettings,
  onRecordAnswer,
  onToggleFavorite,
  onFinishSession,
}) {
  const { settings, favorites = [], speedBest = {} } = data;
  const [showRestartConfirm, setShowRestartConfirm] = useState(false);
  const [showLevelDrawer, setShowLevelDrawer] = useState(false);

  const pool = useMemo(
    () =>
      getKanaPool({
        levelRow: settings.levelRow,
        levelMode: settings.levelMode,
        customRows: settings.customRows,
        favorites,
        includeDakuten: settings.includeDakuten,
        includeYoon: settings.includeYoon,
      }),
    [
      settings.levelRow,
      settings.levelMode,
      settings.customRows,
      favorites,
      settings.includeDakuten,
      settings.includeYoon,
    ]
  );

  const levelLabel = useMemo(
    () =>
      getLevelLabel(pool, {
        levelMode: settings.levelMode,
        customRows: settings.customRows,
        favorites,
      }),
    [pool, settings.levelMode, settings.customRows, favorites]
  );

  const tts = useSpeechSynthesis({ rate: settings.speechRate });

  const handleCorrectSound = useCallback(() => {
    if (settings.soundEffects) playDing();
  }, [settings.soundEffects]);

  const handleWrongSound = useCallback(() => {
    if (settings.soundEffects) playWrongTone();
  }, [settings.soundEffects]);

  const quiz = useQuiz({
    pool,
    mode: settings.mode,
    script: settings.script,
    wordMode: settings.wordMode || 'mixed',
    challengeMode: settings.challengeMode || 'normal',
    sessionLength: settings.sessionLength,
    allowRetryOnce: settings.allowRetryOnce,
    speechLang: settings.speechLang,
    kanaStats: data.kanaStats,
    onRecordAnswer,
    onFinishSession,
    onCorrectSound: handleCorrectSound,
    onWrongSound: handleWrongSound,
    onSpeakKana: tts.speak,
    levelLabel,
    levelRow: settings.levelRow,
  });

  const submitRomajiRef = useRef(quiz.submitRomajiAnswer);
  submitRomajiRef.current = quiz.submitRomajiAnswer;
  const setStatusRef = useRef(quiz.setStatus);
  setStatusRef.current = quiz.setStatus;

  const voice = useSpeechRecognition({
    lang: settings.speechLang,
    onResult: (alts) => submitRomajiRef.current(alts, { usedVoice: true }),
    onStatus: (msg, tone) => setStatusRef.current(msg, tone),
  });

  const handlePracticeWrong = () => {
    const wrongPool = quiz.state.wrongItems.map((w) => w.kana);
    if (wrongPool.length === 0) return;
    const len = Math.max(wrongPool.length, Math.min(20, wrongPool.length * 2));
    quiz.startSession(wrongPool, {
      length: len,
      challengeMode: 'normal',
      isWrongOnlySession: true,
    });
    quiz.setStatus(`Fokus melatih ${wrongPool.length} item yang tadi salah.`, 'info');
  };

  const handleRestartConfirm = () => {
    voice.abort(true);
    setShowRestartConfirm(false);
    quiz.startSession();
    quiz.setStatus('Sesi baru dimulai. Semangat!', 'info');
  };

  return (
    <div className="mx-auto w-full max-w-[640px] space-y-3.5">
      {/* Bar mode latihan + tombol atur level cepat */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Mode Latihan
          </span>
          <button
            type="button"
            onClick={() => setShowLevelDrawer((v) => !v)}
            aria-expanded={showLevelDrawer}
            className="min-h-[36px] inline-flex items-center gap-1.5 px-3 rounded-full text-xs font-bold border border-peach-border bg-peach-bg text-peach-text dark:bg-vermilion-900/40 dark:text-vermilion-200 dark:border-vermilion-800/70 hover:brightness-95 transition-all"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{showLevelDrawer ? 'Tutup Level' : `Level: ${levelLabel}`}</span>
          </button>
        </div>

        <ModeTabs
          mode={settings.mode}
          onChangeMode={(mode) => {
            voice.abort(true);
            onUpdateSettings({ mode });
          }}
        />

        {/* Bar Mode Tantangan */}
        <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-paper-darkElev">
          {[
            { id: 'normal', label: 'Normal', icon: Sparkles },
            { id: 'speed', label: 'Speed 60dtk', icon: Timer },
            { id: 'survival', label: 'Survival 3 Nyawa', icon: Heart },
          ].map(({ id, label, icon: Icon }) => {
            const active = (settings.challengeMode || 'normal') === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  voice.abort(true);
                  onUpdateSettings({ challengeMode: id });
                }}
                aria-pressed={active}
                className={`min-h-[36px] px-2 rounded-lg text-[11px] font-bold inline-flex items-center justify-center gap-1.5 transition-all ${
                  active
                    ? 'bg-white dark:bg-paper-darkCard text-sumi dark:text-slate-50 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-sumi dark:hover:text-slate-100'
                }`}
              >
                <Icon
                  className={`w-3.5 h-3.5 shrink-0 ${
                    active && id === 'survival'
                      ? 'text-rose-500 fill-rose-500'
                      : active && id === 'speed'
                      ? 'text-sky-500'
                      : active
                      ? 'text-vermilion-500'
                      : ''
                  }`}
                  aria-hidden="true"
                />
                <span className="truncate">{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {showLevelDrawer && (
        <div className="animate-slide-up">
          <LevelPicker
            levelRow={settings.levelRow}
            levelMode={settings.levelMode}
            customRows={settings.customRows}
            favorites={favorites}
            wordMode={settings.wordMode || 'mixed'}
            script={settings.script}
            includeDakuten={settings.includeDakuten}
            includeYoon={settings.includeYoon}
            kanaFont={settings.kanaFont}
            onChangeLevel={(levelRow) => {
              voice.abort(true);
              onUpdateSettings({ levelRow });
            }}
            onChangeLevelMode={(levelMode) => {
              voice.abort(true);
              onUpdateSettings({ levelMode });
            }}
            onChangeCustomRows={(customRows) => {
              voice.abort(true);
              onUpdateSettings({ customRows });
            }}
            onChangeWordMode={(wordMode) => {
              voice.abort(true);
              onUpdateSettings({ wordMode });
            }}
          />
        </div>
      )}

      {/* Kartu Soal atau Layar Hasil */}
      {quiz.state.phase === 'finished' ? (
        <ResultScreen
          correctCount={quiz.state.correctCount}
          answeredCount={quiz.state.answeredCount}
          durationMs={(quiz.state.finishedAt || Date.now()) - quiz.state.startedAt}
          wrongItems={quiz.state.wrongItems}
          newlyUnlockedBadges={quiz.state.newlyUnlockedBadges}
          levelLabel={levelLabel}
          challengeMode={quiz.state.challengeMode}
          speedBest={speedBest[levelLabel] || null}
          kanaFont={settings.kanaFont}
          onPracticeWrong={handlePracticeWrong}
          onPlayAgain={() => {
            quiz.startSession();
            quiz.setStatus('Sesi baru dimulai!', 'info');
          }}
          onSpeak={tts.speak}
        />
      ) : quiz.currentQuestion ? (
        <QuizCard
          question={quiz.currentQuestion}
          quizState={quiz.state}
          script={settings.script}
          levelLabel={quiz.state.isWrongOnlySession ? 'ULANG SALAH' : levelLabel}
          kanaFont={settings.kanaFont}
          favorites={favorites}
          onToggleFavorite={onToggleFavorite}
          onChangeScript={(script) => {
            voice.abort(true);
            onUpdateSettings({ script });
          }}
          onSubmitRomaji={quiz.submitRomajiAnswer}
          onSubmitChoice={quiz.submitChoiceAnswer}
          onSubmitScriptGuess={quiz.submitScriptGuess}
          onMarkForgot={quiz.markForgot}
          onNext={() => {
            voice.abort(true);
            quiz.nextQuestion();
          }}
          onRequestRestart={() => setShowRestartConfirm(true)}
          onFinishUnlimited={() => {
            voice.abort(true);
            quiz.finishUnlimited();
          }}
          onSpeak={tts.speak}
          isSpeaking={tts.isSpeaking}
          ttsSupported={tts.isSupported}
          voice={voice}
          speechLang={settings.speechLang}
          onChangeSpeechLang={(speechLang) => onUpdateSettings({ speechLang })}
        />
      ) : null}

      {/* Pesan status aria-live di bawah kartu */}
      <Toast message={quiz.state.statusMessage} tone={quiz.state.statusTone} />

      <ConfirmDialog
        open={showRestartConfirm}
        title="Ulangi sesi latihan?"
        description="Progres soal pada sesi yang sedang berjalan akan dimulai ulang dari soal 1."
        confirmLabel="Ya, ulangi"
        onCancel={() => setShowRestartConfirm(false)}
        onConfirm={handleRestartConfirm}
      />
    </div>
  );
}
