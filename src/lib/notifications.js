/**
 * Helper notifikasi motivasi browser menggunakan Web Notifications API.
 */
export function isNotificationSupported() {
  return typeof window !== 'undefined' && 'Notification' in window;
}

export function getNotificationPermission() {
  if (!isNotificationSupported()) return 'unsupported';
  return window.Notification.permission;
}

export async function requestNotificationPermission() {
  if (!isNotificationSupported()) return 'unsupported';
  try {
    const result = await window.Notification.requestPermission();
    return result;
  } catch {
    return 'denied';
  }
}

export function buildMotivationalMessage({ remaining, goal, streak = 0 }) {
  const safeRemaining = Math.max(1, remaining || goal || 20);
  const templates = [
    `Tinggal ${safeRemaining} soal lagi untuk menuntaskan target ${goal} soal hari ini. Ayo lanjut sebentar!`,
    streak > 0
      ? `Jangan biarkan streak ${streak} harimu putus! Luangkan 2 menit untuk ${safeRemaining} soal lagi.`
      : `Langkah kecil setiap hari bikin hafalan menempel. Selesaikan ${safeRemaining} soal hari ini!`,
    `Sedikit demi sedikit jadi bukit. Masih ada ${safeRemaining} soal menunggumu di zuna HiraKata.`,
    `Sudah siap latihan? ${safeRemaining} soal lagi dan target harianmu tuntas!`,
  ];
  return templates[Math.floor(Math.random() * templates.length)];
}

export function sendBrowserNotification(title, body) {
  if (!isNotificationSupported()) return { ok: false, reason: 'unsupported' };
  if (window.Notification.permission !== 'granted') {
    return { ok: false, reason: 'permission-required' };
  }
  try {
    const n = new window.Notification(title, {
      body,
      icon: '/favicon.svg',
      badge: '/favicon.svg',
      tag: 'zuna-hirakata-daily-reminder',
    });
    n.onclick = () => {
      window.focus?.();
      n.close?.();
    };
    return { ok: true };
  } catch {
    return { ok: false, reason: 'failed' };
  }
}
