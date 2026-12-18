import { useEffect, useRef } from 'react';
import { Keyboard } from 'lucide-react';

export function AnswerInput({
  value,
  onChange,
  onSubmit,
  disabled = false,
  autoFocusDesktop = true,
  placeholder = 'Ucapkan atau ketik bunyinya',
}) {
  const inputRef = useRef(null);

  useEffect(() => {
    if (!autoFocusDesktop || disabled) return;
    const isDesktop =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(min-width: 768px) and (pointer: fine)').matches;
    if (isDesktop) {
      inputRef.current?.focus();
    }
  }, [autoFocusDesktop, disabled]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (disabled) return;
    if (!value.trim()) return;
    onSubmit(value);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-2">
      <label
        htmlFor="kana-answer-input"
        className="block text-sm font-bold text-sumi dark:text-slate-100"
      >
        Jawabanmu
      </label>
      <div className="flex items-center gap-2 rounded-2xl bg-white dark:bg-paper-darkElev border border-slate-200 dark:border-slate-700 p-1.5 pl-3.5 focus-within:border-vermilion-500 focus-within:ring-2 focus-within:ring-vermilion-500/15 transition-all">
        <Keyboard
          className="w-5 h-5 text-slate-400 dark:text-slate-500 shrink-0"
          aria-hidden="true"
        />
        <input
          ref={inputRef}
          id="kana-answer-input"
          type="text"
          inputMode="text"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck="false"
          disabled={disabled}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="flex-1 min-w-0 min-h-[44px] bg-transparent text-base font-medium text-sumi dark:text-slate-50 placeholder:text-slate-400 dark:placeholder:text-slate-500 outline-none disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={disabled || !value.trim()}
          className="min-h-[44px] px-5 rounded-xl bg-sumi dark:bg-slate-100 text-white dark:text-sumi hover:bg-slate-800 dark:hover:bg-white disabled:bg-slate-200 dark:disabled:bg-slate-800 disabled:text-slate-400 dark:disabled:text-slate-500 disabled:cursor-not-allowed font-bold text-sm transition-colors shrink-0"
        >
          Cek
        </button>
      </div>
    </form>
  );
}
