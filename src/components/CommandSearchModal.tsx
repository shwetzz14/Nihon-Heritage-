import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, BookOpen, Map as MapIcon, Search, Stamp, X } from 'lucide-react';
import type { HeritageSite } from '../types/heritage';
import { useLanguage } from '../i18n/LanguageContext';

interface CommandSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  allSites: HeritageSite[];
  onSelectSite: (site: HeritageSite) => void;
  onJumpToMap: () => void;
  onOpenEtiquette: () => void;
  onOpenPassport: () => void;
}

export function CommandSearchModal({
  isOpen,
  onClose,
  allSites,
  onSelectSite,
  onJumpToMap,
  onOpenEtiquette,
  onOpenPassport,
}: CommandSearchModalProps) {
  const { language, t, formatFee } = useLanguage();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    setActiveIndex(0);
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allSites;
    return allSites.filter((site) => {
      const hay = [
        site.name_en,
        site.name_jp,
        site.prefecture_en,
        site.prefecture_jp,
        site.nearest_station_en,
        site.nearest_station_jp,
        site.region,
        String(site.inscribedYear),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [allSites, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (matches.length > 0 ? (prev + 1) % matches.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          matches.length > 0 ? (prev - 1 + matches.length) % matches.length : 0
        );
      } else if (e.key === 'Enter' && matches[activeIndex]) {
        e.preventDefault();
        onSelectSite(matches[activeIndex]);
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, matches, activeIndex, onClose, onSelectSite]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.nav.searchPlaceholder}
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-16 sm:pt-24"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#12110F]/65 backdrop-blur-sm"
        aria-hidden="true"
      />

      <div className="relative z-10 flex w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#DFD6C3] bg-[#F7F4EC] text-[#1C1B18] shadow-2xl dark:border-[#353028] dark:bg-[#161513] dark:text-[#F5F2EB]">
        {/* Search Input Header */}
        <div className="flex items-center gap-3 border-b border-[#DFD6C3] px-5 py-3.5 dark:border-[#2F2B25]">
          <Search className="h-4 w-4 shrink-0 text-[#B8332A] dark:text-[#F08A7B]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.nav.searchPlaceholder}
            className="h-9 flex-1 bg-transparent text-sm text-[#1C1B18] placeholder:text-stone-400 focus:outline-none dark:text-[#F5F2EB] dark:placeholder:text-stone-500"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={t.modal.close}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-stone-500 hover:bg-[#EAE3D4] hover:text-[#1C1B18] dark:hover:bg-stone-800 dark:hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Quick Navigation Actions */}
        <div className="flex flex-wrap items-center gap-2 border-b border-[#EAE2D3] bg-[#F2ECE0]/70 px-5 py-2.5 text-xs dark:border-[#2A2621] dark:bg-[#1B1917]">
          <button
            type="button"
            onClick={() => {
              onClose();
              onJumpToMap();
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#DFD6C3] bg-white px-3 py-1 font-medium text-[#1C1B18] transition-colors hover:border-[#B8332A]/50 dark:border-[#353028] dark:bg-[#12110F] dark:text-[#F5F2EB] cursor-pointer"
          >
            <MapIcon className="h-3.5 w-3.5 text-[#B8332A] dark:text-[#F08A7B]" aria-hidden="true" />
            <span>{t.viewToggle.map}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenPassport();
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#DFD6C3] bg-white px-3 py-1 font-medium text-[#1C1B18] transition-colors hover:border-[#B8332A]/50 dark:border-[#353028] dark:bg-[#12110F] dark:text-[#F5F2EB] cursor-pointer"
          >
            <Stamp className="h-3.5 w-3.5 text-[#B8332A] dark:text-[#F08A7B]" aria-hidden="true" />
            <span>{t.drawer.tabPassport}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenEtiquette();
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#DFD6C3] bg-white px-3 py-1 font-medium text-[#1C1B18] transition-colors hover:border-[#B8332A]/50 dark:border-[#353028] dark:bg-[#12110F] dark:text-[#F5F2EB] cursor-pointer"
          >
            <BookOpen className="h-3.5 w-3.5 text-[#B8332A] dark:text-[#F08A7B]" aria-hidden="true" />
            <span>{t.nav.etiquette}</span>
          </button>
        </div>

        {/* Matching UNESCO Sites */}
        <div className="max-h-[52vh] overflow-y-auto p-2">
          {matches.length === 0 ? (
            <p className="px-4 py-10 text-center text-sm text-stone-500 dark:text-stone-400">
              {t.nav.commandEmpty}
            </p>
          ) : (
            <ul role="listbox" className="space-y-1">
              {matches.map((site, idx) => {
                const isActive = idx === activeIndex;
                const primary = language === 'ja' ? site.name_jp : site.name_en;
                const secondary = language === 'ja' ? site.name_en : site.name_jp;
                const prefecture = language === 'ja' ? site.prefecture_jp : site.prefecture_en;

                return (
                  <li key={site.id}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => {
                        onSelectSite(site);
                        onClose();
                      }}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-white text-[#1C1B18] shadow-xs ring-1 ring-[#DFD6C3] dark:bg-[#221F1B] dark:text-[#F5F2EB] dark:ring-[#3A342B]'
                          : 'text-stone-700 hover:bg-white/60 dark:text-stone-300 dark:hover:bg-[#1C1A17]'
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono-num text-[10px] text-[#8B7347] dark:text-[#C4A86E]">
                            {site.accessionNo}
                          </span>
                          <span className="truncate font-editorial text-base font-semibold">
                            {primary}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-xs text-stone-500 dark:text-stone-400">
                          {secondary} · {prefecture}
                        </p>
                      </div>
                      <div className="flex items-center gap-2.5 shrink-0">
                        <span className="font-mono-num text-xs text-stone-500 dark:text-stone-400">
                          {formatFee(site.entryFeeJpy, { showFreeLabel: true })}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-65" aria-hidden="true" />
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Keyboard Hint Footer */}
        <div className="border-t border-[#DFD6C3] bg-[#F2ECE0]/60 px-5 py-2.5 text-[11px] text-stone-500 dark:border-[#2F2B25] dark:bg-[#1B1917] dark:text-stone-400">
          {t.nav.commandHint}
        </div>
      </div>
    </div>
  );
}
