import { useCallback, useEffect, useRef, useState } from 'react';

const getRecognitionCtor = () => {
  if (typeof window === 'undefined') return null;
  return window.SpeechRecognition || window.webkitSpeechRecognition || null;
};

const ERROR_MESSAGES = {
  'not-allowed': 'Izin mikrofon ditolak. Aktifkan izin mikrofon di pengaturan browser.',
  'service-not-allowed': 'Layanan pengenalan suara diblokir di browser ini.',
  'no-speech': 'Tidak terdengar, coba lagi.',
  'audio-capture': 'Mikrofon tidak ditemukan atau sedang dipakai aplikasi lain.',
  network: 'Gangguan jaringan saat memproses suara. Periksa koneksi internet.',
  'bad-grammar': 'Gagal memahami ucapan, coba lagi.',
  aborted: 'Jawaban tadi dibatalkan. Silakan jawab lagi.',
};

/**
 * Hook Web Speech API (SpeechRecognition) dengan satu sesi aktif,
 * maxAlternatives = 5, interimResults = false, dan pembersihan listener saat unmount.
 */
export function useSpeechRecognition({ lang = 'ja-JP', onResult, onStatus } = {}) {
  const [isListening, setIsListening] = useState(false);
  const [error, setError] = useState(null);
  const [lastAlternatives, setLastAlternatives] = useState([]);

  const isSupported = Boolean(getRecognitionCtor());
  const recognitionRef = useRef(null);
  const manualAbortRef = useRef(false);
  const onResultRef = useRef(onResult);
  const onStatusRef = useRef(onStatus);

  useEffect(() => {
    onResultRef.current = onResult;
  }, [onResult]);

  useEffect(() => {
    onStatusRef.current = onStatus;
  }, [onStatus]);

  const cleanupInstance = useCallback((instance) => {
    if (!instance) return;
    instance.onstart = null;
    instance.onresult = null;
    instance.onerror = null;
    instance.onend = null;
  }, []);

  const abort = useCallback(
    (silent = false) => {
      const instance = recognitionRef.current;
      if (instance) {
        manualAbortRef.current = true;
        try {
          instance.abort();
        } catch {
          // Abaikan bila sudah berhenti
        }
        cleanupInstance(instance);
        recognitionRef.current = null;
      }
      setIsListening(false);
      if (!silent) {
        const msg = 'Jawaban tadi dibatalkan. Silakan jawab lagi.';
        setError(null);
        onStatusRef.current?.(msg, 'info');
      }
    },
    [cleanupInstance]
  );

  const stop = useCallback(() => {
    const instance = recognitionRef.current;
    if (instance) {
      try {
        instance.stop();
      } catch {
        // Abaikan bila sudah berhenti
      }
    }
  }, []);

  const start = useCallback(() => {
    const Ctor = getRecognitionCtor();
    if (!Ctor) {
      const msg =
        'Browser ini belum mendukung pengenalan suara. Kamu tetap bisa menjawab dengan mengetik.';
      setError(msg);
      onStatusRef.current?.(msg, 'warning');
      return false;
    }

    // Pastikan hanya satu sesi rekam aktif
    if (recognitionRef.current) {
      abort(true);
    }

    setError(null);
    setLastAlternatives([]);
    manualAbortRef.current = false;

    const recognition = new Ctor();
    recognition.lang = lang;
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 5;

    recognition.onstart = () => {
      setIsListening(true);
      onStatusRef.current?.('Mendengarkan… Ucapkan bunyi hurufnya sekarang.', 'info');
    };

    recognition.onresult = (event) => {
      const resultList = event.results?.[0];
      const alts = [];
      if (resultList) {
        for (let i = 0; i < resultList.length; i += 1) {
          const transcript = resultList[i]?.transcript?.trim();
          if (transcript && !alts.includes(transcript)) {
            alts.push(transcript);
          }
        }
      }
      setLastAlternatives(alts);
      if (alts.length > 0) {
        onResultRef.current?.(alts);
      } else {
        const msg = 'Tidak terdengar, coba lagi.';
        setError(msg);
        onStatusRef.current?.(msg, 'warning');
      }
    };

    recognition.onerror = (event) => {
      const code = event?.error;
      if (code === 'aborted' && manualAbortRef.current) {
        return;
      }
      const msg = ERROR_MESSAGES[code] || 'Terjadi kesalahan saat merekam. Coba lagi.';
      setError(msg);
      onStatusRef.current?.(msg, code === 'not-allowed' || code === 'audio-capture' ? 'error' : 'warning');
    };

    recognition.onend = () => {
      cleanupInstance(recognition);
      if (recognitionRef.current === recognition) {
        recognitionRef.current = null;
      }
      setIsListening(false);
    };

    recognitionRef.current = recognition;

    try {
      recognition.start();
      return true;
    } catch {
      cleanupInstance(recognition);
      recognitionRef.current = null;
      setIsListening(false);
      const msg = 'Mikrofon gagal dimulai. Coba tekan tombol suara sekali lagi.';
      setError(msg);
      onStatusRef.current?.(msg, 'error');
      return false;
    }
  }, [lang, abort, cleanupInstance]);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        manualAbortRef.current = true;
        try {
          recognitionRef.current.abort();
        } catch {
          // ignore
        }
        cleanupInstance(recognitionRef.current);
        recognitionRef.current = null;
      }
    };
  }, [cleanupInstance]);

  const clearError = useCallback(() => setError(null), []);

  return {
    isSupported,
    isListening,
    error,
    lastAlternatives,
    start,
    stop,
    abort,
    clearError,
  };
}
