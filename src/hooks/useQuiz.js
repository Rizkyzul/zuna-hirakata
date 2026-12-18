import { useCallback, useEffect, useReducer, useRef } from 'react';
import { generateQuestion, generateSessionQuestions } from '../lib/questionGenerator.js';
import { matchAnswer } from '../lib/matcher.js';

const initialState = {
  phase: 'active', // 'active' | 'finished'
  questions: [],
  currentIndex: 0,
  targetCount: 20, // 0 = tanpa batas
  answeredCount: 0,
  correctCount: 0,
  wrongCount: 0,
  voiceCorrectCount: 0,
  wrongItems: [], // array of { kana, script, given, reason }
  attemptNumber: 1, // 1 atau 2 (coba lagi 1x)
  feedback: null, // null | { status: 'correct' | 'wrong' | 'retry' | 'forgot', message, given, matchType }
  scriptGuess: null, // null | 'hira' | 'kata' (untuk Mode 3)
  scriptGuessWrong: false,
  historyResults: [], // array of 'correct' | 'wrong' untuk progress bar bersegmen
  startedAt: Date.now(),
  finishedAt: null,
  statusMessage: '',
  statusTone: 'neutral', // 'neutral' | 'info' | 'success' | 'warning' | 'error'
  newlyUnlockedBadges: [],
  isWrongOnlySession: false,
  challengeMode: 'normal', // 'normal' | 'speed' | 'survival'
  timeLeft: 60,
  lives: 3,
};

function quizReducer(state, action) {
  switch (action.type) {
    case 'INIT_SESSION':
      return {
        ...initialState,
        questions: action.questions,
        targetCount: action.targetCount,
        startedAt: Date.now(),
        isWrongOnlySession: Boolean(action.isWrongOnlySession),
        challengeMode: action.challengeMode || 'normal',
        timeLeft: 60,
        lives: 3,
      };

    case 'TICK_TIMER': {
      if (state.phase !== 'active' || state.challengeMode !== 'speed') return state;
      const nextTime = Math.max(0, state.timeLeft - 1);
      if (nextTime === 0) {
        return {
          ...state,
          timeLeft: 0,
          phase: 'finished',
          finishedAt: Date.now(),
          feedback: null,
        };
      }
      return { ...state, timeLeft: nextTime };
    }

    case 'SET_STATUS':
      return {
        ...state,
        statusMessage: action.message,
        statusTone: action.tone || 'neutral',
      };

    case 'SET_SCRIPT_GUESS': {
      const current = state.questions[state.currentIndex];
      if (!current) return state;
      const isRight = action.guess === current.script;
      return {
        ...state,
        scriptGuess: action.guess,
        scriptGuessWrong: !isRight,
        statusMessage: isRight
          ? `Benar, ini ${action.guess === 'hira' ? 'Hiragana' : 'Katakana'}. Sekarang jawab bunyinya.`
          : `Sebenarnya ini ${current.script === 'hira' ? 'Hiragana' : 'Katakana'}. Sekarang jawab bunyinya.`,
        statusTone: isRight ? 'success' : 'warning',
      };
    }

    case 'ANSWER_CORRECT': {
      const nextCorrect = state.correctCount + 1;
      const nextAnswered = state.answeredCount + 1;
      const nextHistory = [...state.historyResults, 'correct'];
      return {
        ...state,
        correctCount: nextCorrect,
        answeredCount: nextAnswered,
        voiceCorrectCount: state.voiceCorrectCount + (action.usedVoice ? 1 : 0),
        historyResults: nextHistory,
        feedback: {
          status: 'correct',
          message: action.message,
          given: action.given,
          matchType: action.matchType,
        },
        statusMessage: action.statusMessage || 'Mantap! Jawaban benar.',
        statusTone: 'success',
      };
    }

    case 'ANSWER_RETRY':
      return {
        ...state,
        attemptNumber: 2,
        feedback: {
          status: 'retry',
          message: action.message,
          given: action.given,
        },
        statusMessage: 'Belum tepat. Kamu punya 1 kesempatan lagi.',
        statusTone: 'warning',
      };

    case 'ANSWER_WRONG': {
      const current = state.questions[state.currentIndex];
      const alreadyLogged = state.wrongItems.some((w) => w.kana.id === current.target.id);
      const nextWrongItems = alreadyLogged
        ? state.wrongItems
        : [
            ...state.wrongItems,
            {
              kana: current.target,
              script: current.script,
              given: action.given || '',
              reason: action.reason || 'wrong',
            },
          ];

      const nextLives =
        state.challengeMode === 'survival' ? Math.max(0, state.lives - 1) : state.lives;

      return {
        ...state,
        wrongCount: state.wrongCount + 1,
        answeredCount: state.answeredCount + 1,
        wrongItems: nextWrongItems,
        lives: nextLives,
        historyResults: [...state.historyResults, 'wrong'],
        feedback: {
          status: action.reason === 'forgot' ? 'forgot' : 'wrong',
          message: action.message,
          given: action.given || '',
        },
        statusMessage:
          action.reason === 'forgot'
            ? `Jawaban benar: "${current.target.romaji.toUpperCase()}"${
                current.target.meaning ? ` (${current.target.meaning})` : ''
              }. Dicatat untuk latihan ulang.`
            : `Belum tepat. Jawaban benar adalah "${current.target.romaji.toUpperCase()}".`,
        statusTone: 'error',
      };
    }

    case 'NEXT_QUESTION': {
      const isUnlimited = state.targetCount === 0;
      const nextIdx = state.currentIndex + 1;

      if (state.challengeMode === 'survival' && state.lives <= 0) {
        return {
          ...state,
          phase: 'finished',
          finishedAt: Date.now(),
          feedback: null,
          scriptGuess: null,
          scriptGuessWrong: false,
          attemptNumber: 1,
        };
      }

      if (!isUnlimited && nextIdx >= state.questions.length) {
        return {
          ...state,
          phase: 'finished',
          finishedAt: Date.now(),
          feedback: null,
          scriptGuess: null,
          scriptGuessWrong: false,
          attemptNumber: 1,
        };
      }

      const nextQuestions = action.extraQuestion
        ? [...state.questions, action.extraQuestion]
        : state.questions;

      return {
        ...state,
        questions: nextQuestions,
        currentIndex: nextIdx,
        attemptNumber: 1,
        feedback: null,
        scriptGuess: null,
        scriptGuessWrong: false,
        statusMessage: '',
        statusTone: 'neutral',
      };
    }

    case 'FINISH_NOW':
      return {
        ...state,
        phase: 'finished',
        finishedAt: Date.now(),
        feedback: null,
      };

    case 'SET_NEW_BADGES':
      return {
        ...state,
        newlyUnlockedBadges: action.badges || [],
      };

    default:
      return state;
  }
}

export function useQuiz({
  pool,
  mode,
  script,
  wordMode = 'single',
  challengeMode = 'normal',
  sessionLength,
  allowRetryOnce,
  speechLang,
  kanaStats,
  onRecordAnswer,
  onFinishSession,
  onCorrectSound,
  onWrongSound,
  onSpeakKana,
  levelLabel,
  levelRow,
}) {
  const [state, dispatch] = useReducer(quizReducer, initialState);
  const finishedReportedRef = useRef(false);
  const kanaStatsRef = useRef(kanaStats);

  useEffect(() => {
    kanaStatsRef.current = kanaStats;
  }, [kanaStats]);

  const getStatTargets = (target) =>
    target?.isWord && Array.isArray(target.charIds) ? target.charIds : target?.id;

  const formatMeaning = (target) => (target?.meaning ? ` — artinya "${target.meaning}"` : '');

  const startSession = useCallback(
    (customPool = null, customOptions = {}) => {
      const activePool = customPool && customPool.length > 0 ? customPool : pool;
      const activeChallenge = customOptions.challengeMode || challengeMode;
      const targetLen =
        activeChallenge === 'speed' || activeChallenge === 'survival'
          ? 0
          : customOptions.length !== undefined
          ? customOptions.length
          : sessionLength;
      const initialBatch = targetLen === 0 ? 20 : targetLen;
      const activeMode = customOptions.mode || mode;
      const activeScript = customOptions.script || script;
      const activeWordMode = customOptions.wordMode || wordMode;

      const questions = generateSessionQuestions({
        pool: activePool,
        count: initialBatch,
        mode: activeMode,
        script: activeScript,
        wordMode: activeWordMode,
        kanaStats: kanaStatsRef.current,
      });

      finishedReportedRef.current = false;
      dispatch({
        type: 'INIT_SESSION',
        questions,
        targetCount: targetLen,
        challengeMode: activeChallenge,
        isWrongOnlySession: Boolean(customOptions.isWrongOnlySession),
      });
    },
    [pool, mode, script, wordMode, challengeMode, sessionLength]
  );

  // Mulai ulang sesi saat konfigurasi berubah
  const configKey = `${pool.map((p) => p.id).join(',')}|${mode}|${script}|${wordMode}|${challengeMode}|${sessionLength}`;
  useEffect(() => {
    startSession();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [configKey]);

  // Countdown timer untuk mode Speed Drill (60 detik)
  useEffect(() => {
    if (state.phase !== 'active' || state.challengeMode !== 'speed') return undefined;
    const timer = window.setInterval(() => {
      dispatch({ type: 'TICK_TIMER' });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [state.phase, state.challengeMode]);

  // Simpan hasil sesi ketika selesai
  useEffect(() => {
    if (state.phase === 'finished' && !finishedReportedRef.current && state.answeredCount > 0) {
      finishedReportedRef.current = true;
      const durationMs = (state.finishedAt || Date.now()) - state.startedAt;
      const newBadges = onFinishSession?.({
        mode,
        script,
        challengeMode: state.challengeMode,
        levelLabel,
        levelRow,
        total: state.answeredCount,
        correct: state.correctCount,
        durationMs,
        wrongIds: state.wrongItems.map((w) => w.kana.id),
        voiceCorrect: state.voiceCorrectCount,
      });
      if (newBadges?.length) {
        dispatch({ type: 'SET_NEW_BADGES', badges: newBadges });
      }
    }
  }, [
    state.phase,
    state.answeredCount,
    state.correctCount,
    state.finishedAt,
    state.startedAt,
    state.wrongItems,
    state.voiceCorrectCount,
    mode,
    script,
    levelLabel,
    levelRow,
    onFinishSession,
  ]);

  const currentQuestion = state.questions[state.currentIndex] || null;

  const setStatus = useCallback((message, tone = 'info') => {
    dispatch({ type: 'SET_STATUS', message, tone });
  }, []);

  const submitScriptGuess = useCallback((guess) => {
    dispatch({ type: 'SET_SCRIPT_GUESS', guess });
  }, []);

  const submitRomajiAnswer = useCallback(
    (inputOrAlternatives, { usedVoice = false } = {}) => {
      if (!currentQuestion) return { matched: false };
      if (state.feedback && state.feedback.status !== 'retry') return { matched: false };

      const result = matchAnswer(inputOrAlternatives, currentQuestion.target, {
        allowHomophones: true,
        includeIdAliases: speechLang === 'id-ID',
      });

      const displayGiven = Array.isArray(inputOrAlternatives)
        ? inputOrAlternatives[0] || ''
        : inputOrAlternatives || '';

      if (result.matched) {
        onRecordAnswer?.(getStatTargets(currentQuestion.target), true, usedVoice);
        onCorrectSound?.();
        const extraNote =
          result.matchType === 'homophone'
            ? ` (terdengar "${result.matchedValue}")`
            : result.matchType === 'alt'
            ? ` (alternatif dari "${currentQuestion.target.romaji}")`
            : '';
        dispatch({
          type: 'ANSWER_CORRECT',
          given: displayGiven,
          matchType: result.matchType,
          usedVoice,
          message: `Benar! "${currentQuestion.target.romaji.toUpperCase()}"${formatMeaning(
            currentQuestion.target
          )}${extraNote}`,
          statusMessage: `Benar! Bunyi ${currentQuestion.glyph} adalah "${currentQuestion.target.romaji}".`,
        });
        return { matched: true };
      }

      // Salah
      if (allowRetryOnce && state.attemptNumber === 1) {
        onWrongSound?.();
        dispatch({
          type: 'ANSWER_RETRY',
          given: displayGiven,
          message: usedVoice
            ? `Terdengar "${displayGiven}". Coba sekali lagi!`
            : `"${displayGiven}" belum tepat. Coba sekali lagi!`,
        });
        return { matched: false, retry: true };
      }

      onRecordAnswer?.(getStatTargets(currentQuestion.target), false, usedVoice);
      onWrongSound?.();
      dispatch({
        type: 'ANSWER_WRONG',
        given: displayGiven,
        reason: 'wrong',
        message: `Jawaban benar: ${currentQuestion.target.romaji.toUpperCase()} (${currentQuestion.glyph})${formatMeaning(
          currentQuestion.target
        )}`,
      });
      return { matched: false, retry: false };
    },
    [
      currentQuestion,
      state.feedback,
      state.attemptNumber,
      speechLang,
      allowRetryOnce,
      onRecordAnswer,
      onCorrectSound,
      onWrongSound,
    ]
  );

  const submitChoiceAnswer = useCallback(
    (selectedKana) => {
      if (!currentQuestion || state.feedback) return;
      const isRight = selectedKana.id === currentQuestion.target.id;

      if (isRight) {
        onRecordAnswer?.(getStatTargets(currentQuestion.target), true, false);
        onCorrectSound?.();
        onSpeakKana?.(currentQuestion.target.hira);
        dispatch({
          type: 'ANSWER_CORRECT',
          given: currentQuestion.glyph,
          matchType: 'choice',
          usedVoice: false,
          message: `Tepat! ${currentQuestion.glyph} dibaca "${currentQuestion.target.romaji.toUpperCase()}"${formatMeaning(
            currentQuestion.target
          )}.`,
          statusMessage: `Benar! Kamu memilih ${currentQuestion.glyph} untuk "${currentQuestion.target.romaji}".`,
        });
      } else {
        onRecordAnswer?.(getStatTargets(currentQuestion.target), false, false);
        onWrongSound?.();
        onSpeakKana?.(currentQuestion.target.hira);
        dispatch({
          type: 'ANSWER_WRONG',
          given: currentQuestion.script === 'kata' ? selectedKana.kata : selectedKana.hira,
          reason: 'wrong',
          message: `Yang benar adalah ${currentQuestion.glyph} (${currentQuestion.target.romaji.toUpperCase()})${formatMeaning(
            currentQuestion.target
          )}.`,
        });
      }
    },
    [currentQuestion, state.feedback, onRecordAnswer, onCorrectSound, onWrongSound, onSpeakKana]
  );

  const markForgot = useCallback(() => {
    if (!currentQuestion || (state.feedback && state.feedback.status !== 'retry')) return;
    onRecordAnswer?.(getStatTargets(currentQuestion.target), false, false);
    onSpeakKana?.(currentQuestion.target.hira);
    dispatch({
      type: 'ANSWER_WRONG',
      given: '',
      reason: 'forgot',
      message: `Jawabannya: ${currentQuestion.target.romaji.toUpperCase()} (${currentQuestion.glyph})${formatMeaning(
        currentQuestion.target
      )}`,
    });
  }, [currentQuestion, state.feedback, onRecordAnswer, onSpeakKana]);

  const nextQuestion = useCallback(() => {
    if (state.targetCount === 0 && state.currentIndex + 1 >= state.questions.length) {
      const extra = generateQuestion({
        pool,
        mode,
        script,
        wordMode,
        kanaStats: kanaStatsRef.current,
        previousKanaId: currentQuestion?.target?.id || null,
        index: state.questions.length,
      });
      dispatch({ type: 'NEXT_QUESTION', extraQuestion: extra });
      return;
    }
    dispatch({ type: 'NEXT_QUESTION' });
  }, [
    state.targetCount,
    state.currentIndex,
    state.questions.length,
    pool,
    mode,
    script,
    wordMode,
    currentQuestion,
  ]);

  const finishUnlimited = useCallback(() => {
    if (state.answeredCount > 0) {
      dispatch({ type: 'FINISH_NOW' });
    }
  }, [state.answeredCount]);

  return {
    state,
    currentQuestion,
    startSession,
    setStatus,
    submitScriptGuess,
    submitRomajiAnswer,
    submitChoiceAnswer,
    markForgot,
    nextQuestion,
    finishUnlimited,
  };
}
