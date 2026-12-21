import { useNavigate } from 'react-router-dom';
import {
  Play,
  Mic,
  Keyboard,
  Trophy,
  Flame,
  PenLine,
  Timer,
  Heart,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { getKanaPool, getLevelLabel } from '../data/kana.js';
import { countMastered, getTodayKey } from '../lib/scoring.js';
import { LevelPicker } from '../components/LevelPicker.jsx';
import { ModeTabs, ScriptTabs } from '../components/ModeTabs.jsx';
import { DailyGoalRing } from '../components/DailyGoalRing.jsx';

export function Home({ data, onUpdateSettings }) {
  const navigate = useNavigate();
  const { settings, favorites = [], dailyProgress, speedBest = {} } = data;
  const pool = getKanaPool({
    levelRow: settings.levelRow,
    levelMode: settings.levelMode,
    customRows: settings.customRows,
    favorites,
    includeDakuten: settings.includeDakuten,
    includeYoon: settings.includeYoon,
  });
  const levelLabel = getLevelLabel(pool, {
    levelMode: settings.levelMode,
    customRows: settings.customRows,
    favorites,
  });
  const mastered = countMastered(data.kanaStats, 3);
  const todayCount =
    dailyProgress?.date === getTodayKey() ? dailyProgress.count || 0 : 0;
  const bestSpeedForLevel = speedBest[levelLabel] || null;

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      {/* Hero ringkas + Daily Goal */}
      <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 shadow-soft dark:shadow-soft-dark p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-peach-bg text-peach-text border border-peach-border dark:bg-vermilion-900/40 dark:text-vermilion-200 dark:border-vermilion-800/70">
            <Mic className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Latihan Suara &amp; Ketik</span>
          </span>
          <div className="flex items-center gap-3 text-xs font-bold text-slate-600 dark:text-slate-300">
            <span className="inline-flex items-center gap-1">
              <Flame className="w-4 h-4 text-vermilion-500" aria-hidden="true" />
              {data.streak?.current || 0} hari
            </span>
            <span className="inline-flex items-center gap-1">
              <Trophy className="w-4 h-4 text-amber-500" aria-hidden="true" />
              {mastered}/46 kuasai
            </span>
          </div>
        </div>

        <h1 className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-sumi dark:text-slate-50 leading-tight">
          Hafalkan Hiragana &amp; Katakana lebih cepat dengan{' '}
          <span className="text-vermilion-500">zuna HiraKata</span>
        </h1>

        {/* Cincin Target Harian */}
        <div className="mt-4 rounded-xl bg-slate-50 dark:bg-paper-darkElev border border-slate-200/70 dark:border-slate-800 px-3.5 py-3 flex flex-wrap items-center justify-between gap-3">
          <DailyGoalRing todayCount={todayCount} goal={settings.dailyGoal || 20} />
          {bestSpeedForLevel !== null && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-sky-50 dark:bg-sky-950/50 border border-sky-200 dark:border-sky-800 text-[11px] font-bold text-sky-700 dark:text-sky-300">
              <Timer className="w-3.5 h-3.5" aria-hidden="true" />
              Rekor 60dtk: {bestSpeedForLevel}
            </span>
          )}
        </div>

        {/* Pilih Aksara + Mode + Tantangan */}
        <div className="mt-5 space-y-3">
          <ScriptTabs
            script={settings.script}
            onChangeScript={(script) => onUpdateSettings({ script })}
          />
          <ModeTabs
            mode={settings.mode}
            onChangeMode={(mode) => onUpdateSettings({ mode })}
          />

          {/* Mode Tantangan */}
          <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-paper-darkElev">
            {[
              { id: 'normal', label: 'Normal', icon: Sparkles },
              { id: 'speed', label: 'Speed 60dtk', icon: Timer },
              { id: 'survival', label: 'Survival 3♥', icon: Heart },
            ].map(({ id, label, icon: Icon }) => {
              const active = (settings.challengeMode || 'normal') === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onUpdateSettings({ challengeMode: id })}
                  aria-pressed={active}
                  className={`min-h-[40px] px-2 rounded-lg text-[11px] sm:text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-all ${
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

        {/* Tombol Mulai & Menulis */}
        <div className="mt-5 flex flex-col sm:flex-row gap-2.5">
          <button
            type="button"
            onClick={() => navigate('/latihan')}
            className="flex-1 min-h-[54px] px-6 rounded-xl bg-vermilion-500 hover:bg-vermilion-600 active:scale-[0.99] text-white font-bold text-base inline-flex items-center justify-center gap-2.5 shadow-md shadow-vermilion-500/25 transition-all"
          >
            <Play className="w-5 h-5 fill-current" aria-hidden="true" />
            <span>Mulai Latihan ({levelLabel})</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('/menulis')}
            className="min-h-[54px] px-5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-paper-darkElev hover:bg-slate-100 dark:hover:bg-slate-800 text-sumi dark:text-slate-200 font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
          >
            <PenLine className="w-4 h-4 text-vermilion-500" aria-hidden="true" />
            <span>Latihan Menulis</span>
          </button>
        </div>

        <div className="mt-4 pt-3.5 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <Keyboard className="w-3.5 h-3.5" aria-hidden="true" />
            {settings.challengeMode === 'speed'
              ? 'Berpacu waktu 60 detik'
              : settings.challengeMode === 'survival'
              ? 'Bertahan dengan 3 nyawa'
              : settings.sessionLength === 0
              ? 'Sesi tanpa batas'
              : `${settings.sessionLength} soal per sesi`}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Mic className="w-3.5 h-3.5" aria-hidden="true" />
            Pengenalan suara: {settings.speechLang}
          </span>
        </div>
      </section>

      {/* Level Picker */}
      <LevelPicker
        levelRow={settings.levelRow}
        levelMode={settings.levelMode}
        customRows={settings.customRows}
        favorites={favorites}
        wordMode={settings.wordMode}
        script={settings.script}
        includeDakuten={settings.includeDakuten}
        includeYoon={settings.includeYoon}
        kanaFont={settings.kanaFont}
        onChangeLevel={(levelRow) => onUpdateSettings({ levelRow })}
        onChangeLevelMode={(levelMode) => onUpdateSettings({ levelMode })}
        onChangeCustomRows={(customRows) => onUpdateSettings({ customRows })}
        onChangeWordMode={(wordMode) => onUpdateSettings({ wordMode })}
      />

      {/* Jembatan Lanjut ke zuna JFT */}
      <section className="rounded-2xl bg-[#0E2233] text-white border border-[#182F43] shadow-soft-dark p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#0F6B5B]/40 border border-[#45AD9B]/40 text-[#AAE0D5]">
            {mastered >= 35 ? `Mantap! ${mastered}/46 kana dikuasai` : 'Tahap Berikutnya • A1 → A2'}
          </span>
          <h2 className="text-base sm:text-lg font-extrabold leading-snug">
            {mastered >= 35
              ? 'Sudah siap naik level ke zuna JFT!'
              : 'Lanjutkan dari HiraKata ke zuna JFT'}
          </h2>
          <p className="text-xs text-slate-300 leading-relaxed max-w-md">
            Kurikulum 13 pekan (65 hari) berbasis IRODORI: 480 kosakata SRS, 11 tes Jumat, 2 simulasi CBT, dan kesiapan SSW Pertanian &amp; Pengolahan Makanan.
          </p>
        </div>
        <a
          href="https://zuna-jft.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 min-h-[46px] px-5 rounded-xl bg-[#0F6B5B] hover:bg-[#1F8B78] text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
        >
          <span>Buka zuna JFT</span>
          <ExternalLink className="w-4 h-4" aria-hidden="true" />
        </a>
      </section>
    </div>
  );
}
