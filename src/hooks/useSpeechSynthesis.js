import { useCallback, useEffect, useState } from 'react';

/**
 * Hook Text-to-Speech (speechSynthesis) untuk melafalkan kana dalam bahasa Jepang.
 */
export function useSpeechSynthesis({ rate = 0.9 } = {}) {
  const isSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;

  const [voices, setVoices] = useState([]);
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    if (!isSupported) return undefined;

    const loadVoices = () => {
      try {
        setVoices(window.speechSynthesis.getVoices() || []);
      } catch {
        setVoices([]);
      }
    };

    loadVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', loadVoices);
    };
  }, [isSupported]);

  const pickJapaneseVoice = useCallback(() => {
    if (!voices.length) return null;
    const jaExact = voices.find((v) => v.lang?.toLowerCase() === 'ja-jp');
    if (jaExact) return jaExact;
    return voices.find((v) => v.lang?.toLowerCase().startsWith('ja')) || null;
  }, [voices]);

  const cancel = useCallback(() => {
    if (!isSupported) return;
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
    setIsSpeaking(false);
  }, [isSupported]);

  const speak = useCallback(
    (text, customRate) => {
      if (!isSupported || !text) return false;
      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'ja-JP';
        utterance.rate = Math.min(1.5, Math.max(0.5, customRate ?? rate));
        const jaVoice = pickJapaneseVoice();
        if (jaVoice) utterance.voice = jaVoice;

        utterance.onstart = () => setIsSpeaking(true);
        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = () => setIsSpeaking(false);

        window.speechSynthesis.speak(utterance);
        return true;
      } catch {
        setIsSpeaking(false);
        return false;
      }
    },
    [isSupported, rate, pickJapaneseVoice]
  );

  useEffect(() => {
    return () => {
      if (isSupported) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // ignore
        }
      }
    };
  }, [isSupported]);

  return {
    isSupported,
    isSpeaking,
    hasJapaneseVoice: Boolean(pickJapaneseVoice()),
    speak,
    cancel,
  };
}
