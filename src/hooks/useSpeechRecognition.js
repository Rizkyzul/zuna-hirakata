import { useCallback, useEffect, useRef, useState } from 'react';

const getRecognitionCtor = () => {
  if (typeof window === 'undefined') return null;
  return window.SpeechRecognition || window.webkitSpeechRecognition || null;
};

const ERROR_MESSAGES = {
  'not-allowed': 'Izin mikrofon ditolak. Aktifkan izin mikrofon di pengaturan browser.',
  'service-not-allowed': 'Layanan pengenalan suara diblokir di browser ini.',
  'no-speech': 'Tidak terdengar, coba ucapkan sedikit lebih keras atau dekat ke mikrofon.',
  'audio-capture': 'Mikrofon tidak ditemukan atau sedang dipakai aplikasi lain.',
  network: 'Gangguan jaringan saat memproses suara. Periksa koneksi internet.',
  'bad-grammar': 'Gagal memahami ucapan, coba lagi.',
  aborted: 'Jawaban tadi dibatalkan. Silakan jawab lagi.',
};

function extractAlternatives(results) {
  const finalAlts = [];
  const interimAlts = [];
  let hasFinal = false;

  if (!results) return { finalAlts, interimAlts, hasFinal };

  for (let i = 0; i < results.length; i += 1) {
    const res = results[i];
    if (!res) continue;
    if (res.isFinal) hasFinal = true;

    for (let j = 0; j < res.length; j += 1) {
      const t = res[j]?.transcript?.trim();
      if (!t) continue;
      if (res.isFinal) {
        if (!finalAlts.includes(t)) finalAlts.push(t);
      } else if (!interimAlts.includes(t)) {
        interimAlts.push(t);
      }
    }
  }

  return { finalAlts, interimAlts, hasFinal };
}

/**
 * Hook Web Speech API (SpeechRecognition) yang tahan banting untuk bunyi kana pendek:
 * - Mengaktifkan interimResults agar ucapan pendek (mis. "ka", "i", "n") tidak hilang.
 * - Fallback otomatis ke hasil interim jika onend terjadi tanpa hasil final.
 * - Menghentikan TTS (speechSynthesis) sebelum merekam agar mikrofon tidak teredam.
 * - Menggunakan sessionId + cooldown singkat agar retry tidak mengunci mikrofon.
 */
export function useSpeechRecognition({ lang = 'ja-JP', onResult, onStatus } = {}) {
  const [isListening, setIsListening] = useState(false);
  const [error, setError] = useState(null);
  const [liveTranscript, setLiveTranscript] = useState('');
  const [lastAlternatives, setLastAlternatives] = useState([]);

  const isSupported = Boolean(getRecognitionCtor());
  const recognitionRef = useRef(null);
  const sessionIdRef = useRef(0);
  const manualAbortRef = useRef(false);
  const hasSubmittedRef = useRef(false);
  const hadErrorRef = useRef(false);
  const interimAltsRef = useRef([]);
  const lastEndAtRef = useRef(0);
  const restartTimerRef = useRef(null);
  const consecutiveMissesRef = useRef(0);

  const onResultRef = useRef(onResult);
  const onStatusRef = useRef(onStatus);
  const langRef = useRef(lang);

  useEffect(() => {
    onResultRef.current = onResult;
  }, [onResult]);

  useEffect(() => {
    onStatusRef.current = onStatus;
  }, [onStatus]);

  useEffect(() => {
    langRef.current = lang;
  }, [lang]);

  const cleanupInstance = useCallback((instance) => {
    if (!instance) return;
    instance.onstart = null;
    instance.onresult = null;
    instance.onerror = null;
    instance.onend = null;
    instance.onspeechstart = null;
  }, []);

  const clearRestartTimer = useCallback(() => {
    if (restartTimerRef.current) {
      window.clearTimeout(restartTimerRef.current);
      restartTimerRef.current = null;
    }
  }, []);

  const abort = useCallback(
    (silent = false) => {
      clearRestartTimer();
      sessionIdRef.current += 1;
      const instance = recognitionRef.current;
      recognitionRef.current = null;

      if (instance) {
        manualAbortRef.current = true;
        cleanupInstance(instance);
        try {
          instance.abort();
        } catch {
          // Abaikan bila sudah berhenti
        }
        lastEndAtRef.current = Date.now();
      }

      interimAltsRef.current = [];
      setLiveTranscript('');
      setIsListening(false);

      if (!silent) {
        const msg = 'Jawaban tadi dibatalkan. Silakan jawab lagi.';
        setError(null);
        onStatusRef.current?.(msg, 'info');
      }
    },
    [cleanupInstance, clearRestartTimer]
  );

  // Hentikan dengan rapi agar browser tetap memproses suara terakhir (bukan membuangnya)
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

    // Batalkan TTS bila sedang memutar agar tidak masuk/meredam mikrofon
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }

    // Bersihkan sesi lama bila masih ada
    const hadActive = Boolean(recognitionRef.current);
    if (hadActive) {
      abort(true);
    }
    clearRestartTimer();

    setError(null);
    setLiveTranscript('');
    setLastAlternatives([]);
    manualAbortRef.current = false;
    hasSubmittedRef.current = false;
    hadErrorRef.current = false;
    interimAltsRef.current = [];

    const launch = () => {
      const mySession = sessionIdRef.current + 1;
      sessionIdRef.current = mySession;

      const recognition = new Ctor();
      recognition.lang = langRef.current;
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.maxAlternatives = 5;

      const emitAnswer = (alts) => {
        if (mySession !== sessionIdRef.current) return;
        if (hasSubmittedRef.current || !alts.length) return;
        hasSubmittedRef.current = true;
        consecutiveMissesRef.current = 0;
        setLastAlternatives(alts);
        setLiveTranscript(alts[0]);
        onResultRef.current?.(alts);
      };

      const emitMiss = (baseMsg, tone = 'warning') => {
        if (mySession !== sessionIdRef.current) return;
        consecutiveMissesRef.current += 1;
        const tip =
          consecutiveMissesRef.current >= 2
            ? ` Coba beralih ke ${langRef.current === 'ja-JP' ? 'id-ID' : 'ja-JP'} di bawah tombol suara.`
            : '';
        const fullMsg = `${baseMsg}${tip}`;
        setError(fullMsg);
        onStatusRef.current?.(fullMsg, tone);
      };

      recognition.onstart = () => {
        if (mySession !== sessionIdRef.current) return;
        setIsListening(true);
        onStatusRef.current?.('Mendengarkan… Ucapkan bunyi hurufnya sekarang.', 'info');
      };

      recognition.onspeechstart = () => {
        if (mySession !== sessionIdRef.current) return;
        onStatusRef.current?.('Suara terdeteksi, memproses…', 'info');
      };

      recognition.onresult = (event) => {
        if (mySession !== sessionIdRef.current) return;
        const { finalAlts, interimAlts, hasFinal } = extractAlternatives(event.results);

        if (interimAlts.length > 0) {
          interimAltsRef.current = interimAlts;
          setLiveTranscript(interimAlts[0]);
          onStatusRef.current?.(`Terdengar: "${interimAlts[0]}"`, 'info');
        }

        if (hasFinal && finalAlts.length > 0) {
          // Gabungkan alternatif final dan interim unik agar peluang cocok lebih tinggi
          const merged = [...finalAlts];
          for (const alt of interimAltsRef.current) {
            if (!merged.includes(alt)) merged.push(alt);
          }
          emitAnswer(merged);
        }
      };

      recognition.onerror = (event) => {
        if (mySession !== sessionIdRef.current) return;
        const code = event?.error;

        if (code === 'aborted' && manualAbortRef.current) {
          return;
        }

        // Jika sudah ada suara interim tertangkap sebelum error no-speech, gunakan saja!
        if (code === 'no-speech' && interimAltsRef.current.length > 0) {
          emitAnswer(interimAltsRef.current);
          return;
        }

        hadErrorRef.current = true;
        const msg = ERROR_MESSAGES[code] || 'Terjadi kesalahan saat merekam. Coba lagi.';
        if (code === 'no-speech') {
          emitMiss(msg, 'warning');
        } else {
          setError(msg);
          onStatusRef.current?.(
            msg,
            code === 'not-allowed' || code === 'audio-capture' ? 'error' : 'warning'
          );
        }
      };

      recognition.onend = () => {
        lastEndAtRef.current = Date.now();
        cleanupInstance(recognition);
        if (mySession !== sessionIdRef.current) return;

        if (recognitionRef.current === recognition) {
          recognitionRef.current = null;
        }
        setIsListening(false);

        if (manualAbortRef.current) return;

        // Fallback penting: gunakan hasil interim bila final tidak pernah dikirim (umum untuk 1 suku kata)
        if (!hasSubmittedRef.current && interimAltsRef.current.length > 0) {
          emitAnswer(interimAltsRef.current);
          return;
        }

        if (!hasSubmittedRef.current && !hadErrorRef.current) {
          emitMiss(ERROR_MESSAGES['no-speech'], 'warning');
        }
      };

      recognitionRef.current = recognition;

      try {
        recognition.start();
      } catch (err) {
        cleanupInstance(recognition);
        if (recognitionRef.current === recognition) {
          recognitionRef.current = null;
        }
        setIsListening(false);
        const msg =
          err?.name === 'NotAllowedError'
            ? ERROR_MESSAGES['not-allowed']
            : 'Mikrofon sedang bersiap. Silakan tekan tombol suara sekali lagi.';
        setError(msg);
        onStatusRef.current?.(msg, 'error');
      }
    };

    // Beri jeda singkat jika mikrofon baru saja berhenti agar browser melepas lock perangkat audio
    const elapsed = Date.now() - lastEndAtRef.current;
    const delay = hadActive || elapsed < 200 ? 200 : 0;

    if (delay > 0) {
      setIsListening(true);
      onStatusRef.current?.('Menyiapkan mikrofon…', 'info');
      restartTimerRef.current = window.setTimeout(() => {
        restartTimerRef.current = null;
        launch();
      }, delay);
    } else {
      launch();
    }

    return true;
  }, [abort, cleanupInstance, clearRestartTimer]);

  useEffect(() => {
    return () => {
      clearRestartTimer();
      sessionIdRef.current += 1;
      if (recognitionRef.current) {
        manualAbortRef.current = true;
        cleanupInstance(recognitionRef.current);
        try {
          recognitionRef.current.abort();
        } catch {
          // ignore
        }
        recognitionRef.current = null;
      }
    };
  }, [cleanupInstance, clearRestartTimer]);

  const clearError = useCallback(() => setError(null), []);

  return {
    isSupported,
    isListening,
    error,
    liveTranscript,
    lastAlternatives,
    start,
    stop,
    abort,
    clearError,
  };
}
