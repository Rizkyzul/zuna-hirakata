import { useState } from 'react';
import { Flame, Trophy, Target, BookCheck, Award, Crown, Sparkles, Shield, Mic, Star, ArrowLeftRight } from 'lucide-react';
import { BADGE_DEFINITIONS, build14DayAccuracy, countMastered, formatDuration, getTotalAttempts, getTotalCorrect } from '../lib/scoring.js';
import { ConfirmDialog } from './ConfirmDialog.jsx';
import { AccuracyChart } from './achievements/AccuracyChart.jsx';
import { KanaHeatmap } from './achievements/KanaHeatmap.jsx';
import { BackupDataSection } from './achievements/BackupDataSection.jsx';

const BADGE_ICONS = { sparkles: Sparkles, crown: Crown, flame: Flame, award: Award, trophy: Trophy, shield: Shield, mic: Mic, star: Star };

export function AchievementsPage({ data, onExportJson, onImportJson, onResetAll, onToggleFavorite, onSpeak }) {
  const [selectedKana, setSelectedKana] = useState(null);
  const [message, setMessage] = useState(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const fontClass = data.settings?.kanaFont === 'serif' ? 'font-kanaSerif' : 'font-kanaSans';
  const totalCorrect = getTotalCorrect(data.kanaStats);
  const totalAttempts = getTotalAttempts(data.kanaStats);
  const overallAccuracy = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0;
  const masteredCount = countMastered(data.kanaStats, 3);
  const chartPoints = build14DayAccuracy(data.history);
  const unlockedSet = new Set(data.unlockedBadges || []);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">Pencapaian</h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Ringkasan progres, grafik akurasi 14 hari, dan tingkat penguasaan 46 huruf dasar.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { icon: BookCheck, cls: 'text-emerald-500', label: 'Dikuasai', val: <>{masteredCount}<span className="text-sm font-semibold text-slate-400">/46</span></> },
          { icon: Flame, cls: 'text-vermilion-500', label: 'Streak Harian', val: <>{data.streak?.current || 0}<span className="text-sm font-semibold text-slate-400"> hari</span></> },
          { icon: Target, cls: 'text-sky-500', label: 'Akurasi Total', val: `${overallAccuracy}%` },
          { icon: Trophy, cls: 'text-amber-500', label: 'Total Sesi', val: data.history.length },
        ].map(({ icon: Icon, cls, label, val }) => (
          <div key={label} className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 p-4 shadow-soft dark:shadow-soft-dark">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-400"><Icon className={`w-4 h-4 ${cls}`} aria-hidden="true" /><span>{label}</span></div>
            <div className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-slate-50">{val}</div>
          </div>
        ))}
      </div>

      <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 p-4 sm:p-5 shadow-soft dark:shadow-soft-dark">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">Akurasi 14 Hari Terakhir</h2>
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{data.voiceCorrectTotal || 0} benar via suara</span>
        </div>
        <AccuracyChart points={chartPoints} />
      </section>

      <KanaHeatmap kanaStats={data.kanaStats} favorites={data.favorites} fontClass={fontClass} selectedKana={selectedKana} setSelectedKana={setSelectedKana} onToggleFavorite={onToggleFavorite} onSpeak={onSpeak} />

      <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 p-4 sm:p-5 shadow-soft dark:shadow-soft-dark">
        <h2 className="text-base font-bold text-slate-900 dark:text-slate-50 mb-3">Badge Pencapaian ({unlockedSet.size}/{BADGE_DEFINITIONS.length})</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {BADGE_DEFINITIONS.map((badge) => {
            const unlocked = unlockedSet.has(badge.id);
            const Icon = BADGE_ICONS[badge.icon] || Award;
            return (
              <div key={badge.id} className={`rounded-xl border p-3.5 flex items-start gap-3 ${unlocked ? 'bg-peach-bg/60 dark:bg-vermilion-950/30 border-peach-border dark:border-vermilion-800/70' : 'bg-slate-50/70 dark:bg-paper-darkElev/50 border-slate-200/70 dark:border-slate-800 opacity-65'}`}>
                <div className={`w-10 h-10 rounded-xl shrink-0 flex items-center justify-center ${unlocked ? 'bg-vermilion-500 text-white shadow-sm' : 'bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400'}`}><Icon className="w-5 h-5" aria-hidden="true" /></div>
                <div className="min-w-0"><div className="text-sm font-bold text-slate-900 dark:text-slate-100">{badge.title}</div><p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-snug">{badge.description}</p></div>
              </div>
            );
          })}
        </div>
      </section>

      {data.history.length > 0 && (
        <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 p-4 sm:p-5 shadow-soft dark:shadow-soft-dark">
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-50 mb-3">Riwayat Sesi Terbaru</h2>
          <div className="text-[11px] font-bold text-slate-400 sm:hidden mb-1 flex items-center gap-1">
            <span>Geser tabel ke kanan/kiri</span>
            <ArrowLeftRight className="w-3.5 h-3.5" aria-hidden="true" />
          </div>
          <div className="overflow-x-auto max-w-full thin-scroll">
            <table className="w-full text-left text-xs sm:text-sm min-w-[460px]">
              <thead><tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400"><th className="py-2 pr-3 font-bold">Tanggal</th><th className="py-2 pr-3 font-bold">Aksara</th><th className="py-2 pr-3 font-bold">Level</th><th className="py-2 pr-3 font-bold">Skor</th><th className="py-2 pr-3 font-bold">Akurasi</th><th className="py-2 font-bold">Durasi</th></tr></thead>
              <tbody>
                {data.history.slice(0, 8).map((s) => (
                  <tr key={s.id} className="border-b border-slate-100 dark:border-slate-800/60 last:border-b-0">
                    <td className="py-2.5 pr-3">{new Date(s.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}</td>
                    <td className="py-2.5 pr-3 font-semibold">{s.script === 'both' ? 'Gabungan' : s.script === 'kata' ? 'Katakana' : 'Hiragana'}</td>
                    <td className="py-2.5 pr-3"><span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-peach-bg text-peach-text dark:bg-vermilion-900/40 dark:text-vermilion-200">{s.levelLabel}</span></td>
                    <td className="py-2.5 pr-3 font-bold">{s.correct}/{s.total}</td>
                    <td className="py-2.5 pr-3 font-bold text-emerald-700 dark:text-emerald-400">{s.accuracy}%</td>
                    <td className="py-2.5 text-slate-500 dark:text-slate-400">{formatDuration(s.durationMs)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <BackupDataSection message={message} setMessage={setMessage} onExportJson={onExportJson} onImportJson={onImportJson} onOpenReset={() => setConfirmReset(true)} />

      <ConfirmDialog
        open={confirmReset}
        title="Reset semua progres?"
        description="Semua riwayat sesi, statistik huruf, streak, dan badge akan dihapus permanen dari browser ini."
        confirmLabel="Ya, reset semua"
        danger
        onCancel={() => setConfirmReset(false)}
        onConfirm={() => { onResetAll(); setConfirmReset(false); setSelectedKana(null); setMessage({ tone: 'success', text: 'Seluruh data progres telah direset.' }); }}
      />
    </div>
  );
}
