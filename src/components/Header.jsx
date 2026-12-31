import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Home, Play, PenLine, Trophy, BookOpen, Settings, Sun, Moon, Coffee } from 'lucide-react';

const NAV_ITEMS = [
  { to: '/', label: 'Beranda', icon: Home },
  { to: '/latihan', label: 'Latihan', icon: Play },
  { to: '/menulis', label: 'Menulis', icon: PenLine },
  { to: '/pencapaian', label: 'Pencapaian', icon: Trophy },
  { to: '/panduan', label: 'Panduan', icon: BookOpen },
];

export function Header({ theme, onToggleTheme, onOpenSettings, onOpenCoffee }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const isDarkActive =
    theme === 'dark' ||
    (theme === 'system' &&
      typeof document !== 'undefined' &&
      document.documentElement.classList.contains('dark'));

  return (
    <header className="sticky top-0 z-30 safe-top glass-fuji bg-white/80 dark:bg-[#11182D]/80 border-b border-slate-200/80 dark:border-[#27345A]">
      <div className="mx-auto max-w-5xl px-3 sm:px-5 h-14 sm:h-16 flex items-center justify-between gap-2">
        <NavLink
          to="/"
          className="inline-flex items-center gap-2.5 shrink-0 min-h-[44px]"
          aria-label="Ke beranda zuna HiraKata"
        >
          <span className="hanko-seal w-8 h-8 rounded-lg text-base font-bold inline-flex items-center justify-center transition-transform duration-300 hover:scale-105">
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
                `inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-[13px] font-bold transition-all duration-200 ease-out active:scale-95 ${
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
          {onOpenCoffee && (
            <button
              type="button"
              onClick={onOpenCoffee}
              className="hidden sm:inline-flex md:h-9 min-h-[36px] h-9 items-center justify-center gap-1.5 px-3 rounded-xl bg-gradient-to-r from-amber-500 to-[#C9352B] text-white text-xs font-extrabold shadow-sm hover:brightness-110 active:scale-95 transition-all duration-200"
              aria-label="Traktir kopi developer via QRIS"
            >
              <Coffee className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Kopi</span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleTheme}
            className="min-h-[44px] min-w-[44px] md:min-h-[36px] md:min-w-[36px] md:h-9 md:w-9 inline-flex items-center justify-center rounded-xl border border-slate-200 dark:border-[#27345A] bg-white/80 dark:bg-[#192340] text-slate-700 dark:text-slate-200 hover:border-vermilion-500 active:scale-95 transition-all duration-200"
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
            className="min-h-[44px] min-w-[44px] md:min-h-[36px] md:h-9 inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 rounded-xl border border-slate-200 dark:border-[#27345A] bg-white/80 dark:bg-[#192340] text-slate-700 dark:text-slate-200 hover:border-vermilion-500 active:scale-95 transition-all duration-200 text-xs font-bold"
            aria-label="Buka pengaturan"
          >
            <Settings className="w-4 h-4 text-vermilion-500" aria-hidden="true" />
            <span className="hidden sm:inline">Tema</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="md:hidden min-h-[44px] min-w-[44px] inline-flex flex-col items-center justify-center gap-[5px] rounded-xl border border-slate-200 dark:border-[#27345A] bg-white/90 dark:bg-[#192340] text-slate-700 dark:text-slate-100 hover:border-vermilion-500 active:scale-95 transition-all duration-200"
            aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={menuOpen}
            aria-controls="hirakata-mobile-menu"
          >
            <span className={`block w-5 h-0.5 rounded-full bg-current transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${menuOpen ? 'translate-y-[7px] rotate-45' : ''}`} />
            <span className={`block w-5 h-0.5 rounded-full bg-current transition-all duration-200 ${menuOpen ? 'opacity-0 scale-x-0' : 'opacity-100'}`} />
            <span className={`block w-5 h-0.5 rounded-full bg-current transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${menuOpen ? '-translate-y-[7px] -rotate-45' : ''}`} />
          </button>
        </div>
      </div>

      {/* Smooth Hamburger navigasi mobile */}
      <div
        id="hirakata-mobile-menu"
        aria-hidden={!menuOpen}
        className={`md:hidden grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          menuOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0 pointer-events-none'
        }`}
      >
        <nav
          aria-label="Menu navigasi seluler"
          className="overflow-hidden bg-white/95 dark:bg-[#11182D]/95 backdrop-blur-md shadow-xl"
        >
          <div
            className={`border-t border-slate-200/80 dark:border-[#27345A] px-3 py-2.5 max-h-[calc(100dvh-4.25rem)] overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-1.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              menuOpen ? 'translate-y-0' : '-translate-y-2'
            }`}
          >
            {NAV_ITEMS.map(({ to, label, icon: Icon }, idx) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => setMenuOpen(false)}
                style={{ transitionDelay: menuOpen ? `${idx * 25}ms` : '0ms' }}
                className={({ isActive }) =>
                  `min-h-[44px] px-3.5 py-2.5 rounded-xl flex items-center gap-3 text-sm font-bold transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] ${
                    menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-1'
                  } ${
                    isActive
                      ? 'bg-[#C9352B] text-white shadow-sm'
                      : 'text-slate-700 dark:text-slate-200 bg-slate-50/80 dark:bg-[#192340]/80 active:bg-slate-200/70'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{label}</span>
              </NavLink>
            ))}
            {onOpenCoffee && (
              <button
                type="button"
                tabIndex={menuOpen ? 0 : -1}
                onClick={(e) => {
                  e.currentTarget?.blur();
                  setMenuOpen(false);
                  onOpenCoffee();
                }}
                style={{ transitionDelay: menuOpen ? `${NAV_ITEMS.length * 25}ms` : '0ms' }}
                className={`sm:col-span-2 min-h-[44px] px-3.5 py-2.5 rounded-xl flex items-center justify-center gap-2 text-sm font-extrabold text-white bg-gradient-to-r from-amber-500 via-orange-500 to-[#C9352B] shadow-sm transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] ${
                  menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-1'
                }`}
              >
                <Coffee className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Traktir Kopi Developer (QRIS)</span>
              </button>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
