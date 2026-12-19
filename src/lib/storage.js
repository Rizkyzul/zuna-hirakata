import { updateKanaStat, updateDailyStreak, evaluateUnlockedBadges, getTodayKey } from './scoring.js';

export const STORAGE_KEY = 'zuna-hirakata:v1';
const LEGACY_STORAGE_KEY = 'kanasuara:v1';
export const SCHEMA_VERSION = 1;

export const DEFAULT_SETTINGS = {
  theme: 'system', // 'light' | 'dark' | 'system'
  speechLang: 'ja-JP', // 'ja-JP' | 'id-ID'
  speechRate: 0.9,
  kanaFont: 'sans', // 'sans' | 'serif'
  soundEffects: true,
  allowRetryOnce: true,
  sessionLength: 20, // 10 | 20 | 50 | 0 (tanpa batas)
  includeDakuten: false,
  includeYoon: false,
  levelRow: 'TA',
  levelMode: 'cumulative', // 'cumulative' | 'single' | 'custom' | 'twins' | 'favorites'
  customRows: ['A', 'KA'],
  wordMode: 'mixed', // 'single' | 'word' | 'phrase' | 'mixed'
  challengeMode: 'normal', // 'normal' | 'speed' | 'survival'
  dailyGoal: 20,
  dailyGoalLocked: false,
  notificationsEnabled: false,
  reminderHour: 19,
  lastReminderDate: null,
  script: 'hira', // 'hira' | 'kata' | 'both'
  mode: 'kana-to-sound', // 'kana-to-sound' | 'sound-to-kana' | 'guess-script' | 'mixed'
};

export function createInitialData() {
  return {
    version: SCHEMA_VERSION,
    settings: { ...DEFAULT_SETTINGS },
    kanaStats: {},
    history: [],
    bestRecords: {},
    speedBest: {}, // key: levelLabel -> best score in 60s
    favorites: [], // array of kana ids
    dailyProgress: { date: null, count: 0 },
    streak: { current: 0, best: 0, lastDate: null },
    voiceCorrectTotal: 0,
    unlockedBadges: [],
  };
}

/**
 * Migrasi skema data agar kompatibel dengan pembaruan versi di masa depan.
 */
export function migrateStorage(raw) {
  const base = createInitialData();
  if (!raw || typeof raw !== 'object') return base;

  // Placeholder migrasi jika nanti ada v0 tanpa field version
  const migrated = {
    ...base,
    ...raw,
    version: SCHEMA_VERSION,
    settings: {
      ...DEFAULT_SETTINGS,
      ...(raw.settings && typeof raw.settings === 'object' ? raw.settings : {}),
    },
    kanaStats: raw.kanaStats && typeof raw.kanaStats === 'object' ? raw.kanaStats : {},
    history: Array.isArray(raw.history) ? raw.history : [],
    bestRecords: raw.bestRecords && typeof raw.bestRecords === 'object' ? raw.bestRecords : {},
    speedBest: raw.speedBest && typeof raw.speedBest === 'object' ? raw.speedBest : {},
    favorites: Array.isArray(raw.favorites) ? raw.favorites : [],
    dailyProgress:
      raw.dailyProgress && typeof raw.dailyProgress === 'object'
        ? { date: null, count: 0, ...raw.dailyProgress }
        : base.dailyProgress,
    streak:
      raw.streak && typeof raw.streak === 'object'
        ? { current: 0, best: 0, lastDate: null, ...raw.streak }
        : base.streak,
    voiceCorrectTotal: typeof raw.voiceCorrectTotal === 'number' ? raw.voiceCorrectTotal : 0,
    unlockedBadges: Array.isArray(raw.unlockedBadges) ? raw.unlockedBadges : [],
  };

  return migrated;
}

export function loadStorage() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return createInitialData();
    }
    const text =
      window.localStorage.getItem(STORAGE_KEY) ||
      window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!text) return createInitialData();
    const parsed = JSON.parse(text);
    const migrated = migrateStorage(parsed);
    // Migrasikan otomatis kunci lama ke kunci baru agar progres pengguna tetap aman
    if (!window.localStorage.getItem(STORAGE_KEY)) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
      window.localStorage.removeItem(LEGACY_STORAGE_KEY);
    }
    return migrated;
  } catch {
    return createInitialData();
  }
}

export function saveStorage(data) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return { ok: false, error: 'localStorage tidak tersedia.' };
    }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return { ok: true, error: null };
  } catch (err) {
    return {
      ok: false,
      error:
        err?.name === 'QuotaExceededError'
          ? 'Penyimpanan browser penuh. Coba ekspor lalu reset riwayat lama.'
          : 'Tidak dapat menyimpan data ke localStorage.',
    };
  }
}

export function recordSessionResult(prevData, session) {
  const nowIso = new Date().toISOString();
  const accuracy = session.total > 0 ? Math.round((session.correct / session.total) * 100) : 0;

  const historyEntry = {
    id: `ses-${Date.now()}`,
    date: nowIso,
    mode: session.mode,
    script: session.script,
    levelLabel: session.levelLabel,
    levelRow: session.levelRow,
    total: session.total,
    correct: session.correct,
    accuracy,
    durationMs: session.durationMs || 0,
    wrongIds: session.wrongIds || [],
    voiceCorrect: session.voiceCorrect || 0,
  };

  const nextHistory = [historyEntry, ...(prevData.history || [])].slice(0, 100);

  const recordKey = `${session.levelLabel}::${session.mode}::${session.script}`;
  const prevBest = prevData.bestRecords?.[recordKey];
  const nextBestRecords = { ...(prevData.bestRecords || {}) };
  if (
    !prevBest ||
    accuracy > prevBest.accuracy ||
    (accuracy === prevBest.accuracy && session.correct > prevBest.correct)
  ) {
    nextBestRecords[recordKey] = {
      accuracy,
      correct: session.correct,
      total: session.total,
      durationMs: session.durationMs || 0,
      date: nowIso,
    };
  }

  const nextStreak = updateDailyStreak(prevData.streak, getTodayKey());
  const nextSpeedBest = { ...(prevData.speedBest || {}) };
  if (session.challengeMode === 'speed') {
    const key = session.levelLabel || 'default';
    if (!nextSpeedBest[key] || session.correct > nextSpeedBest[key]) {
      nextSpeedBest[key] = session.correct;
    }
  }

  const draft = {
    ...prevData,
    history: nextHistory,
    bestRecords: nextBestRecords,
    speedBest: nextSpeedBest,
    streak: nextStreak,
  };

  const { unlockedBadges, newlyUnlocked } = evaluateUnlockedBadges(draft);
  return {
    data: { ...draft, unlockedBadges },
    newlyUnlocked,
    historyEntry,
  };
}

export function applyAnswerStat(prevData, kanaIdOrIds, isCorrect, usedVoice = false) {
  const ids = Array.isArray(kanaIdOrIds)
    ? Array.from(new Set(kanaIdOrIds))
    : [kanaIdOrIds];
  const nextStats = { ...(prevData.kanaStats || {}) };
  for (const id of ids) {
    if (!id) continue;
    nextStats[id] = updateKanaStat(nextStats[id], isCorrect);
  }
  const todayKey = getTodayKey();
  const prevDaily = prevData.dailyProgress || { date: null, count: 0 };
  const nextDaily = {
    date: todayKey,
    count: prevDaily.date === todayKey ? (prevDaily.count || 0) + 1 : 1,
  };
  return {
    ...prevData,
    kanaStats: nextStats,
    dailyProgress: nextDaily,
    voiceCorrectTotal:
      isCorrect && usedVoice
        ? (prevData.voiceCorrectTotal || 0) + 1
        : prevData.voiceCorrectTotal || 0,
  };
}

export function toggleFavoriteKana(prevData, kanaId) {
  const current = new Set(prevData.favorites || []);
  if (current.has(kanaId)) {
    current.delete(kanaId);
  } else {
    current.add(kanaId);
  }
  return {
    ...prevData,
    favorites: Array.from(current),
  };
}

export function exportProgressJson(data) {
  return JSON.stringify(data, null, 2);
}

export function importProgressJson(jsonString) {
  const parsed = JSON.parse(jsonString);
  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Format file JSON tidak valid.');
  }
  return migrateStorage(parsed);
}

export function resetStorageData() {
  const fresh = createInitialData();
  saveStorage(fresh);
  return fresh;
}
