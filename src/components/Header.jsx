import { NavLink } from 'react-router-dom';
import { Home, Play, PenLine, Trophy, BookOpen, Settings, Sun, Moon } from 'lucide-react';
import { Logo } from './Logo.jsx';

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
    <header className="sticky top-0 z-30 safe-top bg-paper-light/90 dark:bg-paper-dark/90 backdrop-blur-md border-b border-slate-200/70 dark:border-slate-800/80">
      <div className="mx-auto max-w-5xl px-3 sm:px-5 h-16 flex items-center justify-between gap-2">
        <NavLink
          to="/"
          className="rounded-xl focus-visible:ring-2 focus-visible:ring-vermilion-500 shrink-0"
          aria-label="Ke beranda zuna HiraKata"
        >
          <Logo />
        </NavLink>

        {/* Navigasi desktop */}
        <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-peach-bg text-peach-text dark:bg-vermilion-900/40 dark:text-vermilion-200'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800/70'
                }`
              }
            >
              <Icon className="w-4 h-4" aria-hidden="true" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            className="h-11 w-11 inline-flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-paper-darkCard text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label={isDarkActive ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}
            title={isDarkActive ? 'Mode terang' : 'Mode gelap'}
          >
            {isDarkActive ? (
              <Sun className="w-[18px] h-[18px]" aria-hidden="true" />
            ) : (
              <Moon className="w-[18px] h-[18px]" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenSettings}
            className="h-11 inline-flex items-center gap-1.5 px-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-paper-darkCard text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-sm font-semibold"
            aria-label="Buka pengaturan"
          >
            <Settings className="w-[18px] h-[18px]" aria-hidden="true" />
            <span className="hidden sm:inline">Pengaturan</span>
          </button>
        </div>
      </div>

      {/* Navigasi mobile */}
      <nav
        aria-label="Navigasi seluler"
        className="md:hidden grid grid-cols-5 border-t border-slate-200/60 dark:border-slate-800/70 bg-paper-light/95 dark:bg-paper-dark/95"
      >
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `min-h-[48px] flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition-colors ${
                isActive
                  ? 'text-vermilion-600 dark:text-vermilion-300 bg-peach-bg/60 dark:bg-vermilion-950/35'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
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
