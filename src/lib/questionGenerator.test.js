import { describe, it, expect } from 'vitest';
import {
  getKanaById,
  getKanaPool,
  getLevelLabel,
  getWordsForPool,
  BASIC_KANA,
  PHRASES_AND_RULES,
  TWIN_KANA_IDS,
} from '../data/kana.js';
import { buildChoices, generateSessionQuestions } from './questionGenerator.js';

describe('questionGenerator.js', () => {
  it('menghasilkan badge level kumulatif dengan benar (mis. A – TO)', () => {
    const pool = getKanaPool({ levelRow: 'TA', levelMode: 'cumulative' });
    expect(pool).toHaveLength(20);
    expect(getLevelLabel(pool)).toBe('A – TO');
  });

  it('mendukung mode "Hanya baris ini"', () => {
    const pool = getKanaPool({ levelRow: 'SA', levelMode: 'single' });
    expect(pool.map((i) => i.id)).toEqual(['sa', 'shi', 'su', 'se', 'so']);
    expect(getLevelLabel(pool)).toBe('SA – SO');
  });

  it('memilih distraktor mirip bentuknya untuk シ/ツ, ソ/ン, ぬ/め, ね/れ/わ, さ/き', () => {
    const pool = BASIC_KANA;

    const shiKataChoices = buildChoices(getKanaById('shi'), pool, 'kata').map((c) => c.id);
    expect(shiKataChoices).toContain('shi');
    expect(shiKataChoices).toContain('tsu');
    expect(shiKataChoices).toHaveLength(4);

    const soKataChoices = buildChoices(getKanaById('so'), pool, 'kata').map((c) => c.id);
    expect(soKataChoices).toContain('so');
    expect(soKataChoices).toContain('n');
    expect(soKataChoices).toHaveLength(4);

    const nuHiraChoices = buildChoices(getKanaById('nu'), pool, 'hira').map((c) => c.id);
    expect(nuHiraChoices).toContain('me');

    const neHiraChoices = buildChoices(getKanaById('ne'), pool, 'hira').map((c) => c.id);
    expect(neHiraChoices).toContain('re');
    expect(neHiraChoices).toContain('wa');

    const saHiraChoices = buildChoices(getKanaById('sa'), pool, 'hira').map((c) => c.id);
    expect(saHiraChoices).toContain('ki');
  });

  it('tetap menghasilkan 4 pilihan unik meski level aktif hanya 1 huruf (baris N)', () => {
    const nPool = getKanaPool({ levelRow: 'N', levelMode: 'single' });
    const choices = buildChoices(getKanaById('n'), nPool, 'kata');
    expect(choices).toHaveLength(4);
    expect(new Set(choices.map((c) => c.id)).size).toBe(4);
    expect(choices.some((c) => c.id === 'n')).toBe(true);
  });

  it('menghindari soal sama berurutan dalam satu sesi', () => {
    const pool = getKanaPool({ levelRow: 'KA', levelMode: 'cumulative' });
    const questions = generateSessionQuestions({
      pool,
      count: 20,
      mode: 'mixed',
      script: 'hira',
    });
    expect(questions).toHaveLength(20);
    for (let i = 1; i < questions.length; i += 1) {
      expect(questions[i].target.id).not.toBe(questions[i - 1].target.id);
    }
  });

  it('mendukung Huruf Kembar, Pilih Bebas, Favorit, kata multi-huruf, dan Frasa & Khusus', () => {
    const twinPool = getKanaPool({ levelMode: 'twins' });
    expect(twinPool.length).toBe(TWIN_KANA_IDS.length);
    expect(getLevelLabel(twinPool, { levelMode: 'twins' })).toBe('Huruf Kembar');

    const customPool = getKanaPool({ levelMode: 'custom', customRows: ['KA', 'SA'] });
    expect(customPool).toHaveLength(10);
    expect(getLevelLabel(customPool, { levelMode: 'custom', customRows: ['KA', 'SA'] })).toBe(
      'KA · SA'
    );

    const favPool = getKanaPool({ levelMode: 'favorites', favorites: ['shi', 'tsu', 'n'] });
    expect(favPool.map((i) => i.id)).toEqual(['shi', 'tsu', 'n']);

    const lv4Pool = getKanaPool({ levelRow: 'TA', levelMode: 'cumulative' });
    expect(getWordsForPool(lv4Pool).length).toBeGreaterThanOrEqual(10);

    const wordSession = generateSessionQuestions({
      pool: lv4Pool,
      count: 10,
      mode: 'sound-to-kana',
      script: 'both',
      wordMode: 'word',
    });
    expect(wordSession).toHaveLength(10);
    expect(wordSession.every((q) => q.target.isWord)).toBe(true);
    expect(wordSession.every((q) => q.choices.length === 4)).toBe(true);
    expect(wordSession.every((q) => q.script === 'hira' || q.script === 'kata')).toBe(true);

    const phraseSession = generateSessionQuestions({
      pool: lv4Pool,
      count: 8,
      mode: 'kana-to-sound',
      script: 'both',
      wordMode: 'phrase',
    });
    expect(PHRASES_AND_RULES.length).toBeGreaterThanOrEqual(15);
    expect(phraseSession.every((q) => q.target.isPhrase && Boolean(q.target.ruleNote))).toBe(true);
  });
});
