import { useEffect, useRef, useState } from 'react';
import { X, Volume2, Lock, Bell } from 'lucide-react';
import {
  buildMotivationalMessage,
  getNotificationPermission,
  isNotificationSupported,
  requestNotificationPermission,
  sendBrowserNotification,
} from '../lib/notifications.js';

function ToggleRow({ id, label, description, checked, onChange }) {
  return (
    <div className="flex items-start justify-between gap-4 py-3 border-b border-slate-100 dark:border-slate-800/80 last:border-b-0">
      <label htmlFor={id} className="flex-1 cursor-pointer">
        <span className="block text-sm font-semibold text-slate-900 dark:text-slate-100">
          {label}
        </span>
        {description && (
          <span className="block text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
            {description}
          </span>
        )}
      </label>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative shrink-0 w-12 h-7 rounded-full transition-colors mt-0.5 ${
          checked ? 'bg-vermilion-500' : 'bg-slate-300 dark:bg-slate-700'
        }`}
      >
        <span
          className={`block w-5 h-5 rounded-full bg-white shadow-sm transform transition-transform ${
            checked ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  );
}

export function SettingsPanel({ open, settings, onUpdate, onClose, onTestSpeak }) {
  const closeBtnRef = useRef(null);
  const [notifFeedback, setNotifFeedback] = useState(null);
  const notifPerm = getNotificationPermission();
  const notifSupported = isNotificationSupported();

  const handleEnableNotifications = async () => {
    const perm = await requestNotificationPermission();
    if (perm === 'granted') {
      onUpdate({ notificationsEnabled: true });
      setNotifFeedback('Pengingat motivasi browser aktif!');
    } else if (perm === 'denied') {
      onUpdate({ notificationsEnabled: false });
      setNotifFeedback('Izin notifikasi ditolak di pengaturan browser.');
    } else {
      setNotifFeedback('Browser ini belum mendukung notifikasi.');
    }
  };

  const handleTestNotification = () => {
    const res = sendBrowserNotification(
      'zuna HiraKata',
      buildMotivationalMessage({ remaining: settings.dailyGoal || 20, goal: settings.dailyGoal || 20 })
    );
    setNotifFeedback(
      res.ok
        ? 'Notifikasi tes terkirim!'
        : 'Aktifkan izin notifikasi terlebih dahulu.'
    );
  };

  useEffect(() => {
    if (!open) return undefined;
    closeBtnRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-[2px] animate-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md h-full bg-white dark:bg-paper-darkCard border-l border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col safe-top safe-bottom animate-drawer-in">
        {/* Header */}
        <div className="flex items-center justify-between px-5 h-16 border-b border-slate-200 dark:border-slate-800 shrink-0">
          <h2 id="settings-title" className="text-lg font-extrabold text-slate-900 dark:text-slate-50">
            Pengaturan
          </h2>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className="h-10 w-10 rounded-xl inline-flex items-center justify-center text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Tutup pengaturan"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-6 thin-scroll">
          {/* Jumlah soal per sesi */}
          <fieldset>
            <legend className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              Jumlah Soal per Sesi
            </legend>
            <div className="grid grid-cols-4 gap-2">
              {[
                { val: 10, label: '10' },
                { val: 20, label: '20' },
                { val: 50, label: '50' },
                { val: 0, label: '∞' },
              ].map((opt) => {
                const active = settings.sessionLength === opt.val;
                return (
                  <button
                    key={opt.val}
                    type="button"
                    onClick={() => onUpdate({ sessionLength: opt.val })}
                    aria-pressed={active}
                    className={`min-h-[44px] rounded-xl text-sm font-bold border transition-colors ${
                      active
                        ? 'bg-vermilion-500 text-white border-vermilion-500'
                        : 'bg-slate-50 dark:bg-paper-darkElev text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
                    }`}
                    title={opt.val === 0 ? 'Tanpa batas' : `${opt.label} soal`}
                  >
                    {opt.val === 0 ? 'Tanpa batas' : opt.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Target harian (Terkunci) */}
          <div className="rounded-xl bg-slate-50 dark:bg-paper-darkElev border border-slate-200/80 dark:border-slate-700 p-3.5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <Lock className="w-3.5 h-3.5 text-amber-500" aria-hidden="true" />
                <span>Target Harian (Terkunci)</span>
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-peach-bg text-peach-text dark:bg-vermilion-900/40 dark:text-vermilion-200">
                {settings.dailyGoal || 20} soal/hari
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
              Target ini dikunci sejak awal agar komitmen belajarmu tetap konsisten dan tidak bisa diubah.
            </p>
          </div>

          {/* Pengingat Motivasi Browser */}
          {notifSupported && (
            <div className="space-y-2.5">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Pengingat Motivasi Browser
              </h3>
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-paper-darkElev p-3.5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-sumi dark:text-slate-100">
                    <Bell className="w-4 h-4 text-vermilion-500" aria-hidden="true" />
                    <span>
                      Status:{' '}
                      {notifPerm === 'granted' && settings.notificationsEnabled
                        ? 'Aktif'
                        : notifPerm === 'denied'
                        ? 'Diblokir browser'
                        : 'Belum aktif'}
                    </span>
                  </span>
                  {notifPerm === 'granted' && settings.notificationsEnabled ? (
                    <button
                      type="button"
                      onClick={() => onUpdate({ notificationsEnabled: false })}
                      className="text-xs font-bold text-slate-500 hover:text-rose-500"
                    >
                      Nonaktifkan
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleEnableNotifications}
                      className="min-h-[34px] px-3 rounded-lg bg-vermilion-500 hover:bg-vermilion-600 text-white text-xs font-bold"
                    >
                      Aktifkan
                    </button>
                  )}
                </div>

                {notifPerm === 'granted' && settings.notificationsEnabled && (
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mr-1">
                        Jam pengingat:
                      </span>
                      {[8, 12, 18, 19, 20, 21].map((h) => (
                        <button
                          key={h}
                          type="button"
                          onClick={() => onUpdate({ reminderHour: h })}
                          className={`px-2 py-1 rounded-lg text-[11px] font-bold border ${
                            (settings.reminderHour ?? 19) === h
                              ? 'bg-sumi dark:bg-slate-100 text-white dark:text-sumi border-transparent'
                              : 'bg-white dark:bg-paper-darkCard text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                          }`}
                        >
                          {String(h).padStart(2, '0')}:00
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={handleTestNotification}
                      className="w-full min-h-[38px] rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-paper-darkCard text-xs font-bold text-sumi dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    >
                      Kirim Notifikasi Tes
                    </button>
                  </div>
                )}

                {notifFeedback && (
                  <p className="text-[11px] font-semibold text-vermilion-600 dark:text-vermilion-300">
                    {notifFeedback}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Tema */}
          <fieldset>
            <legend className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              Tampilan Tema
            </legend>
            <div className="grid grid-cols-3 gap-2">
              {[
                { val: 'system', label: 'Sistem' },
                { val: 'light', label: 'Terang' },
                { val: 'dark', label: 'Gelap' },
              ].map((opt) => {
                const active = settings.theme === opt.val;
                return (
                  <button
                    key={opt.val}
                    type="button"
                    onClick={() => onUpdate({ theme: opt.val })}
                    aria-pressed={active}
                    className={`min-h-[44px] rounded-xl text-sm font-bold border transition-colors ${
                      active
                        ? 'bg-vermilion-500 text-white border-vermilion-500'
                        : 'bg-slate-50 dark:bg-paper-darkElev text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Font Kana */}
          <fieldset>
            <legend className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              Gaya Font Kana
            </legend>
            <div className="grid grid-cols-2 gap-2">
              {[
                { val: 'sans', label: 'Noto Sans JP', sample: 'あ', cls: 'font-kanaSans' },
                { val: 'serif', label: 'Noto Serif JP', sample: 'あ', cls: 'font-kanaSerif' },
              ].map((opt) => {
                const active = settings.kanaFont === opt.val;
                return (
                  <button
                    key={opt.val}
                    type="button"
                    onClick={() => onUpdate({ kanaFont: opt.val })}
                    aria-pressed={active}
                    className={`min-h-[54px] px-3 rounded-xl border flex items-center justify-center gap-2.5 transition-colors ${
                      active
                        ? 'bg-peach-bg dark:bg-vermilion-900/40 text-peach-text dark:text-vermilion-200 border-vermilion-400'
                        : 'bg-slate-50 dark:bg-paper-darkElev text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    <span className={`${opt.cls} text-2xl leading-none`}>{opt.sample}</span>
                    <span className="text-xs font-bold">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Pengenalan Suara & Pelafalan */}
          <div className="space-y-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Suara &amp; Pelafalan
            </h3>
            <fieldset>
              <legend className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-2">
                Bahasa Pengenalan Suara
              </legend>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { val: 'ja-JP', label: 'Jepang (ja-JP)' },
                  { val: 'id-ID', label: 'Indonesia (id-ID)' },
                ].map((opt) => {
                  const active = settings.speechLang === opt.val;
                  return (
                    <button
                      key={opt.val}
                      type="button"
                      onClick={() => onUpdate({ speechLang: opt.val })}
                      aria-pressed={active}
                      className={`min-h-[44px] px-2 rounded-xl text-xs font-bold border transition-colors ${
                        active
                          ? 'bg-vermilion-500 text-white border-vermilion-500'
                          : 'bg-slate-50 dark:bg-paper-darkElev text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1.5">
                Gunakan <strong>id-ID</strong> bila <strong>ja-JP</strong> kurang akurat menangkap suara di perangkatmu.
              </p>
            </fieldset>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="speech-rate-range"
                  className="text-sm font-semibold text-slate-900 dark:text-slate-100"
                >
                  Kecepatan Pelafalan
                </label>
                <span className="text-xs font-bold text-vermilion-600 dark:text-vermilion-300">
                  {Number(settings.speechRate).toFixed(1)}×
                </span>
              </div>
              <div className="flex items-center gap-3">
                <input
                  id="speech-rate-range"
                  type="range"
                  min="0.6"
                  max="1.3"
                  step="0.1"
                  value={settings.speechRate}
                  onChange={(e) => onUpdate({ speechRate: parseFloat(e.target.value) })}
                  className="flex-1 accent-vermilion-500 h-2 rounded-lg cursor-pointer"
                />
                <button
                  type="button"
                  onClick={() => onTestSpeak('こんにちは')}
                  className="min-h-[40px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-paper-darkElev text-xs font-bold inline-flex items-center gap-1.5 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Tes</span>
                </button>
              </div>
            </div>
          </div>

          {/* Toggle Perilaku & Dataset */}
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
              Latihan &amp; Dataset
            </h3>
            <ToggleRow
              id="opt-sound-fx"
              label='Efek suara "ding"'
              description="Mainkan nada lembut saat jawaban benar atau salah."
              checked={settings.soundEffects}
              onChange={(v) => onUpdate({ soundEffects: v })}
            />
            <ToggleRow
              id="opt-retry"
              label="Kesempatan coba lagi 1×"
              description="Jika jawaban pertama salah, kamu boleh mencoba sekali lagi."
              checked={settings.allowRetryOnce}
              onChange={(v) => onUpdate({ allowRetryOnce: v })}
            />
            <ToggleRow
              id="opt-dakuten"
              label="Sertakan Dakuten & Handakuten"
              description="Tambah baris GA, ZA, DA, BA, PA (25 huruf)."
              checked={settings.includeDakuten}
              onChange={(v) => onUpdate({ includeDakuten: v })}
            />
            <ToggleRow
              id="opt-yoon"
              label="Sertakan Yoon (bunyi majemuk)"
              description="Tambah baris KYA, SHA, CHA, NYA, dll. (33 bunyi)."
              checked={settings.includeYoon}
              onChange={(v) => onUpdate({ includeYoon: v })}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-slate-200 dark:border-slate-800 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="w-full min-h-[48px] rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-bold text-sm hover:opacity-90 transition-opacity"
          >
            Selesai
          </button>
        </div>
      </div>
    </div>
  );
}
