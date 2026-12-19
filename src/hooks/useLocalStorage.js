import { useCallback, useEffect, useRef, useState } from 'react';
import {
  loadStorage,
  saveStorage,
  recordSessionResult,
  applyAnswerStat,
  toggleFavoriteKana,
  exportProgressJson,
  importProgressJson,
  resetStorageData,
} from '../lib/storage.js';

/**
 * State global tersinkron ke localStorage ("zuna-hirakata:v1").
 */
export function useAppStore() {
  const [data, setData] = useState(() => loadStorage());
  const [storageWarning, setStorageWarning] = useState(null);
  const dataRef = useRef(data);
  dataRef.current = data;

  // Sinkronkan tema (terang / gelap / sistem) ke <html>
  useEffect(() => {
    const theme = data.settings?.theme || 'system';
    const root = document.documentElement;
    const mq = window.matchMedia?.('(prefers-color-scheme: dark)');

    const applyTheme = () => {
      const dark = theme === 'dark' || (theme === 'system' && Boolean(mq?.matches));
      root.classList.toggle('dark', dark);
    };

    applyTheme();
    if (theme === 'system' && mq?.addEventListener) {
      mq.addEventListener('change', applyTheme);
      return () => mq.removeEventListener('change', applyTheme);
    }
    return undefined;
  }, [data.settings?.theme]);

  // Simpan setiap perubahan ke localStorage
  useEffect(() => {
    const res = saveStorage(data);
    if (!res.ok) {
      setStorageWarning(res.error);
    } else {
      setStorageWarning(null);
    }
  }, [data]);

  const updateSettings = useCallback((patch) => {
    setData((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        ...(typeof patch === 'function' ? patch(prev.settings) : patch),
      },
    }));
  }, []);

  const recordAnswer = useCallback((kanaId, isCorrect, usedVoice = false) => {
    setData((prev) => applyAnswerStat(prev, kanaId, isCorrect, usedVoice));
  }, []);

  const toggleFavorite = useCallback((kanaId) => {
    setData((prev) => toggleFavoriteKana(prev, kanaId));
  }, []);

  const finishSession = useCallback((session) => {
    const res = recordSessionResult(dataRef.current, session);
    setData(res.data);
    return res.newlyUnlocked;
  }, []);

  const exportJson = useCallback(() => exportProgressJson(data), [data]);

  const importJson = useCallback((jsonText) => {
    const next = importProgressJson(jsonText);
    setData(next);
    return next;
  }, []);

  const resetAll = useCallback(() => {
    const fresh = resetStorageData();
    setData(fresh);
  }, []);

  return {
    data,
    settings: data.settings,
    storageWarning,
    updateSettings,
    recordAnswer,
    toggleFavorite,
    finishSession,
    exportJson,
    importJson,
    resetAll,
  };
}
