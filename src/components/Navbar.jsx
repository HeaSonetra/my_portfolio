import { useState, useEffect } from 'react';
import { Moon, Sun, Menu, X, Languages } from 'lucide-react';

export default function Navbar({
  t,
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
  activeSection,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-slate-200/80 bg-white/88 shadow-sm backdrop-blur-lg dark:border-slate-800/80 dark:bg-[#0F172A]/88'
          : 'border-b border-transparent bg-slate-50/75 backdrop-blur-md dark:bg-[#0F172A]/75'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
      >
        {/* Brand Logo */}
        <a
          href="#top"
          className="group flex items-center gap-3 focus:outline-none"
        >
          <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-[#0F172A] text-sm font-extrabold tracking-tight text-white ring-2 ring-[#0284C7]/40 transition-transform duration-200 group-hover:scale-105 dark:bg-[#0284C7] dark:ring-sky-400/40">
            {!logoError ? (
              <img
                src="./assets/profile.png"
                alt={t.nav.brandName}
                onError={() => setLogoError(true)}
                className="h-full w-full object-cover object-top"
              />
            ) : (
              'HS'
            )}
          </span>
          <div className="flex flex-col">
            <span className="text-base font-bold tracking-tight text-[#0F172A] dark:text-white">
              {t.nav.brandName}
            </span>
            <span className="text-[11px] font-medium text-[#334155] dark:text-slate-400">
              {t.nav.brandTag}
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <ul className="hidden items-center gap-1 md:flex">
          {t.nav.links.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#0284C7]/10 text-[#0284C7] dark:bg-sky-500/15 dark:text-sky-300'
                      : 'text-[#334155] hover:bg-slate-200/60 hover:text-[#0F172A] dark:text-slate-300 dark:hover:bg-slate-800/80 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Controls: Language Switcher + Dark/Light Mode + Mobile Toggle */}
        <div className="flex items-center gap-2">
          {/* Persistent Bilingual Switcher */}
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={t.nav.langSwitchAria}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold shadow-xs transition-all hover:border-[#0284C7]/50 hover:shadow-sm dark:border-slate-700 dark:bg-slate-800/90 dark:hover:border-sky-500/50"
          >
            <Languages className="h-3.5 w-3.5 text-[#0284C7] dark:text-sky-400" />
            <span
              className={
                lang === 'km'
                  ? 'rounded-md bg-[#0284C7] px-1.5 py-0.5 text-white'
                  : 'px-1 text-slate-500 dark:text-slate-400'
              }
            >
              ខ្មែរ
            </span>
            <span className="text-slate-300 dark:text-slate-600">/</span>
            <span
              className={
                lang === 'en'
                  ? 'rounded-md bg-[#0284C7] px-1.5 py-0.5 text-white'
                  : 'px-1 text-slate-500 dark:text-slate-400'
              }
            >
              EN
            </span>
          </button>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? t.nav.themeLight : t.nav.themeDark}
            title={theme === 'dark' ? t.nav.themeLight : t.nav.themeDark}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#334155] shadow-xs transition-all hover:border-[#0284C7]/50 hover:text-[#0284C7] dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-300 dark:hover:border-sky-500/50 dark:hover:text-sky-400"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#334155] md:hidden dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-200"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white/95 px-4 py-3 backdrop-blur-lg md:hidden dark:border-slate-800 dark:bg-[#0F172A]/95">
          <ul className="flex flex-col gap-1">
            {t.nav.links.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={handleLinkClick}
                    className={`block rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#0284C7]/10 text-[#0284C7] dark:bg-sky-500/15 dark:text-sky-300'
                        : 'text-[#334155] hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
