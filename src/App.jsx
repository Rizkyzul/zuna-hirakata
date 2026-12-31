import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { useAppStore } from './hooks/useLocalStorage.js';
import { useSpeechSynthesis } from './hooks/useSpeechSynthesis.js';
import { getTodayKey } from './lib/scoring.js';
import {
  buildMotivationalMessage,
  sendBrowserNotification,
} from './lib/notifications.js';
import { Header } from './components/Header.jsx';
import { SettingsPanel } from './components/SettingsPanel.jsx';
import { DailyGoalModal } from './components/DailyGoalModal.jsx';
import { CoffeeDonationModal, CoffeeSupportBanner } from './components/CoffeeDonation.jsx';
import { Home } from './pages/Home.jsx';
import { Quiz } from './pages/Quiz.jsx';
import { WritePractice } from './pages/WritePractice.jsx';
import { Achievements } from './pages/Achievements.jsx';
import { Guide } from './pages/Guide.jsx';

export default function App() {
  const store = useAppStore();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [coffeeOpen, setCoffeeOpen] = useState(false);
  const [reminderDismissed, setReminderDismissed] = useState(false);
  const tts = useSpeechSynthesis({ rate: store.settings?.speechRate || 0.9 });

  const handleToggleTheme = () => {
    const isCurrentlyDark = document.documentElement.classList.contains('dark');
    store.updateSettings({ theme: isCurrentlyDark ? 'light' : 'dark' });
  };

  const todayKey = getTodayKey();
  const todayCount =
    store.data.dailyProgress?.date === todayKey
      ? store.data.dailyProgress.count || 0
      : 0;
  const dailyGoal = store.settings.dailyGoal || 20;
  const remaining = Math.max(0, dailyGoal - todayCount);
  const reminderHour = store.settings.reminderHour ?? 19;
  const isPastReminderHour = new Date().getHours() >= reminderHour;
  const showInAppReminder =
    store.settings.dailyGoalLocked &&
    remaining > 0 &&
    isPastReminderHour &&
    !reminderDismissed;

  // Cek otomatis & kirim push notification browser bila hari ini target belum tercapai
  useEffect(() => {
    if (!store.settings.dailyGoalLocked) return undefined;
    if (!store.settings.notificationsEnabled) return undefined;

    const checkAndPush = () => {
      const now = new Date();
      const key = getTodayKey(now);
      const count =
        store.data.dailyProgress?.date === key
          ? store.data.dailyProgress.count || 0
          : 0;
      const goal = store.settings.dailyGoal || 20;
      const left = goal - count;
      if (left <= 0) return;
      if (now.getHours() < (store.settings.reminderHour ?? 19)) return;
      if (store.settings.lastReminderDate === key) return;

      const msg = buildMotivationalMessage({
        remaining: left,
        goal,
        streak: store.data.streak?.current || 0,
      });
      const res = sendBrowserNotification('zuna HiraKata · Pengingat Harian', msg);
      if (res.ok) {
        store.updateSettings({ lastReminderDate: key });
      }
    };

    checkAndPush();
    const interval = window.setInterval(checkAndPush, 60_000);
    return () => window.clearInterval(interval);
  }, [
    store.settings.dailyGoalLocked,
    store.settings.notificationsEnabled,
    store.settings.dailyGoal,
    store.settings.reminderHour,
    store.settings.lastReminderDate,
    store.data.dailyProgress,
    store.data.streak,
    store.updateSettings,
  ]);

  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <div className="min-h-[100dvh] flex flex-col text-sumi dark:text-[#F4F1EC]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:rounded-xl focus:bg-vermilion-500 focus:text-white focus:font-bold"
        >
          Lewati ke konten utama
        </a>

        <Header
          theme={store.settings.theme}
          onToggleTheme={handleToggleTheme}
          onOpenSettings={() => setSettingsOpen(true)}
          onOpenCoffee={() => setCoffeeOpen(true)}
        />

        {showInAppReminder && (
          <div className="mx-auto max-w-5xl w-full px-3 sm:px-5 pt-3">
            <div className="rounded-xl bg-peach-bg dark:bg-vermilion-950/50 border border-peach-border dark:border-vermilion-800/70 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-peach-text dark:text-vermilion-200">
              <span>
                Semangat! Tinggal <strong>{remaining} soal</strong> lagi untuk menuntaskan target harian ({dailyGoal} soal) hari ini.
              </span>
              <button
                type="button"
                onClick={() => setReminderDismissed(true)}
                className="text-[11px] font-bold underline underline-offset-2 opacity-80 hover:opacity-100"
              >
                Tutup
              </button>
            </div>
          </div>
        )}

        {store.storageWarning && (
          <div role="alert" className="mx-auto max-w-5xl w-full px-4 pt-3">
            <div className="rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 px-3.5 py-2 text-xs font-semibold text-amber-800 dark:text-amber-200">
              {store.storageWarning}
            </div>
          </div>
        )}

        <main
          id="main-content"
          className="flex-1 w-full px-3 sm:px-5 py-5 sm:py-7 safe-bottom"
        >
          <Routes>
            <Route
              path="/"
              element={<Home data={store.data} onUpdateSettings={store.updateSettings} />}
            />
            <Route
              path="/latihan"
              element={
                <Quiz
                  data={store.data}
                  onUpdateSettings={store.updateSettings}
                  onRecordAnswer={store.recordAnswer}
                  onToggleFavorite={store.toggleFavorite}
                  onFinishSession={store.finishSession}
                />
              }
            />
            <Route
              path="/menulis"
              element={
                <WritePractice
                  data={store.data}
                  onToggleFavorite={store.toggleFavorite}
                />
              }
            />
            <Route
              path="/pencapaian"
              element={
                <Achievements
                  data={store.data}
                  onExportJson={store.exportJson}
                  onImportJson={store.importJson}
                  onResetAll={store.resetAll}
                  onToggleFavorite={store.toggleFavorite}
                />
              }
            />
            <Route
              path="/panduan"
              element={<Guide settings={store.settings} />}
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <footer className="py-5 px-3 sm:px-5 text-center text-[11px] font-medium text-slate-500 dark:text-[#A6B0CE] border-t border-slate-200/70 dark:border-[#27345A]">
          <CoffeeSupportBanner appName="zuna HiraKata" onOpen={() => setCoffeeOpen(true)} />
          <div>
            zuna HiraKata · Tema Gunung Fuji ·{' '}
            <a
              href="https://zuna-jft.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-teal-600 dark:text-teal-300 hover:underline inline-flex items-center gap-0.5"
            >
              zuna JFT &amp; SSW <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>{' '}
            ·{' '}
            <a
              href="https://zuna-jlpt.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-vermilion-600 dark:text-rose-300 hover:underline inline-flex items-center gap-0.5"
            >
              zuna JLPT (N5–N1) <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        </footer>

        <SettingsPanel
          open={settingsOpen}
          settings={store.settings}
          onUpdate={store.updateSettings}
          onClose={() => setSettingsOpen(false)}
          onTestSpeak={tts.speak}
        />

        <CoffeeDonationModal
          open={coffeeOpen}
          onClose={() => setCoffeeOpen(false)}
          appName="zuna HiraKata"
        />

        {/* Modal Target Harian pertama kali buka (dikunci setelah disimpan) */}
        <DailyGoalModal
          open={!store.settings.dailyGoalLocked}
          initialGoal={store.settings.dailyGoal || 20}
          onConfirm={(patch) => store.updateSettings(patch)}
        />
      </div>
    </BrowserRouter>
  );
}
