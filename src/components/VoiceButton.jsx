import { Mic, X } from 'lucide-react';

export function VoiceButton({
  isSupported,
  isListening,
  liveTranscript = '',
  disabled = false,
  onStart,
  onStop,
  onCancel,
}) {
  if (!isSupported) {
    return (
      <div className="w-full rounded-xl border border-amber-200 dark:border-amber-900/70 bg-amber-50/80 dark:bg-amber-950/30 px-3.5 py-2.5 text-xs font-medium text-amber-800 dark:text-amber-200 text-center">
        Mode suara tidak didukung di browser ini. Kamu tetap bisa berlatih penuh dengan mode ketik.
      </div>
    );
  }

  if (isListening) {
    return (
      <div className="flex flex-col sm:flex-row gap-2.5 w-full">
        <button
          type="button"
          onClick={onStop || onCancel}
          className="relative flex-1 min-h-[54px] px-4 rounded-xl bg-vermilion-600 text-white font-bold text-sm sm:text-base inline-flex items-center justify-center gap-3 shadow-md overflow-hidden"
          aria-live="polite"
          title="Ketuk untuk selesai & cek suara"
        >
          <span
            className="absolute inset-0 bg-white/10 animate-pulse pointer-events-none"
            aria-hidden="true"
          />
          <span className="relative flex items-center gap-1 h-5 shrink-0" aria-hidden="true">
            <span
              className="w-1 h-3 rounded-full bg-white animate-wave-bar"
              style={{ animationDelay: '0ms' }}
            />
            <span
              className="w-1 h-5 rounded-full bg-white animate-wave-bar"
              style={{ animationDelay: '150ms' }}
            />
            <span
              className="w-1 h-4 rounded-full bg-white animate-wave-bar"
              style={{ animationDelay: '300ms' }}
            />
            <span
              className="w-1 h-5 rounded-full bg-white animate-wave-bar"
              style={{ animationDelay: '450ms' }}
            />
          </span>
          <span className="relative truncate">
            {liveTranscript ? `“${liveTranscript}”` : 'Mendengarkan…'}
          </span>
        </button>

        <button
          type="button"
          onClick={onCancel}
          className="min-h-[54px] px-4 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-paper-darkElev text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 font-bold text-sm inline-flex items-center justify-center gap-1.5 transition-colors shrink-0"
          aria-label="Batalkan rekaman suara"
        >
          <X className="w-4 h-4" aria-hidden="true" />
          <span>Batal</span>
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={onStart}
      disabled={disabled}
      className="relative w-full min-h-[54px] px-5 rounded-xl bg-vermilion-500 hover:bg-vermilion-600 active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2.5 shadow-md shadow-vermilion-500/20 transition-all"
      aria-label="Jawab dengan suara (pintasan Spasi)"
    >
      <Mic className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span>Jawab dengan suara</span>
    </button>
  );
}
