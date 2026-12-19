import { useRef, useState } from 'react';
import {
  Flame,
  Trophy,
  Target,
  BookCheck,
  Award,
  Crown,
  Sparkles,
  Shield,
  Mic,
  Star,
  Download,
  Upload,
  Trash2,
  Volume2,
} from 'lucide-react';
import { BASIC_KANA } from '../data/kana.js';
import {
  BADGE_DEFINITIONS,
  build14DayAccuracy,
  countMastered,
  formatDuration,
  getTotalAttempts,
  getTotalCorrect,
} from '../lib/scoring.js';
import { ConfirmDialog } from './ConfirmDialog.jsx';

const BADGE_ICONS = {
  sparkles: Sparkles,
  crown: Crown,
  flame: Flame,
  award: Award,
  trophy: Trophy,
  shield: Shield,
  mic: Mic,
  star: Star,
};

function AccuracyChart({ points }) {
  const width = 560;
  const height = 170;
  const padX = 28;
  const padY = 20;
  const innerW = width - padX * 2;
  const innerH = height - padY * 2;

  const validPoints = points
    .map((p, i) => ({ ...p, x: padX + (i / (points.length - 1)) * innerW }))
    .filter((p) => p.accuracy !== null)
    .map((p) => ({
      ...p,
      y: padY + (1 - p.accuracy / 100) * innerH,
    }));

  const linePath = validPoints
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${width} ${height + 24}`}
        className="w-full min-w-[300px] h-auto"
        role="img"
        aria-label="Grafik akurasi latihan 14 hari terakhir"
      >
        {[0, 50, 100].map((tick) => {
          const y = padY + (1 - tick / 100) * innerH;
          return (
            <g key={tick}>
              <line
                x1={padX}
                x2={width - padX}
                y1={y}
                y2={y}
                stroke="currentColor"
                className="text-slate-200 dark:text-slate-800"
                strokeDasharray="4 4"
              />
              <text
                x={0}
                y={y + 4}
                fontSize="10"
                fill="currentColor"
                className="text-slate-400 dark:text-slate-500"
              >
                {tick}%
              </text>
            </g>
          );
        })}

        {validPoints.length > 1 && (
          <path
            d={linePath}
            fill="none"
            stroke="#D63B26"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {validPoints.map((p) => (
          <g key={p.date}>
            <circle cx={p.x} cy={p.y} r="5" fill="#D63B26" stroke="#FFFFFF" strokeWidth="2">
              <title>{`${p.date}: ${p.accuracy}% (${p.correct}/${p.total})`}</title>
            </circle>
          </g>
        ))}

        {/* Label tanggal dengan jarak proporsional tanpa tumpang tindih */}
        {points.map((p, i) => {
          const isLast = i === points.length - 1;
          if (!isLast && (i % 3 !== 0 || points.length - 1 - i < 2)) return null;
          const x = padX + (i / (points.length - 1)) * innerW;
          const short = p.date.slice(5); // MM-DD
          return (
            <text
              key={p.date}
              x={x}
              y={height + 14}
              textAnchor="middle"
              fontSize="10"
              fill="currentColor"
              className="text-slate-400 dark:text-slate-500"
            >
              {short}
            </text>
          );
        })}

        {validPoints.length === 0 && (
          <text
            x={width / 2}
            y={height / 2 + 4}
            textAnchor="middle"
            fontSize="12"
            fill="currentColor"
            className="text-slate-400 dark:text-slate-500"
          >
            Belum ada data sesi dalam 14 hari terakhir
          </text>
        )}
      </svg>
    </div>
  );
}

function getHeatmapCellStyle(stat) {
  if (!stat || (stat.correct === 0 && stat.wrong === 0)) {
    return 'bg-slate-100 dark:bg-paper-darkElev text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-800';
  }
  const box = stat.box || 0;
  const total = (stat.correct || 0) + (stat.wrong || 0);
  const acc = total > 0 ? stat.correct / total : 0;

  if (box >= 4 || (box >= 3 && acc >= 0.8)) {
    return 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 border-emerald-300 dark:border-emerald-800';
  }
  if (box >= 2 || acc >= 0.55) {
    return 'bg-amber-100 dark:bg-amber-950/50 text-amber-900 dark:text-amber-200 border-amber-300 dark:border-amber-800';
  }
  return 'bg-rose-100 dark:bg-rose-950/60 text-rose-900 dark:text-rose-200 border-rose-300 dark:border-rose-800';
}

export function AchievementsPage({
  data,
  onExportJson,
  onImportJson,
  onResetAll,
  onToggleFavorite,
  onSpeak,
}) {
  const fileInputRef = useRef(null);
  const [selectedKana, setSelectedKana] = useState(null);
  const [heatmapScript, setHeatmapScript] = useState('hira');
  const [message, setMessage] = useState(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const favSet = new Set(data.favorites || []);

  const fontClass = data.settings?.kanaFont === 'serif' ? 'font-kanaSerif' : 'font-kanaSans';
  const totalCorrect = getTotalCorrect(data.kanaStats);
  const totalAttempts = getTotalAttempts(data.kanaStats);
  const overallAccuracy = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0;
  const masteredCount = countMastered(data.kanaStats, 3);
  const chartPoints = build14DayAccuracy(data.history);
  const unlockedSet = new Set(data.unlockedBadges || []);

  const handleDownload = () => {
    try {
      const json = onExportJson();
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `zuna-hirakata-backup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      setMessage({ tone: 'success', text: 'Progres berhasil diekspor sebagai file JSON.' });
    } catch {
      setMessage({ tone: 'error', text: 'Gagal mengekspor data progres.' });
    }
  };

  const handleImportFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      onImportJson(text);
      setMessage({ tone: 'success', text: 'Progres berhasil diimpor dan dipulihkan.' });
    } catch {
      setMessage({ tone: 'error', text: 'File JSON tidak valid atau rusak.' });
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
            Pencapaian
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Ringkasan progres, grafik akurasi 14 hari, dan tingkat penguasaan 46 huruf dasar.
          </p>
        </div>
      </div>

      {/* Ringkasan KPI */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 p-4 shadow-soft dark:shadow-soft-dark">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-400">
            <BookCheck className="w-4 h-4 text-emerald-500" aria-hidden="true" />
            <span>Dikuasai</span>
          </div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-slate-50">
            {masteredCount}
            <span className="text-sm font-semibold text-slate-400">/46</span>
          </div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 p-4 shadow-soft dark:shadow-soft-dark">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-400">
            <Flame className="w-4 h-4 text-vermilion-500" aria-hidden="true" />
            <span>Streak Harian</span>
          </div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-slate-50">
            {data.streak?.current || 0}
            <span className="text-sm font-semibold text-slate-400"> hari</span>
          </div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 p-4 shadow-soft dark:shadow-soft-dark">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-400">
            <Target className="w-4 h-4 text-sky-500" aria-hidden="true" />
            <span>Akurasi Total</span>
          </div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-slate-50">
            {overallAccuracy}%
          </div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 p-4 shadow-soft dark:shadow-soft-dark">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-400">
            <Trophy className="w-4 h-4 text-amber-500" aria-hidden="true" />
            <span>Total Sesi</span>
          </div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-slate-50">
            {data.history.length}
          </div>
        </div>
      </div>

      {/* Grafik 14 hari */}
      <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 p-4 sm:p-5 shadow-soft dark:shadow-soft-dark">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
            Akurasi 14 Hari Terakhir
          </h2>
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {data.voiceCorrectTotal || 0} benar via suara
          </span>
        </div>
        <AccuracyChart points={chartPoints} />
      </section>

      {/* Heatmap 46 Huruf */}
      <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 p-4 sm:p-5 shadow-soft dark:shadow-soft-dark">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
              Heatmap Penguasaan (46 Huruf)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Ketuk huruf untuk melihat detail statistik &amp; dengarkan pelafalan.
            </p>
          </div>
          <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-paper-darkElev">
            <button
              type="button"
              onClick={() => setHeatmapScript('hira')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                heatmapScript === 'hira'
                  ? 'bg-white dark:bg-paper-darkCard text-slate-900 dark:text-slate-100 shadow-sm'
                  : 'text-slate-500'
              }`}
            >
              Hiragana
            </button>
            <button
              type="button"
              onClick={() => setHeatmapScript('kata')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                heatmapScript === 'kata'
                  ? 'bg-white dark:bg-paper-darkCard text-slate-900 dark:text-slate-100 shadow-sm'
                  : 'text-slate-500'
              }`}
            >
              Katakana
            </button>
          </div>
        </div>

        {/* Legenda */}
        <div className="flex flex-wrap gap-3 text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-3">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-emerald-300 dark:bg-emerald-700" /> Dikuasai
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-amber-300 dark:bg-amber-700" /> Belajar
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-rose-300 dark:bg-rose-700" /> Lemah
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-slate-200 dark:bg-slate-700" /> Belum dilatih
          </span>
        </div>

        <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-1.5 sm:gap-2">
          {BASIC_KANA.map((item) => {
            const stat = data.kanaStats?.[item.id];
            const isSelected = selectedKana?.id === item.id;
            const isFav = favSet.has(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSelectedKana(item);
                  onSpeak?.(item.hira);
                }}
                className={`relative min-h-[52px] rounded-xl border flex flex-col items-center justify-center p-1 transition-all ${getHeatmapCellStyle(
                  stat
                )} ${isSelected ? 'ring-2 ring-vermilion-500 scale-[1.03]' : ''}`}
                aria-label={`${item.romaji}: ${stat?.correct || 0} benar, ${stat?.wrong || 0} salah${
                  isFav ? ', favorit' : ''
                }`}
              >
                {isFav && (
                  <Star
                    className="absolute top-1 right-1 w-2.5 h-2.5 text-amber-500 fill-amber-500"
                    aria-hidden="true"
                  />
                )}
                <span lang="ja" className={`${fontClass} text-lg font-medium leading-none`}>
                  {heatmapScript === 'kata' ? item.kata : item.hira}
                </span>
                <span className="text-[10px] font-bold uppercase opacity-75 mt-1">
                  {item.romaji}
                </span>
              </button>
            );
          })}
        </div>

        {selectedKana && (() => {
          const s = data.kanaStats?.[selectedKana.id] || {
            correct: 0,
            wrong: 0,
            streak: 0,
            box: 0,
          };
          const isFav = favSet.has(selectedKana.id);
          return (
            <div className="mt-4 rounded-xl bg-slate-50 dark:bg-paper-darkElev border border-slate-200 dark:border-slate-800 p-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span lang="ja" className={`${fontClass} text-3xl text-slate-900 dark:text-slate-50`}>
                  {selectedKana.hira} / {selectedKana.kata}
                </span>
                <div>
                  <div className="text-sm font-extrabold uppercase text-slate-900 dark:text-slate-50">
                    {selectedKana.romaji}{' '}
                    {selectedKana.alt?.length > 0 && (
                      <span className="text-xs font-medium text-slate-500 normal-case">
                        (alt: {selectedKana.alt.join(', ')})
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400">
                    Benar: <strong>{s.correct}</strong> · Salah: <strong>{s.wrong}</strong> · Box Leitner:{' '}
                    <strong>{s.box}/5</strong>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {onToggleFavorite && (
                  <button
                    type="button"
                    onClick={() => onToggleFavorite(selectedKana.id)}
                    aria-pressed={isFav}
                    className={`min-h-[40px] px-3 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 transition-colors ${
                      isFav
                        ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-300 dark:border-amber-700 text-amber-700 dark:text-amber-300'
                        : 'bg-white dark:bg-paper-darkCard border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    <Star className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} aria-hidden="true" />
                    <span>{isFav ? 'Difavoritkan' : 'Favoritkan'}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onSpeak?.(selectedKana.hira)}
                  className="min-h-[40px] px-3 rounded-xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-700 text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <Volume2 className="w-4 h-4 text-vermilion-500" aria-hidden="true" />
                  <span>Dengarkan</span>
                </button>
              </div>
            </div>
          );
        })()}
      </section>

      {/* Badge Pencapaian */}
      <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 p-4 sm:p-5 shadow-soft dark:shadow-soft-dark">
        <h2 className="text-base font-bold text-slate-900 dark:text-slate-50 mb-3">
          Badge Pencapaian ({unlockedSet.size}/{BADGE_DEFINITIONS.length})
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {BADGE_DEFINITIONS.map((badge) => {
            const unlocked = unlockedSet.has(badge.id);
            const Icon = BADGE_ICONS[badge.icon] || Award;
            return (
              <div
                key={badge.id}
                className={`rounded-xl border p-3.5 flex items-start gap-3 transition-all ${
                  unlocked
                    ? 'bg-peach-bg/60 dark:bg-vermilion-950/30 border-peach-border dark:border-vermilion-800/70'
                    : 'bg-slate-50/70 dark:bg-paper-darkElev/50 border-slate-200/70 dark:border-slate-800 opacity-65'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl shrink-0 flex items-center justify-center ${
                    unlocked
                      ? 'bg-vermilion-500 text-white shadow-sm'
                      : 'bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                  }`}
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {badge.title}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-snug">
                    {badge.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Riwayat Sesi Terbaru */}
      {data.history.length > 0 && (
        <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 p-4 sm:p-5 shadow-soft dark:shadow-soft-dark">
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-50 mb-3">
            Riwayat Sesi Terbaru
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm min-w-[460px]">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                  <th className="py-2 pr-3 font-bold">Tanggal</th>
                  <th className="py-2 pr-3 font-bold">Aksara</th>
                  <th className="py-2 pr-3 font-bold">Level</th>
                  <th className="py-2 pr-3 font-bold">Skor</th>
                  <th className="py-2 pr-3 font-bold">Akurasi</th>
                  <th className="py-2 font-bold">Durasi</th>
                </tr>
              </thead>
              <tbody>
                {data.history.slice(0, 8).map((s) => (
                  <tr key={s.id} className="border-b border-slate-100 dark:border-slate-800/60 last:border-b-0">
                    <td className="py-2.5 pr-3 text-slate-600 dark:text-slate-300">
                      {new Date(s.date).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                      })}
                    </td>
                    <td className="py-2.5 pr-3 font-semibold">
                      {s.script === 'both'
                        ? 'Gabungan'
                        : s.script === 'kata'
                        ? 'Katakana'
                        : 'Hiragana'}
                    </td>
                    <td className="py-2.5 pr-3">
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-peach-bg text-peach-text dark:bg-vermilion-900/40 dark:text-vermilion-200">
                        {s.levelLabel}
                      </span>
                    </td>
                    <td className="py-2.5 pr-3 font-bold">
                      {s.correct}/{s.total}
                    </td>
                    <td className="py-2.5 pr-3 font-bold text-emerald-700 dark:text-emerald-400">
                      {s.accuracy}%
                    </td>
                    <td className="py-2.5 text-slate-500 dark:text-slate-400">
                      {formatDuration(s.durationMs)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Ekspor / Impor / Reset */}
      <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 p-4 sm:p-5 shadow-soft dark:shadow-soft-dark">
        <h2 className="text-base font-bold text-slate-900 dark:text-slate-50 mb-1">
          Kelola Data Lokal
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-3.5">
          Seluruh progres tersimpan di browser perangkat ini (<code className="text-[11px]">zuna-hirakata:v1</code>). Cadangkan atau pindahkan kapan saja lewat JSON.
        </p>

        {message && (
          <div
            role="status"
            className={`mb-3 px-3 py-2 rounded-xl text-xs font-semibold border ${
              message.tone === 'success'
                ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
                : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200'
            }`}
          >
            {message.text}
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-2.5">
          <button
            type="button"
            onClick={handleDownload}
            className="flex-1 min-h-[46px] px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-paper-darkElev hover:bg-slate-100 dark:hover:bg-slate-800 text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Ekspor JSON</span>
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportFile}
            className="sr-only"
            aria-label="Pilih file backup JSON"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex-1 min-h-[46px] px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-paper-darkElev hover:bg-slate-100 dark:hover:bg-slate-800 text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Upload className="w-4 h-4" aria-hidden="true" />
            <span>Impor JSON</span>
          </button>

          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="min-h-[46px] px-4 rounded-xl border border-rose-200 dark:border-rose-900 bg-rose-50/70 dark:bg-rose-950/30 hover:bg-rose-100 dark:hover:bg-rose-950/60 text-rose-700 dark:text-rose-300 text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Trash2 className="w-4 h-4" aria-hidden="true" />
            <span>Reset Data</span>
          </button>
        </div>
      </section>

      <ConfirmDialog
        open={confirmReset}
        title="Reset semua progres?"
        description="Semua riwayat sesi, statistik huruf, streak, dan badge akan dihapus permanen dari browser ini."
        confirmLabel="Ya, reset semua"
        danger
        onCancel={() => setConfirmReset(false)}
        onConfirm={() => {
          onResetAll();
          setConfirmReset(false);
          setSelectedKana(null);
          setMessage({ tone: 'success', text: 'Seluruh data progres telah direset.' });
        }}
      />
    </div>
  );
}
