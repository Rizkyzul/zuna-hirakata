import { lazy, Suspense, useState } from 'react';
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
  Moon,
  Sunset,
  Sunrise,
  Move,
} from 'lucide-react';
import { getKanaPool, getLevelLabel } from '../data/kana.js';
import { countMastered, getTodayKey } from '../lib/scoring.js';
import { LevelPicker } from '../components/LevelPicker.jsx';
import { ModeTabs, ScriptTabs } from '../components/ModeTabs.jsx';
import { DailyGoalRing } from '../components/DailyGoalRing.jsx';

const FujiScene3D = lazy(() =>
  import('../components/FujiScene3D.jsx').then((m) => ({ default: m.FujiScene3D }))
);

const MOODS = [
  { id: 'night', label: 'Malam', icon: Moon },
  { id: 'sunset', label: 'Senja', icon: Sunset },
  { id: 'sunrise', label: 'Pagi', icon: Sunrise },
];

export function Home({ data, onUpdateSettings }) {
  const navigate = useNavigate();
  const { settings, favorites = [], dailyProgress, speedBest = {} } = data;
  const [mood, setMood] = useState(() => (settings.theme === 'light' ? 'sunrise' : 'night'));
  const enable3D = settings.enable3D !== false;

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
    <div className="mx-auto max-w-3xl space-y-5 animate-fade-up">
      {/* ==================== 3D MOUNT FUJI HERO ==================== */}
      <section className="relative rounded-3xl overflow-hidden border border-white/15 shadow-2xl min-h-[300px] sm:min-h-[330px] flex flex-col justify-between bg-[#0b1228]">
        <div className="absolute inset-0 z-0">
          {enable3D ? (
            <Suspense fallback={<div className="w-full h-full bg-gradient-to-b from-[#070b1a] via-[#1b2449] to-[#d9695a]" />}>
              <FujiScene3D mood={mood} />
            </Suspense>
          ) : (
            <div
              className={`w-full h-full transition-colors ${
                mood === 'sunrise'
                  ? 'bg-gradient-to-b from-[#4a88c7] via-[#8ec2eb] to-[#ffd5de]'
                  : mood === 'sunset'
                  ? 'bg-gradient-to-b from-[#1f1130] via-[#7d2a49] to-[#f29559]'
                  : 'bg-gradient-to-b from-[#070b1a] via-[#131d3d] to-[#2a2d5a]'
              }`}
            />
          )}
        </div>
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            background:
              'linear-gradient(100deg, rgba(8,12,26,0.82) 0%, rgba(8,12,26,0.44) 55%, rgba(8,12,26,0.2) 100%)',
          }}
        />

        {/* Top bar */}
        <div className="relative z-20 p-4 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full glass-fuji bg-black/35 border border-white/20 text-white text-[10.5px] font-bold">
            <Move className="w-3 h-3 text-amber-300" />
            {enable3D ? 'Geser Fuji 3D' : 'Mode Hemat 2D'}
          </span>
          <div className="flex items-center gap-1.5 pointer-events-auto">
            <button
              type="button"
              onClick={() => onUpdateSettings({ enable3D: !enable3D })}
              className={`px-2.5 py-1 rounded-full glass-fuji border text-[10.5px] font-bold transition-colors ${
                enable3D
                  ? 'bg-black/35 border-white/25 text-amber-200'
                  : 'bg-white/20 border-white/30 text-white'
              }`}
              title="Matikan 3D untuk hemat baterai di HP lama"
            >
              3D: {enable3D ? 'ON' : 'OFF'}
            </button>
            <div className="inline-flex p-0.5 rounded-full glass-fuji bg-black/35 border border-white/20 gap-0.5">
              {MOODS.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setMood(id)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10.5px] font-bold transition-all ${
                    mood === id ? 'bg-white text-slate-900' : 'text-white/85 hover:text-white'
                  }`}
                >
                  <Icon className="w-3 h-3" />
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Hero Copy */}
        <div className="relative z-20 px-5 sm:px-7 pb-6 pt-4 text-white space-y-3 pointer-events-none">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
            <span className="hanko-seal px-2 py-0.5 rounded text-[10px] font-bold animate-float-cheer">あいう</span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/15 text-amber-200">
              <Flame className="w-3.5 h-3.5 text-rose-400" />
              {data.streak?.current || 0} hari streak
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/15 text-emerald-200">
              <Trophy className="w-3.5 h-3.5 text-amber-300" />
              {mastered}/46 kuasai
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight drop-shadow max-w-xl">
            Kuasai Hiragana &amp; Katakana di Kaki{' '}
            <span className="text-amber-300">Gunung Fuji</span>
          </h1>
          <p className="text-xs sm:text-sm text-white/85 max-w-lg drop-shadow leading-relaxed">
            Latihan <strong>Suara &amp; Ketik</strong>, <strong>Animasi Goresan KanjiVG</strong>,
            Speed 60dtk, hingga Survival 3 nyawa — lengkap untuk pemula dari nol.
          </p>
        </div>
      </section>

      {/* ==================== PANEL LATIHAN UTAMA ==================== */}
      <section className="rounded-2xl bg-white/95 dark:bg-[#11182D] border border-slate-200/80 dark:border-[#27345A] shadow-soft dark:shadow-soft-dark p-5 space-y-4">
        {/* Cincin Target Harian */}
        <div className="rounded-xl bg-slate-50 dark:bg-[#192340] border border-slate-200/70 dark:border-[#27345A] px-3.5 py-3 flex flex-wrap items-center justify-between gap-3">
          <DailyGoalRing todayCount={todayCount} goal={settings.dailyGoal || 20} />
          {bestSpeedForLevel !== null && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-sky-50 dark:bg-sky-950/50 border border-sky-200 dark:border-sky-800 text-[11px] font-bold text-sky-700 dark:text-sky-300">
              <Timer className="w-3.5 h-3.5" aria-hidden="true" />
              Rekor 60dtk: {bestSpeedForLevel}
            </span>
          )}
        </div>

        {/* Pilih Aksara + Mode + Tantangan */}
        <div className="space-y-3">
          <ScriptTabs
            script={settings.script}
            onChangeScript={(script) => onUpdateSettings({ script })}
          />
          <ModeTabs
            mode={settings.mode}
            onChangeMode={(mode) => onUpdateSettings({ mode })}
          />

          <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-[#192340]">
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
                  onClick={() => onUpdateSettings({ challengeMode: id })}
                  aria-pressed={active}
                  className={`min-h-[40px] px-2 rounded-lg text-[11px] sm:text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-all ${
                    active
                      ? 'bg-white dark:bg-[#11182D] text-sumi dark:text-slate-50 shadow-sm'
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

        {/* Jumlah Soal Cepat + Dakuten/Yoon */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-bold text-slate-500 dark:text-slate-400">Soal:</span>
            {[
              { v: 10, l: '10' },
              { v: 20, l: '20' },
              { v: 30, l: '30' },
              { v: 50, l: '50' },
              { v: 0, l: '∞' },
            ].map((s) => (
              <button
                key={s.v}
                type="button"
                onClick={() => onUpdateSettings({ sessionLength: s.v })}
                className={`px-2.5 py-1 rounded-lg font-bold border transition-colors ${
                  settings.sessionLength === s.v
                    ? 'bg-[#C9352B] text-white border-[#C9352B]'
                    : 'bg-slate-50 dark:bg-[#192340] border-slate-200 dark:border-[#27345A] text-slate-600 dark:text-slate-300'
                }`}
              >
                {s.l}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onUpdateSettings({ includeDakuten: !settings.includeDakuten })}
              className={`px-2.5 py-1 rounded-lg font-bold border ${
                settings.includeDakuten
                  ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-500/40'
                  : 'bg-slate-50 dark:bg-[#192340] text-slate-500 border-slate-200 dark:border-[#27345A]'
              }`}
            >
              Dakuten (が/ぱ)
            </button>
            <button
              type="button"
              onClick={() => onUpdateSettings({ includeYoon: !settings.includeYoon })}
              className={`px-2.5 py-1 rounded-lg font-bold border ${
                settings.includeYoon
                  ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-500/40'
                  : 'bg-slate-50 dark:bg-[#192340] text-slate-500 border-slate-200 dark:border-[#27345A]'
              }`}
            >
              Yoon (きゃ)
            </button>
          </div>
        </div>

        {/* Tombol Mulai & Menulis */}
        <div className="flex flex-col sm:flex-row gap-2.5">
          <button
            type="button"
            onClick={() => navigate('/latihan')}
            className="flex-1 min-h-[54px] px-6 rounded-xl bg-[#C9352B] hover:bg-[#dc3f34] active:scale-[0.99] text-white font-bold text-base inline-flex items-center justify-center gap-2.5 shadow-md shadow-vermilion-500/25 transition-all"
          >
            <Play className="w-5 h-5 fill-current" aria-hidden="true" />
            <span>Mulai Latihan ({levelLabel})</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('/menulis')}
            className="min-h-[54px] px-5 rounded-xl border border-slate-200 dark:border-[#27345A] bg-slate-50 dark:bg-[#192340] hover:border-vermilion-500 text-sumi dark:text-slate-100 font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
          >
            <PenLine className="w-4 h-4 text-vermilion-500" aria-hidden="true" />
            <span>Goresan &amp; Tulis</span>
          </button>
        </div>

        <div className="pt-3 border-t border-slate-100 dark:border-[#27345A] flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-500 dark:text-slate-400">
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

      {/* Ekosistem 3 Aplikasi zuna */}
      <section className="card-3d rounded-2xl bg-[#11182D] text-white border border-[#27345A] shadow-soft-dark p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#C9352B]/25 border border-[#EF5A4E]/40 text-rose-200">
            {mastered >= 35 ? `Mantap! ${mastered}/46 kana dikuasai` : 'Ekosistem Gunung Fuji · Lanjut Belajar'}
          </span>
          <h2 className="text-base sm:text-lg font-extrabold leading-snug">
            Siap naik dari Kana ke JFT-Basic &amp; JLPT?
          </h2>
          <p className="text-xs text-slate-300 leading-relaxed max-w-md">
            Setelah hafal huruf, lanjutkan ke <strong>zuna JFT</strong> (65 hari + SSW) atau <strong>zuna JLPT</strong> (2.383 kanji + 7.808 kosakata N5–N1).
          </p>
        </div>
        <div className="flex flex-wrap gap-2 shrink-0">
          <a
            href="https://zuna-jft.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] px-4 rounded-xl bg-teal-700 hover:bg-teal-600 text-white font-bold text-xs inline-flex items-center justify-center gap-1.5 transition-colors"
          >
            <span>zuna JFT</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <a
            href="https://zuna-jlpt.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] px-4 rounded-xl bg-[#C9352B] hover:bg-[#dc3f34] text-white font-bold text-xs inline-flex items-center justify-center gap-1.5 transition-colors"
          >
            <span>zuna JLPT</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
}
