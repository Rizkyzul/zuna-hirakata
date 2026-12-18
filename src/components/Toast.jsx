import { AlertCircle, CheckCircle2, Info, AlertTriangle } from 'lucide-react';

const TONE_STYLES = {
  neutral: 'text-slate-600 dark:text-slate-300 bg-white/80 dark:bg-paper-darkCard/80 border-slate-200/80 dark:border-slate-800',
  info: 'text-sky-800 dark:text-sky-200 bg-sky-50/90 dark:bg-sky-950/40 border-sky-200 dark:border-sky-900',
  success:
    'text-emerald-800 dark:text-emerald-200 bg-emerald-50/90 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-900',
  warning:
    'text-amber-800 dark:text-amber-200 bg-amber-50/90 dark:bg-amber-950/40 border-amber-200 dark:border-amber-900',
  error:
    'text-rose-800 dark:text-rose-200 bg-rose-50/90 dark:bg-rose-950/40 border-rose-200 dark:border-rose-900',
};

const TONE_ICON = {
  neutral: Info,
  info: Info,
  success: CheckCircle2,
  warning: AlertTriangle,
  error: AlertCircle,
};

export function Toast({ message, tone = 'neutral', className = '' }) {
  const Icon = TONE_ICON[tone] || Info;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className={`min-h-[2.75rem] flex items-center justify-center px-3.5 py-2 rounded-xl border text-sm font-medium transition-all ${
        message ? 'opacity-100' : 'opacity-0 pointer-events-none'
      } ${TONE_STYLES[tone] || TONE_STYLES.neutral} ${className}`}
    >
      {message ? (
        <span className="inline-flex items-center gap-2 text-center leading-snug">
          <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{message}</span>
        </span>
      ) : (
        <span className="sr-only">Menunggu jawaban</span>
      )}
    </div>
  );
}
