import { NavLink } from 'react-router-dom';
import { Home, Play, PenLine, Trophy, BookOpen, Settings, Sun, Moon } from 'lucide-react';

const NAV_ITEMS = [
  { to: '/', label: 'Beranda', icon: Home },
  { to: '/latihan', label: 'Latihan', icon: Play },
  { to: '/menulis', label: 'Menulis', icon: PenLine },
  { to: '/pencapaian', label: 'Pencapaian', icon: Trophy },
  { to: '/panduan', label: 'Panduan', icon: BookOpen },
];

export function Header({ theme, onToggleTheme, onOpenSettings }) {
  const isDarkActive =
    theme === 'dark' ||
    (theme === 'system' &&
      typeof document !== 'undefined' &&
      document.documentElement.classList.contains('dark'));

  return (
    <header className="sticky top-0 z-30 safe-top glass-fuji bg-white/75 dark:bg-[#11182D]/75 border-b border-slate-200/80 dark:border-[#27345A]">
      <div className="mx-auto max-w-5xl px-3 sm:px-5 h-14 flex items-center justify-between gap-2">
        <NavLink
          to="/"
          className="inline-flex items-center gap-2.5 shrink-0"
          aria-label="Ke beranda zuna HiraKata"
        >
          <span className="hanko-seal w-8 h-8 rounded-lg text-base font-bold inline-flex items-center justify-center">
            仮
          </span>
          <span className="leading-none">
            <span className="block font-extrabold text-sm sm:text-base tracking-tight text-slate-900 dark:text-slate-50">
              zuna <span className="text-vermilion-500">HiraKata</span>
            </span>
            <span className="hidden sm:block text-[9px] font-bold tracking-[0.2em] uppercase text-slate-500 dark:text-[#A6B0CE]">
              富士 · Kana Dasar
            </span>
          </span>
        </NavLink>

        {/* Navigasi desktop */}
        <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[13px] font-bold transition-all ${
                  isActive
                    ? 'bg-[#C9352B] text-white shadow-sm'
                    : 'text-slate-600 dark:text-[#A6B0CE] hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-[#192340]'
                }`
              }
            >
              <Icon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            className="h-9 w-9 inline-flex items-center justify-center rounded-xl border border-slate-200 dark:border-[#27345A] bg-white/80 dark:bg-[#192340] text-slate-700 dark:text-slate-200 hover:border-vermilion-500 transition-colors"
            aria-label={isDarkActive ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}
            title={isDarkActive ? 'Mode terang' : 'Mode gelap'}
          >
            {isDarkActive ? (
              <Sun className="w-4 h-4 text-amber-300" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenSettings}
            className="h-9 inline-flex items-center gap-1.5 px-3 rounded-xl border border-slate-200 dark:border-[#27345A] bg-white/80 dark:bg-[#192340] text-slate-700 dark:text-slate-200 hover:border-vermilion-500 transition-colors text-xs font-bold"
            aria-label="Buka pengaturan"
          >
            <Settings className="w-3.5 h-3.5 text-vermilion-500" aria-hidden="true" />
            <span className="hidden sm:inline">Tema</span>
          </button>
        </div>
      </div>

      {/* Navigasi mobile */}
      <nav
        aria-label="Navigasi seluler"
        className="md:hidden grid grid-cols-5 border-t border-slate-200/60 dark:border-[#27345A] bg-white/90 dark:bg-[#11182D]/95"
      >
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `min-h-[46px] flex flex-col items-center justify-center gap-0.5 text-[10.5px] font-bold transition-colors ${
                isActive
                  ? 'text-vermilion-600 dark:text-[#EF5A4E] bg-vermilion-500/10'
                  : 'text-slate-500 dark:text-[#A6B0CE]'
              }`
            }
          >
            <Icon className="w-4 h-4" aria-hidden="true" />
            <span className="truncate max-w-full px-1">{label}</span>
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
