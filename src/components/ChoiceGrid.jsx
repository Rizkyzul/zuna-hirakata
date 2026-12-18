export function ChoiceGrid({
  choices = [],
  script = 'hira',
  targetId,
  selectedId = null,
  feedback = null,
  kanaFont = 'sans',
  onSelect,
}) {
  const fontClass = kanaFont === 'serif' ? 'font-kanaSerif' : 'font-kanaSans';
  const locked = Boolean(feedback);

  return (
    <div
      className="grid grid-cols-2 gap-3 w-full"
      role="group"
      aria-label="Pilihan huruf kana"
    >
      {choices.map((item, idx) => {
        const glyph = script === 'kata' ? item.kata : item.hira;
        const isCorrect = item.id === targetId;
        const isSelected = item.id === selectedId;
        const glyphLen = glyph?.length || 1;

        const sizeClass =
          glyphLen >= 4
            ? 'text-xl sm:text-2xl'
            : glyphLen === 3
            ? 'text-2xl sm:text-3xl'
            : glyphLen === 2
            ? 'text-3xl sm:text-4xl'
            : 'text-4xl sm:text-5xl';

        let style =
          'bg-slate-50 dark:bg-paper-darkElev border-slate-200 dark:border-slate-700 text-sumi dark:text-slate-50 hover:border-vermilion-400 hover:bg-peach-bg/40 dark:hover:bg-vermilion-950/30';

        if (locked) {
          if (isCorrect) {
            style =
              'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 text-emerald-800 dark:text-emerald-200 ring-2 ring-emerald-500/20';
          } else if (isSelected && !isCorrect) {
            style =
              'bg-rose-50 dark:bg-rose-950/50 border-rose-500 text-rose-800 dark:text-rose-200 animate-shake-x';
          } else {
            style =
              'bg-slate-50/60 dark:bg-paper-darkElev/50 border-slate-200/70 dark:border-slate-800 text-slate-400 dark:text-slate-500';
          }
        }

        return (
          <button
            key={item.id}
            type="button"
            disabled={locked}
            onClick={() => onSelect(item)}
            className={`relative min-h-[5.5rem] sm:min-h-[6.5rem] px-2 rounded-2xl border-2 flex flex-col items-center justify-center transition-all active:scale-[0.98] disabled:cursor-default ${style}`}
            aria-label={`Pilihan ${idx + 1}: ${glyph}`}
          >
            <span className="absolute top-2 left-2.5 text-[11px] font-bold text-slate-400 dark:text-slate-500">
              {idx + 1}
            </span>
            <span lang="ja" className={`${fontClass} ${sizeClass} font-medium leading-none whitespace-nowrap`}>
              {glyph}
            </span>
            {locked && (
              <span className="mt-1.5 text-[11px] font-bold uppercase tracking-wide opacity-80 truncate max-w-full px-1">
                {item.romaji}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
