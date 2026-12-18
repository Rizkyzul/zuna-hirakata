import { BASIC_KANA } from '../data/kana.js';

export function getTodayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getDateKeyOffset(daysAgo = 0) {
  const dt = new Date();
  dt.setDate(dt.getDate() - daysAgo);
  return getTodayKey(dt);
}

/**
 * Perbarui statistik Leitner untuk satu huruf setelah dijawab.
 */
export function updateKanaStat(prevStat, isCorrect, nowIso = new Date().toISOString()) {
  const prev = prevStat || {
    correct: 0,
    wrong: 0,
    streak: 0,
    bestStreak: 0,
    lastPracticed: null,
    box: 0,
  };

  if (isCorrect) {
    const nextStreak = (prev.streak || 0) + 1;
    const nextBox = Math.min(5, (prev.box || 0) + 1);
    return {
      correct: (prev.correct || 0) + 1,
      wrong: prev.wrong || 0,
      streak: nextStreak,
      bestStreak: Math.max(prev.bestStreak || 0, nextStreak),
      lastPracticed: nowIso,
      box: nextBox,
    };
  }

  return {
    correct: prev.correct || 0,
    wrong: (prev.wrong || 0) + 1,
    streak: 0,
    bestStreak: prev.bestStreak || 0,
    lastPracticed: nowIso,
    box: Math.max(0, (prev.box || 0) - 1),
  };
}

/**
 * Perbarui streak harian berdasarkan tanggal hari ini (YYYY-MM-DD).
 */
export function updateDailyStreak(prevStreakObj, todayKey = getTodayKey()) {
  const prev = prevStreakObj || { current: 0, best: 0, lastDate: null };
  if (prev.lastDate === todayKey) {
    return prev;
  }

  const yesterdayKey = getDateKeyOffset(1);
  const nextCurrent = prev.lastDate === yesterdayKey ? (prev.current || 0) + 1 : 1;

  return {
    current: nextCurrent,
    best: Math.max(prev.best || 0, nextCurrent),
    lastDate: todayKey,
  };
}

/**
 * Definisi badge pencapaian zuna HiraKata.
 */
export const BADGE_DEFINITIONS = [
  {
    id: 'first-session',
    title: 'Langkah Pertama',
    description: 'Selesaikan sesi latihan pertama.',
    icon: 'sparkles',
    check: (data) => data.history.length >= 1,
  },
  {
    id: 'perfect-20',
    title: 'Sesi Sempurna 20/20',
    description: 'Raih akurasi 100% pada minimal 20 soal dalam satu sesi.',
    icon: 'crown',
    check: (data) => data.history.some((s) => s.total >= 20 && s.accuracy === 100),
  },
  {
    id: 'streak-3',
    title: 'Streak 3 Hari',
    description: 'Berlatih 3 hari berturut-turut.',
    icon: 'flame',
    check: (data) => (data.streak?.best || 0) >= 3,
  },
  {
    id: 'streak-7',
    title: 'Streak 7 Hari',
    description: 'Berlatih 7 hari berturut-turut tanpa putus.',
    icon: 'flame',
    check: (data) => (data.streak?.best || 0) >= 7,
  },
  {
    id: 'row-a-master',
    title: 'Baris A Master',
    description: 'Kuasai seluruh huruf A, I, U, E, O (box ≥ 3).',
    icon: 'award',
    check: (data) => isRowMastered(data.kanaStats, 'A', 3),
  },
  {
    id: 'row-ka-master',
    title: 'Baris KA Master',
    description: 'Kuasai seluruh huruf KA, KI, KU, KE, KO (box ≥ 3).',
    icon: 'award',
    check: (data) => isRowMastered(data.kanaStats, 'KA', 3),
  },
  {
    id: 'row-sa-master',
    title: 'Baris SA Master',
    description: 'Kuasai seluruh huruf SA, SHI, SU, SE, SO (box ≥ 3).',
    icon: 'award',
    check: (data) => isRowMastered(data.kanaStats, 'SA', 3),
  },
  {
    id: 'row-ta-master',
    title: 'Baris TA Master',
    description: 'Kuasai seluruh huruf TA, CHI, TSU, TE, TO (box ≥ 3).',
    icon: 'award',
    check: (data) => isRowMastered(data.kanaStats, 'TA', 3),
  },
  {
    id: 'hiragana-master',
    title: 'Penguasa Hiragana',
    description: 'Kuasai minimal 40 dari 46 huruf dasar (box ≥ 3).',
    icon: 'trophy',
    check: (data) => countMastered(data.kanaStats, 3) >= 40,
  },
  {
    id: 'katakana-challenger',
    title: 'Penakluk Katakana',
    description: 'Selesaikan 3 sesi Tes Katakana dengan akurasi ≥ 80%.',
    icon: 'shield',
    check: (data) =>
      data.history.filter((s) => s.script === 'kata' && s.accuracy >= 80).length >= 3,
  },
  {
    id: 'voice-master',
    title: 'Suara Mantap',
    description: 'Jawab benar 20 soal menggunakan mikrofon.',
    icon: 'mic',
    check: (data) => (data.voiceCorrectTotal || 0) >= 20,
  },
  {
    id: 'century-correct',
    title: '100 Jawaban Benar',
    description: 'Kumpulkan total 100 jawaban benar lintas sesi.',
    icon: 'star',
    check: (data) => getTotalCorrect(data.kanaStats) >= 100,
  },
];

export function isRowMastered(kanaStats = {}, row, minBox = 3) {
  const rowItems = BASIC_KANA.filter((k) => k.row === row);
  if (rowItems.length === 0) return false;
  return rowItems.every((k) => (kanaStats[k.id]?.box || 0) >= minBox);
}

export function countMastered(kanaStats = {}, minBox = 3) {
  return BASIC_KANA.reduce(
    (sum, k) => sum + ((kanaStats[k.id]?.box || 0) >= minBox ? 1 : 0),
    0
  );
}

export function getTotalCorrect(kanaStats = {}) {
  return Object.values(kanaStats).reduce((sum, s) => sum + (s?.correct || 0), 0);
}

export function getTotalAttempts(kanaStats = {}) {
  return Object.values(kanaStats).reduce(
    (sum, s) => sum + (s?.correct || 0) + (s?.wrong || 0),
    0
  );
}

export function evaluateUnlockedBadges(data) {
  const unlocked = new Set(data.unlockedBadges || []);
  const newlyUnlocked = [];

  for (const badge of BADGE_DEFINITIONS) {
    if (!unlocked.has(badge.id) && badge.check(data)) {
      unlocked.add(badge.id);
      newlyUnlocked.push(badge);
    }
  }

  return {
    unlockedBadges: Array.from(unlocked),
    newlyUnlocked,
  };
}

/**
 * Bangun data grafik akurasi 14 hari terakhir.
 */
export function build14DayAccuracy(history = []) {
  const buckets = new Map();
  for (let i = 13; i >= 0; i -= 1) {
    const key = getDateKeyOffset(i);
    buckets.set(key, { date: key, correct: 0, total: 0, sessions: 0 });
  }

  for (const session of history) {
    if (!session?.date) continue;
    const key = getTodayKey(new Date(session.date));
    const bucket = buckets.get(key);
    if (bucket) {
      bucket.correct += session.correct || 0;
      bucket.total += session.total || 0;
      bucket.sessions += 1;
    }
  }

  return Array.from(buckets.values()).map((b) => ({
    ...b,
    accuracy: b.total > 0 ? Math.round((b.correct / b.total) * 100) : null,
  }));
}

export function formatDuration(ms = 0) {
  const totalSec = Math.max(0, Math.round(ms / 1000));
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  if (m === 0) return `${s} dtk`;
  return `${m} mnt ${String(s).padStart(2, '0')} dtk`;
}
