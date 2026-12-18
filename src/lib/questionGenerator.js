import {
  ALL_KANA,
  PHRASES_AND_RULES,
  SIMILAR_IDS_BY_SCRIPT,
  buildWordRomajiAlts,
  getWordsForPool,
} from '../data/kana.js';

/**
 * Hitung bobot spaced repetition (gaya Leitner sederhana) untuk tiap huruf atau kata.
 * Huruf yang belum pernah dilatih atau sering salah mendapat bobot lebih tinggi.
 */
export function getItemWeight(item, kanaStats = {}) {
  // Jika item adalah kata multi-kana, ambil rata-rata bobot huruf penyusunnya
  if (item.isWord && Array.isArray(item.charIds) && item.charIds.length > 0) {
    const sum = item.charIds.reduce((acc, id) => acc + getItemWeight({ id }, kanaStats), 0);
    return sum / item.charIds.length;
  }

  const stat = kanaStats[item.id];
  if (!stat) return 3.2;

  const box = typeof stat.box === 'number' ? stat.box : 0;
  const total = (stat.correct || 0) + (stat.wrong || 0);
  const errorRate = total > 0 ? (stat.wrong || 0) / total : 0.35;

  const boxWeights = [5.0, 3.8, 2.8, 1.9, 1.2, 0.75];
  const base = boxWeights[Math.min(Math.max(box, 0), 5)];
  const errorBoost = errorRate * 2.5;

  return Math.max(0.5, base + errorBoost);
}

/**
 * Pilih satu item secara acak berbobot, hindari item dengan id === avoidId bila memungkinkan.
 */
export function pickWeightedItem(pool, kanaStats = {}, avoidId = null, rng = Math.random) {
  if (!pool || pool.length === 0) return null;
  if (pool.length === 1) return pool[0];

  const candidates = avoidId ? pool.filter((item) => item.id !== avoidId) : pool;
  const active = candidates.length > 0 ? candidates : pool;

  const weights = active.map((item) => getItemWeight(item, kanaStats));
  const totalWeight = weights.reduce((sum, w) => sum + w, 0);
  let r = rng() * totalWeight;

  for (let i = 0; i < active.length; i += 1) {
    r -= weights[i];
    if (r <= 0) return active[i];
  }
  return active[active.length - 1];
}

/**
 * Acak array (Fisher-Yates).
 */
export function shuffle(list, rng = Math.random) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Buat kombinasi 2-3 kana acak dari pool sebagai fallback kata bila custom level
 * tidak memiliki cukup kosakata asli (mis. fokus 1 baris tertentu).
 */
export function buildComboWord(pool, rng = Math.random, length = 2) {
  if (!pool || pool.length === 0) return null;
  const len = Math.max(2, Math.min(3, length));
  const items = [];
  for (let i = 0; i < len; i += 1) {
    const pick = pool[Math.floor(rng() * pool.length)];
    items.push(pick);
  }
  const hira = items.map((i) => i.hira).join('');
  const kata = items.map((i) => i.kata).join('');
  const romaji = items.map((i) => i.romaji).join('');

  return {
    id: `combo-${items.map((i) => i.id).join('-')}`,
    isWord: true,
    isCombo: true,
    charIds: items.map((i) => i.id),
    romaji,
    alt: buildWordRomajiAlts(items, 12),
    hira,
    kata,
    row: items[items.length - 1].row,
    category: 'word',
    meaning: null,
  };
}

/**
 * Bangun 4 pilihan kana untuk Mode 2 (Bunyi -> Huruf) — mendukung 1 huruf maupun kata multi-kana.
 */
export function buildChoices(target, pool, script = 'hira', rng = Math.random) {
  const desiredCount = 4;

  // Untuk kata multi-kana atau frasa, cari distraktor sejenis
  if (target.isWord) {
    const chosenIds = new Set([target.id]);
    const chosenRomaji = new Set([target.romaji]);
    const choices = [target];
    const sourceList = target.isPhrase ? PHRASES_AND_RULES : getWordsForPool(pool);
    const wordPool = shuffle(
      sourceList.filter((w) => !chosenIds.has(w.id) && !chosenRomaji.has(w.romaji)),
      rng
    );

    // Prioritaskan kata dengan jumlah huruf yang sama
    wordPool.sort(
      (a, b) =>
        Math.abs(a.charIds.length - target.charIds.length) -
        Math.abs(b.charIds.length - target.charIds.length)
    );

    for (const w of wordPool) {
      if (choices.length >= desiredCount) break;
      chosenIds.add(w.id);
      chosenRomaji.add(w.romaji);
      choices.push(w);
    }

    // Fallback: buat kombinasi kata dari pool agar tetap 4 pilihan unik
    let safety = 0;
    while (choices.length < desiredCount && safety < 20) {
      safety += 1;
      const combo = buildComboWord(pool, rng, Math.min(3, target.charIds.length));
      if (combo && !chosenIds.has(combo.id) && !chosenRomaji.has(combo.romaji)) {
        chosenIds.add(combo.id);
        chosenRomaji.add(combo.romaji);
        choices.push(combo);
      }
    }

    return shuffle(choices, rng);
  }

  const chosenIds = new Set([target.id]);
  const choices = [target];

  const similarMap = SIMILAR_IDS_BY_SCRIPT[script] || {};
  const preferredIds = similarMap[target.id] || [];
  const poolById = new Map(pool.map((item) => [item.id, item]));
  const allById = new Map(ALL_KANA.map((item) => [item.id, item]));

  // 1. Ambil distraktor mirip yang ada di level aktif
  for (const simId of preferredIds) {
    if (choices.length >= desiredCount) break;
    if (!chosenIds.has(simId) && poolById.has(simId)) {
      const candidate = poolById.get(simId);
      if (candidate.romaji !== target.romaji) {
        chosenIds.add(simId);
        choices.push(candidate);
      }
    }
  }

  // 2. Ambil sisa distraktor acak dari level aktif
  if (choices.length < desiredCount) {
    const remainingPool = shuffle(
      pool.filter((item) => !chosenIds.has(item.id) && item.romaji !== target.romaji),
      rng
    );
    for (const candidate of remainingPool) {
      if (choices.length >= desiredCount) break;
      chosenIds.add(candidate.id);
      choices.push(candidate);
    }
  }

  // 3. Jika level aktif punya < 4 huruf, ambil huruf mirip dari seluruh dataset
  if (choices.length < desiredCount) {
    for (const simId of preferredIds) {
      if (choices.length >= desiredCount) break;
      if (!chosenIds.has(simId) && allById.has(simId)) {
        const candidate = allById.get(simId);
        if (candidate.romaji !== target.romaji) {
          chosenIds.add(simId);
          choices.push(candidate);
        }
      }
    }
  }

  // 4. Fallback terakhir
  if (choices.length < desiredCount) {
    const fallback = shuffle(
      ALL_KANA.filter(
        (item) =>
          item.category === target.category &&
          !chosenIds.has(item.id) &&
          item.romaji !== target.romaji
      ),
      rng
    );
    for (const candidate of fallback) {
      if (choices.length >= desiredCount) break;
      chosenIds.add(candidate.id);
      choices.push(candidate);
    }
  }

  return shuffle(choices, rng);
}

/**
 * Tentukan tipe soal aktual berdasarkan mode.
 */
export function resolveQuestionType(mode, rng = Math.random) {
  if (mode === 'mixed') {
    const types = ['kana-to-sound', 'sound-to-kana', 'guess-script'];
    return types[Math.floor(rng() * types.length)];
  }
  return mode;
}

/**
 * Tentukan script aktual untuk satu soal ('hira' atau 'kata').
 * Jika pengguna memilih 'both' (Gabungan), soal diacak antara Hiragana dan Katakana.
 */
export function resolveQuestionScript(script, type, target, rng = Math.random) {
  if (type === 'guess-script') {
    return rng() < 0.5 ? 'hira' : 'kata';
  }
  if (script === 'both') {
    if (target?.preferredScript && rng() < 0.65) {
      return target.preferredScript;
    }
    return rng() < 0.5 ? 'hira' : 'kata';
  }
  return script;
}

/**
 * Pilih target (1 huruf atau kata multi-kana) sesuai wordMode.
 */
function pickTarget({ pool, wordMode = 'single', kanaStats = {}, avoidId = null, rng = Math.random }) {
  if (!pool || pool.length === 0) return null;

  if (wordMode === 'phrase') {
    const picked = pickWeightedItem(PHRASES_AND_RULES, kanaStats, avoidId, rng);
    if (picked) return picked;
  }

  const canUseWords = wordMode === 'word' || (wordMode === 'mixed' && rng() < 0.45);
  if (canUseWords) {
    if (wordMode === 'mixed' && rng() < 0.2) {
      const pickedPhrase = pickWeightedItem(PHRASES_AND_RULES, kanaStats, avoidId, rng);
      if (pickedPhrase) return pickedPhrase;
    }
    const wordPool = getWordsForPool(pool);
    if (wordPool.length > 0 && (wordMode === 'word' || rng() < 0.85)) {
      const picked = pickWeightedItem(wordPool, kanaStats, avoidId, rng);
      if (picked) return picked;
    }
    const combo = buildComboWord(pool, rng, pool.length >= 10 && rng() < 0.3 ? 3 : 2);
    if (combo && combo.id !== avoidId) return combo;
  }

  return pickWeightedItem(pool, kanaStats, avoidId, rng);
}

/**
 * Buat satu objek soal lengkap.
 */
export function generateQuestion({
  pool,
  mode = 'kana-to-sound',
  script = 'hira',
  wordMode = 'single',
  kanaStats = {},
  previousKanaId = null,
  index = 0,
  rng = Math.random,
}) {
  const target = pickTarget({
    pool,
    wordMode,
    kanaStats,
    avoidId: previousKanaId,
    rng,
  });
  if (!target) return null;

  const type = resolveQuestionType(mode, rng);
  const actualScript = resolveQuestionScript(script, type, target, rng);

  return {
    uid: `${index}-${target.id}-${Math.floor(rng() * 1e6)}`,
    index,
    type, // 'kana-to-sound' | 'sound-to-kana' | 'guess-script'
    script: actualScript, // 'hira' | 'kata'
    target,
    glyph: actualScript === 'kata' ? target.kata : target.hira,
    choices: type === 'sound-to-kana' ? buildChoices(target, pool, actualScript, rng) : [],
  };
}

/**
 * Buat daftar soal untuk satu sesi.
 */
export function generateSessionQuestions({
  pool,
  count = 20,
  mode = 'kana-to-sound',
  script = 'hira',
  wordMode = 'single',
  kanaStats = {},
  rng = Math.random,
}) {
  const safeCount = count === Infinity || !count ? 20 : count;
  const questions = [];
  let prevId = null;

  for (let i = 0; i < safeCount; i += 1) {
    const q = generateQuestion({
      pool,
      mode,
      script,
      wordMode,
      kanaStats,
      previousKanaId: prevId,
      index: i,
      rng,
    });
    if (!q) break;
    questions.push(q);
    prevId = q.target.id;
  }

  return questions;
}
