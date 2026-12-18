export const PRACTICE_MODES = [
  { id: 'kana-to-sound', label: 'Huruf → Bunyi', short: 'Huruf→Bunyi' },
  { id: 'sound-to-kana', label: 'Bunyi → Huruf', short: 'Bunyi→Huruf' },
  { id: 'guess-script', label: 'Tebak Jenis', short: 'Tebak Jenis' },
  { id: 'mixed', label: 'Campuran', short: 'Campuran' },
];

export function ScriptTabs({ script, onChangeScript }) {
  return (
    <div
      role="tablist"
      aria-label="Pilih aksara"
      className="inline-flex w-full sm:w-auto p-1 rounded-xl bg-slate-100 dark:bg-paper-darkElev border border-slate-200/70 dark:border-slate-800"
    >
      {[
        { id: 'hira', label: 'Hiragana', sample: 'あ' },
        { id: 'kata', label: 'Katakana', sample: 'ア' },
        { id: 'both', label: 'Gabungan', sample: 'あア' },
      ].map((tab) => {
        const active = script === tab.id;
        return (
          <button
            key={tab.id}
            role="tab"
            type="button"
            aria-selected={active}
            onClick={() => onChangeScript(tab.id)}
            className={`flex-1 sm:flex-initial min-h-[42px] px-2.5 sm:px-3.5 rounded-lg text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 transition-all whitespace-nowrap ${
              active
                ? 'bg-white dark:bg-paper-darkCard text-vermilion-600 dark:text-vermilion-300 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            <span className="font-kanaSans text-sm sm:text-base leading-none" aria-hidden="true">
              {tab.sample}
            </span>
            <span>{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export function ModeTabs({ mode, onChangeMode }) {
  return (
    <div
      role="tablist"
      aria-label="Pilih mode latihan"
      className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 w-full"
    >
      {PRACTICE_MODES.map((item) => {
        const active = mode === item.id;
        return (
          <button
            key={item.id}
            role="tab"
            type="button"
            aria-selected={active}
            onClick={() => onChangeMode(item.id)}
            className={`min-h-[44px] px-2.5 py-2 rounded-xl text-xs font-bold border transition-all text-center leading-tight ${
              active
                ? 'bg-vermilion-500 text-white border-vermilion-500 shadow-sm'
                : 'bg-white dark:bg-paper-darkCard text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-vermilion-300 dark:hover:border-vermilion-700'
            }`}
          >
            <span className="hidden sm:inline">{item.label}</span>
            <span className="sm:hidden">{item.short}</span>
          </button>
        );
      })}
    </div>
  );
}
