import { ALL_KANA, JA_HOMOPHONES, ID_PHONETIC_ALIASES } from '../data/kana.js';

// Peta hiragana -> romaji dibangun otomatis dari ALL_KANA, diurutkan panjang menurun untuk greedy match (yoon).
const HIRA_TO_ROMAJI = {};
for (const item of ALL_KANA) {
  if (!HIRA_TO_ROMAJI[item.hira]) {
    HIRA_TO_ROMAJI[item.hira] = item.romaji;
  }
}
// Tambahan hiragana kecil/panjang yang umum muncul di hasil SpeechRecognition
Object.assign(HIRA_TO_ROMAJI, {
  ぁ: 'a', ぃ: 'i', ぅ: 'u', ぇ: 'e', ぉ: 'o',
  ゃ: 'ya', ゅ: 'yu', ょ: 'yo',
  っ: '', ー: '',
});

const HIRA_KEYS_SORTED = Object.keys(HIRA_TO_ROMAJI).sort((a, b) => b.length - a.length);

/**
 * Konversi Katakana (U+30A1–U+30F6) menjadi Hiragana (U+3041–U+3096).
 */
export function katakanaToHiragana(str) {
  if (typeof str !== 'string') return '';
  return str.replace(/[\u30A1-\u30F6]/g, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) - 0x60)
  );
}

/**
 * Konversi Hiragana menjadi romaji sederhana menggunakan greedy longest match,
 * mendukung sokuon (っ/ッ konsonan ganda) dan vokal panjang (ー).
 */
export function hiraganaToRomaji(str) {
  if (typeof str !== 'string') return '';
  const hira = katakanaToHiragana(str);
  let out = '';
  let i = 0;
  let doubleNext = false;

  while (i < hira.length) {
    const ch = hira[i];
    if (ch === 'っ') {
      doubleNext = true;
      i += 1;
      continue;
    }
    if (ch === 'ー') {
      const lastChar = out[out.length - 1];
      if (lastChar && 'aiueo'.includes(lastChar)) {
        out += lastChar;
      }
      i += 1;
      continue;
    }

    let matched = false;
    for (const key of HIRA_KEYS_SORTED) {
      if (key === 'っ' || key === 'ー') continue;
      if (hira.startsWith(key, i)) {
        let seg = HIRA_TO_ROMAJI[key];
        if (doubleNext && seg.length > 0 && !'aiueo'.includes(seg[0])) {
          seg = seg[0] + seg;
        }
        doubleNext = false;
        out += seg;
        i += key.length;
        matched = true;
        break;
      }
    }
    if (!matched) {
      doubleNext = false;
      out += ch;
      i += 1;
    }
  }
  return out;
}

/**
 * Bersihkan input suara atau teks dari spasi, tanda baca, karakter tak terlihat, dan ubah ke huruf kecil.
 */
export function normalizeText(str) {
  if (typeof str !== 'string') return '';
  return str
    .normalize('NFKC')
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .replace(/[.,!?;:'"’”‘“`´\-_。、！？「」『』（）()\s]+/g, '')
    .toLowerCase()
    .trim();
}

/**
 * Normalisasi kandidat jawaban (mendukung katakana, hiragana, romaji, homofon).
 */
export function normalizeCandidate(raw) {
  const cleaned = normalizeText(raw);
  if (!cleaned) return '';

  // Cek homofon persis sebelum konversi
  if (JA_HOMOPHONES[cleaned]) {
    return JA_HOMOPHONES[cleaned];
  }

  const hira = katakanaToHiragana(cleaned);
  if (JA_HOMOPHONES[hira]) {
    return JA_HOMOPHONES[hira];
  }

  // Konversi ke romaji jika mengandung kana Jepang
  if (/[\u3040-\u30FF]/.test(hira)) {
    return normalizeText(hiraganaToRomaji(hira));
  }

  return cleaned;
}

/**
 * Kumpulkan seluruh bentuk romaji & kana yang diterima untuk target tertentu.
 */
export function getAcceptedAnswers(target, { includeIdAliases = false } = {}) {
  if (!target) return new Set();
  const accepted = new Set([
    normalizeText(target.romaji),
    ...(target.alt || []).map((a) => normalizeText(a)),
    normalizeText(target.hira),
    normalizeText(target.kata),
  ]);

  if (includeIdAliases && ID_PHONETIC_ALIASES[target.romaji]) {
    for (const alias of ID_PHONETIC_ALIASES[target.romaji]) {
      accepted.add(normalizeText(alias));
    }
  }

  // Hapus string kosong jika ada
  accepted.delete('');
  return accepted;
}

/**
 * Cocokkan satu input string atau array alternatif (dari SpeechRecognition) terhadap target kana.
 * @param {string|string[]} inputOrAlternatives
 * @param {object} target - objek kana dari kana.js
 * @param {object} [options]
 * @param {boolean} [options.allowHomophones=true]
 * @param {boolean} [options.includeIdAliases=false]
 * @returns {{ matched: boolean, matchedValue: string, normalized: string, matchType: string }}
 */
export function matchAnswer(
  inputOrAlternatives,
  target,
  { allowHomophones = true, includeIdAliases = false } = {}
) {
  if (!target) {
    return { matched: false, matchedValue: '', normalized: '', matchType: 'none' };
  }

  const candidates = Array.isArray(inputOrAlternatives)
    ? inputOrAlternatives
    : [inputOrAlternatives];

  const acceptedRomaji = getAcceptedAnswers(target, { includeIdAliases });

  for (const raw of candidates) {
    if (typeof raw !== 'string') continue;
    const cleaned = normalizeText(raw);
    if (!cleaned) continue;

    // 1. Cocok langsung dengan romaji / alt / hiragana / katakana target
    if (acceptedRomaji.has(cleaned)) {
      const matchType =
        cleaned === normalizeText(target.romaji)
          ? 'exact'
          : cleaned === target.hira || cleaned === target.kata
          ? 'kana'
          : 'alt';
      return { matched: true, matchedValue: raw, normalized: cleaned, matchType };
    }

    // 2. Cocok lewat konversi katakana -> hiragana -> romaji
    const hira = katakanaToHiragana(cleaned);
    if (hira === target.hira) {
      return { matched: true, matchedValue: raw, normalized: hira, matchType: 'kana-normalized' };
    }
    // Toleransi suara 1 kana memanjang/terpotong (mis. "かー" / "かっ" -> "か", "しー" -> "し")
    if (!target.isWord) {
      const strippedHira = hira.replace(/[ー〜～っ]+$/g, '');
      if (strippedHira && strippedHira === target.hira) {
        return {
          matched: true,
          matchedValue: raw,
          normalized: strippedHira,
          matchType: 'elongated',
        };
      }
      if (
        strippedHira.length === 2 &&
        strippedHira[0] === target.hira &&
        'あいうえお'.includes(strippedHira[1])
      ) {
        const targetVowel = target.romaji[target.romaji.length - 1];
        const trailingRoma = hiraganaToRomaji(strippedHira[1]);
        if (trailingRoma === targetVowel || (targetVowel === 'o' && trailingRoma === 'u')) {
          return {
            matched: true,
            matchedValue: raw,
            normalized: target.romaji,
            matchType: 'elongated',
          };
        }
      }
    }
    if (/[\u3040-\u30FF]/.test(hira)) {
      const roma = normalizeText(hiraganaToRomaji(hira));
      if (roma && acceptedRomaji.has(roma)) {
        return { matched: true, matchedValue: raw, normalized: roma, matchType: 'kana-to-romaji' };
      }
    }

    // 3. Cocok lewat tabel homofon suara (ja-JP)
    if (allowHomophones) {
      const homophone = JA_HOMOPHONES[cleaned] || JA_HOMOPHONES[hira];
      if (homophone && acceptedRomaji.has(normalizeText(homophone))) {
        return { matched: true, matchedValue: raw, normalized: homophone, matchType: 'homophone' };
      }
    }

    // 4. Toleransi bunyi 'n' yang sering diulang oleh recognizer (mis. "んー" -> "n", "nnn" -> "n")
    if (target.id === 'n' && /^n+$/.test(cleaned)) {
      return { matched: true, matchedValue: raw, normalized: 'n', matchType: 'alt' };
    }
    // 5. Toleransi suara vokal memanjang (mis. "あー" -> "a", "おお" -> "o" hanya bila panjang <= 2 dan tunggal)
    if (
      target.romaji.length === 1 &&
      'aiueo'.includes(target.romaji) &&
      cleaned.length === 2 &&
      cleaned === `${target.romaji}${target.romaji}`
    ) {
      return { matched: true, matchedValue: raw, normalized: target.romaji, matchType: 'elongated' };
    }
  }

  const first = candidates.find((c) => typeof c === 'string' && c.trim().length > 0) || '';
  return {
    matched: false,
    matchedValue: first,
    normalized: normalizeCandidate(first),
    matchType: 'none',
  };
}
