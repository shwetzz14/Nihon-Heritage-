import React, { useEffect, useState } from 'react';
import {
  ArrowLeftRight,
  Moon,
  Search,
  ShoppingBag,
  Sun,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import type { Currency } from '../types/heritage';
import { HotaruToggleBurst } from './HotaruFireflyCanvas';
import { usePrefersReducedMotion } from './HeroAtmosphere3D';

interface NavbarProps {
  tripCount: number;
  onOpenDrawer: (tab: 'trip' | 'passport' | 'guide') => void;
  onOpenEtiquette: () => void;
  onOpenCommandSearch: () => void;
  onJumpToMap: () => void;
}

const CURRENCIES: Currency[] = ['JPY', 'INR', 'USD'];

export function Navbar({
  tripCount,
  onOpenDrawer,
  onOpenEtiquette,
  onOpenCommandSearch,
  onJumpToMap,
}: NavbarProps) {
  const {
    language,
    toggleLanguage,
    t,
    currency,
    setCurrency,
    theme,
    toggleTheme,
    nightTransition,
  } = useLanguage();
  const prefersReducedMotion = usePrefersReducedMotion();
  const [lanternPulseKey, setLanternPulseKey] = useState<number>(0);

  useEffect(() => {
    if (nightTransition && !prefersReducedMotion) {
      setLanternPulseKey(nightTransition.id);
    }
  }, [nightTransition, prefersReducedMotion]);

  const handleThemeToggleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    toggleTheme({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  };

  return (
    <>
      <HotaruToggleBurst event={nightTransition} reducedMotion={prefersReducedMotion} />
      <header className="sticky top-0 z-40 border-b border-[#DFD6C3]/80 bg-[#F7F4EC]/80 backdrop-blur-xl transition-colors duration-700 dark:border-[#2F2B25]/85 dark:bg-[#12110F]/84">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        {/* Brand Zone: Animated 日 Hanko Seal Logo + Single-Line Wordmark */}
        <a
          href="#top"
          className="group inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8332A]"
        >
          <motion.span
            whileHover={{ rotate: -6, scale: 1.07 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 420, damping: 24 }}
            aria-hidden="true"
            className="inline-flex h-8 w-8 items-center justify-center rounded-[5px] border-[1.75px] border-[#B8332A] bg-[#B8332A] text-[#F7F4EC] shadow-[0_2px_8px_-2px_rgba(184,51,42,0.45)] dark:border-[#D95347] dark:bg-[#B8332A]"
          >
            <span className="font-editorial text-base font-bold leading-none tracking-normal">
              日
            </span>
          </motion.span>
          <span className="font-editorial text-xl font-semibold tracking-tight text-[#1C1B18] dark:text-[#F5F2EB] sm:text-2xl">
            {t.brand}
          </span>
        </a>

        {/* Clean Single-Line Typography Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-7 text-sm font-medium text-stone-600 dark:text-stone-300"
        >
          <a
            href="#collection"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#1C1B18] dark:hover:text-white underline-offset-4 hover:underline"
          >
            {t.nav.explore}
          </a>
          <button
            type="button"
            onClick={onJumpToMap}
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#1C1B18] dark:hover:text-white underline-offset-4 hover:underline cursor-pointer"
          >
            {t.nav.japanMap}
          </button>
          <button
            type="button"
            onClick={onOpenEtiquette}
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#1C1B18] dark:hover:text-white underline-offset-4 hover:underline cursor-pointer"
          >
            {t.nav.etiquette}
          </button>
          <button
            type="button"
            onClick={() => onOpenDrawer('guide')}
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#1C1B18] dark:hover:text-white underline-offset-4 hover:underline cursor-pointer"
          >
            {t.nav.aiGuide}
          </button>
        </nav>

        {/* Utility Cluster: ⌘K Search + Language Pill + Currency Pill + Theme + Trip Bag Counter */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* ⌘K Command Search Trigger */}
          <button
            type="button"
            onClick={onOpenCommandSearch}
            aria-label={t.nav.searchPlaceholder}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-[#DFD6C3] bg-white/80 px-3 text-xs text-stone-600 transition-colors hover:border-[#B8332A]/45 hover:bg-white hover:text-[#1C1B18] dark:border-[#353028] dark:bg-[#1B1917]/90 dark:text-stone-300 dark:hover:border-[#E06B60]/45 dark:hover:text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8332A]"
          >
            <Search className="h-3.5 w-3.5 text-stone-500 dark:text-stone-400" aria-hidden="true" />
            <span className="hidden md:inline max-w-[110px] truncate">
              {language === 'ja' ? '検索' : 'Search'}
            </span>
            <kbd className="hidden sm:inline-flex items-center rounded border border-[#DFD6C3] bg-[#F7F4EC] px-1.5 py-0.5 font-mono-num text-[10px] font-medium text-stone-500 dark:border-[#3A342B] dark:bg-[#12110F] dark:text-stone-400">
              ⌘K
            </kbd>
          </button>

          {/* 1-Click Bilingual Pill Toggle Button (EN ⇄ 日本語) */}
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={language === 'en' ? t.nav.switchToJapanese : t.nav.switchToEnglish}
            title={language === 'en' ? t.nav.switchToJapanese : t.nav.switchToEnglish}
            data-testid="language-switcher"
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#B8332A]/45 bg-[#B8332A]/8 px-3.5 text-xs font-semibold tracking-wide text-[#1C1B18] transition-colors hover:bg-[#B8332A]/15 dark:border-[#E06B60]/45 dark:bg-[#B8332A]/20 dark:text-[#F5F2EB] dark:hover:bg-[#B8332A]/30 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8332A]"
          >
            <span
              className={
                language === 'en'
                  ? 'text-[#B8332A] dark:text-[#F08A7B]'
                  : 'text-stone-500 dark:text-stone-400'
              }
            >
              EN
            </span>
            <ArrowLeftRight className="h-3 w-3 text-stone-400 dark:text-stone-500" aria-hidden="true" />
            <span
              className={
                language === 'ja'
                  ? 'text-[#B8332A] dark:text-[#F08A7B]'
                  : 'text-stone-500 dark:text-stone-400'
              }
            >
              日本語
            </span>
          </button>

          {/* Currency Pill Switcher (JPY / INR / USD) */}
          <div
            role="group"
            aria-label={t.nav.currencyLabel}
            className="hidden sm:inline-flex h-10 items-center rounded-full border border-[#DFD6C3] bg-[#EFE9DC]/85 p-1 dark:border-[#353028] dark:bg-[#1B1917]"
          >
            {CURRENCIES.map((cur) => {
              const active = currency === cur;
              return (
                <button
                  key={cur}
                  type="button"
                  onClick={() => setCurrency(cur)}
                  className={`h-8 rounded-full px-2.5 font-mono-num text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8332A] ${
                    active
                      ? 'bg-white text-[#1C1B18] shadow-xs dark:bg-stone-800 dark:text-[#F5F2EB]'
                      : 'text-stone-500 hover:text-[#1C1B18] dark:text-stone-400 dark:hover:text-stone-200'
                  }`}
                >
                  {cur}
                </button>
              );
            })}
          </div>

          {/* Mobile Currency Cycle Pill */}
          <button
            type="button"
            onClick={() => {
              const nextIdx = (CURRENCIES.indexOf(currency) + 1) % CURRENCIES.length;
              setCurrency(CURRENCIES[nextIdx]);
            }}
            aria-label={t.nav.currencyLabel}
            className="sm:hidden inline-flex h-10 items-center justify-center rounded-full border border-[#DFD6C3] bg-white px-2.5 font-mono-num text-xs font-medium text-[#1C1B18] dark:border-[#353028] dark:bg-[#1B1917] dark:text-[#F5F2EB] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {currency}
          </button>

          {/* Theme Toggle with Subtle Japanese Paper-Lantern Glow Pulse */}
          <button
            key={lanternPulseKey > 0 && theme === 'dark' ? `lantern-${lanternPulseKey}` : 'lantern-idle'}
            type="button"
            onClick={handleThemeToggleClick}
            aria-label={theme === 'dark' ? t.nav.toggleThemeLight : t.nav.toggleThemeDark}
            title={theme === 'dark' ? t.nav.toggleThemeLight : t.nav.toggleThemeDark}
            className={`relative inline-flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-500 shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8332A] ${
              theme === 'dark'
                ? `border-[#FBBF24]/45 bg-[#1B1813] text-[#FBBF24] shadow-[0_0_14px_rgba(251,191,36,0.22)] hover:border-[#D9F99D]/60 hover:bg-[#231F18] hover:text-[#D9F99D] ${
                    lanternPulseKey > 0 && !prefersReducedMotion ? 'animate-lantern-pulse' : ''
                  }`
                : 'border-[#DFD6C3] bg-white/85 text-stone-700 hover:bg-white hover:text-[#1C1B18]'
            }`}
          >
            {/* Soft Inner Paper-Lantern Glow Core in Dark Mode */}
            {theme === 'dark' && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-1 rounded-full bg-[radial-gradient(circle,rgba(251,191,36,0.26)_0%,rgba(217,249,157,0.1)_55%,transparent_100%)]"
              />
            )}
            <AnimatePresence mode="wait" initial={false}>
              {theme === 'dark' ? (
                <motion.span
                  key="sun-lantern"
                  initial={prefersReducedMotion ? { opacity: 1 } : { rotate: -45, scale: 0.65, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { rotate: 45, scale: 0.65, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="relative z-10 inline-flex"
                >
                  <Sun className="h-4 w-4 drop-shadow-[0_0_6px_rgba(251,191,36,0.65)]" aria-hidden="true" />
                </motion.span>
              ) : (
                <motion.span
                  key="moon-dusk"
                  initial={prefersReducedMotion ? { opacity: 1 } : { rotate: 45, scale: 0.65, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { rotate: -45, scale: 0.65, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="relative z-10 inline-flex"
                >
                  <Moon className="h-4 w-4" aria-hidden="true" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          {/* Trip Bag Counter Action */}
          <button
            type="button"
            onClick={() => onOpenDrawer('trip')}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-[#1C1B18] px-4 text-xs font-medium text-[#F7F4EC] transition-colors hover:bg-[#312F2B] dark:bg-[#F5F2EB] dark:text-[#1C1B18] dark:hover:bg-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8332A]"
          >
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{t.nav.tripBag}</span>
            <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#B8332A] px-1.5 font-mono-num text-[11px] font-semibold text-white">
              {tripCount}
            </span>
          </button>
        </div>
      </div>
    </header>
    </>
  );
}
