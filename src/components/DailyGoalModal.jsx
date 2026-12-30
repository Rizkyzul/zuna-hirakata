import { useState } from 'react';
import { Target, Lock, Bell } from 'lucide-react';
import {
  isNotificationSupported,
  requestNotificationPermission,
} from '../lib/notifications.js';

const PRESET_GOALS = [
  { val: 10, label: '10', desc: 'Santai · ~2 menit' },
  { val: 20, label: '20', desc: 'Ideal · ~4 menit' },
  { val: 30, label: '30', desc: 'Serius · ~6 menit' },
  { val: 50, label: '50', desc: 'Intensif · ~10 menit' },
];

const REMINDER_HOURS = [
  { hour: 8, label: '08:00' },
  { hour: 12, label: '12:00' },
  { hour: 18, label: '18:00' },
  { hour: 19, label: '19:00' },
  { hour: 20, label: '20:00' },
  { hour: 21, label: '21:00' },
];

/**
 * Modal onboarding pertama kali dibuka untuk menetapkan Target Harian
 * yang dikunci permanen (tidak dapat diubah dari Pengaturan).
 */
export function DailyGoalModal({ open, initialGoal = 20, onConfirm }) {
  const [selectedGoal, setSelectedGoal] = useState(initialGoal);
  const [customGoal, setCustomGoal] = useState('');
  const [useCustom, setUseCustom] = useState(false);
  const [wantReminder, setWantReminder] = useState(false);
  const [reminderHour, setReminderHour] = useState(19);
  const [submitting, setSubmitting] = useState(false);

  if (!open) return null;

  const finalGoal = useCustom
    ? Math.max(5, Math.min(200, parseInt(customGoal, 10) || 20))
    : selectedGoal;

  const notifSupported = isNotificationSupported();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    let notificationsEnabled = false;
    if (wantReminder && notifSupported) {
      const perm = await requestNotificationPermission();
      notificationsEnabled = perm === 'granted';
    }
    setSubmitting(false);
    onConfirm({
      dailyGoal: finalGoal,
      dailyGoalLocked: true,
      notificationsEnabled,
      reminderHour,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="daily-goal-modal-title"
    >
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md max-h-[92dvh] overflow-y-auto rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 shadow-2xl p-5 sm:p-6 my-auto animate-pop-in space-y-5 thin-scroll"
      >
        <div className="text-center">
          <div className="mx-auto w-12 h-12 rounded-2xl bg-peach-bg dark:bg-vermilion-900/40 text-vermilion-500 flex items-center justify-center mb-3">
            <Target className="w-6 h-6" aria-hidden="true" />
          </div>
          <h2
            id="daily-goal-modal-title"
            className="text-xl font-extrabold text-sumi dark:text-slate-50"
          >
            Tetapkan Target Harianmu
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Setiap orang punya ritme belajar berbeda. Pilih jumlah soal yang realistis untuk kamu kerjakan setiap hari.
          </p>
        </div>

        {/* Pilihan preset */}
        <div className="space-y-2.5">
          <div className="grid grid-cols-2 gap-2">
            {PRESET_GOALS.map((g) => {
              const active = !useCustom && selectedGoal === g.val;
              return (
                <button
                  key={g.val}
                  type="button"
                  onClick={() => {
                    setUseCustom(false);
                    setSelectedGoal(g.val);
                  }}
                  aria-pressed={active}
                  className={`min-h-[60px] px-3 py-2 rounded-xl border text-left transition-all ${
                    active
                      ? 'bg-vermilion-500 text-white border-vermilion-500 shadow-sm'
                      : 'bg-slate-50 dark:bg-paper-darkElev text-sumi dark:text-slate-100 border-slate-200 dark:border-slate-700 hover:border-vermilion-300'
                  }`}
                >
                  <div className="text-base font-extrabold leading-tight">{g.label} soal/hari</div>
                  <div
                    className={`text-[11px] font-medium mt-0.5 ${
                      active ? 'text-white/90' : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {g.desc}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Input kustom */}
          <div
            className={`rounded-xl border px-3 py-2 flex items-center justify-between gap-3 transition-colors ${
              useCustom
                ? 'border-vermilion-500 bg-peach-bg/40 dark:bg-vermilion-950/30'
                : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-paper-darkElev'
            }`}
          >
            <label
              htmlFor="custom-daily-goal"
              className="text-xs font-bold text-slate-700 dark:text-slate-200 shrink-0"
            >
              Atau isi sendiri:
            </label>
            <div className="flex items-center gap-1.5">
              <input
                id="custom-daily-goal"
                type="number"
                min="5"
                max="200"
                placeholder="mis. 15"
                value={customGoal}
                onFocus={() => setUseCustom(true)}
                onChange={(e) => {
                  setUseCustom(true);
                  setCustomGoal(e.target.value);
                }}
                className="w-20 min-h-[38px] px-2.5 rounded-lg bg-white dark:bg-paper-darkCard border border-slate-300 dark:border-slate-700 text-sm font-bold text-center text-sumi dark:text-slate-50 outline-none focus:border-vermilion-500"
              />
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                soal
              </span>
            </div>
          </div>
        </div>

        {/* Pengingat notifikasi browser */}
        {notifSupported && (
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-paper-darkElev p-3.5 space-y-2.5">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={wantReminder}
                onChange={(e) => setWantReminder(e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-vermilion-500 rounded"
              />
              <span className="flex-1">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-sumi dark:text-slate-100">
                  <Bell className="w-3.5 h-3.5 text-vermilion-500" aria-hidden="true" />
                  <span>Aktifkan pengingat motivasi browser</span>
                </span>
                <span className="block text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                  Jika target harianmu belum tuntas, browser akan mengirim notifikasi pengingat.
                </span>
              </span>
            </label>

            {wantReminder && (
              <div className="flex flex-wrap items-center gap-1.5 pl-6">
                <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mr-1">
                  Jam pengingat:
                </span>
                {REMINDER_HOURS.map((opt) => (
                  <button
                    key={opt.hour}
                    type="button"
                    onClick={() => setReminderHour(opt.hour)}
                    className={`px-2 py-1 rounded-lg text-[11px] font-bold border transition-colors ${
                      reminderHour === opt.hour
                        ? 'bg-sumi dark:bg-slate-100 text-white dark:text-sumi border-transparent'
                        : 'bg-white dark:bg-paper-darkCard text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Peringatan terkunci */}
        <div className="rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 px-3.5 py-2.5 flex items-start gap-2 text-xs text-amber-800 dark:text-amber-200">
          <Lock className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            <strong>Komitmen Terkunci:</strong> Setelah disimpan, target harian{' '}
            <strong>{finalGoal} soal/hari</strong> tidak bisa diubah agar konsistensimu terjaga.
          </span>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full min-h-[52px] rounded-xl bg-vermilion-500 hover:bg-vermilion-600 disabled:opacity-60 text-white font-bold text-base shadow-md shadow-vermilion-500/20 transition-all"
        >
          {submitting ? 'Menyimpan…' : `Kunci Target (${finalGoal} soal/hari) & Mulai`}
        </button>
      </form>
    </div>
  );
}
