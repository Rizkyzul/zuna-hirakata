import { describe, it, expect } from 'vitest';
import { getKanaById } from '../data/kana.js';
import { matchAnswer, katakanaToHiragana, hiraganaToRomaji } from './matcher.js';

describe('matcher.js', () => {
  it('menerima "shi" dan alternatif "si" untuk し / シ', () => {
    const shi = getKanaById('shi');
    expect(matchAnswer('shi', shi).matched).toBe(true);
    expect(matchAnswer('si', shi).matched).toBe(true);
    expect(matchAnswer('SI', shi).matched).toBe(true);
    expect(matchAnswer('し', shi).matched).toBe(true);
    expect(matchAnswer('シ', shi).matched).toBe(true);
    expect(matchAnswer('sa', shi).matched).toBe(false);
  });

  it('menerima "chi" dan "ti" untuk ち / チ', () => {
    const chi = getKanaById('chi');
    expect(matchAnswer('chi', chi).matched).toBe(true);
    expect(matchAnswer('ti', chi).matched).toBe(true);
    expect(matchAnswer('チ', chi).matched).toBe(true);
  });

  it('menerima "tsu" dan alternatif "tu" untuk つ / ツ', () => {
    const tsu = getKanaById('tsu');
    expect(matchAnswer('tsu', tsu).matched).toBe(true);
    expect(matchAnswer('tu', tsu).matched).toBe(true);
    expect(matchAnswer('つ', tsu).matched).toBe(true);
    expect(matchAnswer('ツ', tsu).matched).toBe(true);
    expect(matchAnswer('su', tsu).matched).toBe(false);
  });

  it('menerima "fu" dan alternatif "hu" untuk ふ / フ', () => {
    const fu = getKanaById('fu');
    expect(matchAnswer('fu', fu).matched).toBe(true);
    expect(matchAnswer('hu', fu).matched).toBe(true);
    expect(matchAnswer('フ', fu).matched).toBe(true);
  });

  it('menerima "wo" dan alternatif "o" untuk を / ヲ', () => {
    const wo = getKanaById('wo');
    expect(matchAnswer('wo', wo).matched).toBe(true);
    expect(matchAnswer('o', wo).matched).toBe(true);
    expect(matchAnswer('を', wo).matched).toBe(true);
    expect(matchAnswer('ヲ', wo).matched).toBe(true);
    expect(matchAnswer('wa', wo).matched).toBe(false);
  });

  it('menerima "n" dan "nn" untuk ん / ン', () => {
    const n = getKanaById('n');
    expect(matchAnswer('n', n).matched).toBe(true);
    expect(matchAnswer('nn', n).matched).toBe(true);
    expect(matchAnswer('nnn', n).matched).toBe(true);
    expect(matchAnswer('ん', n).matched).toBe(true);
    expect(matchAnswer('ン', n).matched).toBe(true);
  });

  it('mengonversi katakana -> hiragana -> romaji (termasuk sokuon & vokal panjang)', () => {
    expect(katakanaToHiragana('シツソン')).toBe('しつそん');
    expect(hiraganaToRomaji('し')).toBe('shi');
    expect(hiraganaToRomaji('シャ')).toBe('sha');
    expect(hiraganaToRomaji('キャ')).toBe('kya');
    expect(hiraganaToRomaji('きって')).toBe('kitte');
    expect(hiraganaToRomaji('がっこう')).toBe('gakkou');
    expect(hiraganaToRomaji('ラーメン')).toBe('raamen');
    expect(hiraganaToRomaji('コーヒー')).toBe('koohii');
  });

  it('menerima homofon umum dari Web Speech API dan array alternatif', () => {
    const ka = getKanaById('ka');
    expect(matchAnswer('蚊', ka).matched).toBe(true);
    expect(matchAnswer(['関係ない', '蚊'], ka).matched).toBe(true);
    expect(matchAnswer(['違う', 'シ'], getKanaById('shi')).matched).toBe(true);
  });

  it('mendukung alias fonetik bahasa Indonesia bila diaktifkan', () => {
    const shi = getKanaById('shi');
    const chi = getKanaById('chi');
    expect(matchAnswer('syi', shi, { includeIdAliases: true }).matched).toBe(true);
    expect(matchAnswer('ci', chi, { includeIdAliases: true }).matched).toBe(true);
  });

  it('menerima ucapan 1 kana yang memanjang atau terpotong (かー, かっ, しー, かあ)', () => {
    const ka = getKanaById('ka');
    const shi = getKanaById('shi');
    const so = getKanaById('so');
    expect(matchAnswer('かー', ka).matched).toBe(true);
    expect(matchAnswer('かっ', ka).matched).toBe(true);
    expect(matchAnswer('かあ', ka).matched).toBe(true);
    expect(matchAnswer('しー', shi).matched).toBe(true);
    expect(matchAnswer('そう', so).matched).toBe(true);
    expect(matchAnswer('きー', ka).matched).toBe(false);
  });
});
