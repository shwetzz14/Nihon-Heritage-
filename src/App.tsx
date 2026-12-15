import { useEffect, useMemo, useState } from 'react';
import {
  BookOpenText,
  LayoutGrid,
  Map as MapIcon,
  Search,
  X,
} from 'lucide-react';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { HERITAGE_SITES } from './data/heritageSites';
import type {
  FilterMode,
  HeritageSite,
  RegionId,
  SeasonFilter,
  SortMode,
  ViewMode,
  VisitedStampsMap,
} from './types/heritage';
import { Navbar } from './components/Navbar';
import { SplitHero } from './components/SplitHero';
import { CommandSearchModal } from './components/CommandSearchModal';
import { SiteCard } from './components/SiteCard';
import { EditorialMagazineView } from './components/EditorialMagazineView';
import { SiteDetailModal } from './components/SiteDetailModal';
import { TripGuideDrawer, type DrawerTab } from './components/TripGuideDrawer';
import { EtiquetteModal } from './components/EtiquetteModal';
import { JapanHeritageMap } from './components/JapanHeritageMap';
import { JapanesePatternDivider } from './components/JapaneseDividers';
import { WelcomeCurtain3D } from './components/WelcomeCurtain3D';

const TRIP_STORAGE_KEY = 'japan_heritage_trip_ids';
const VISITED_STORAGE_KEY = 'japan_heritage_visited_ids';
const VISITED_STAMPS_STORAGE_KEY = 'japan_heritage_visited_stamps';
const WELCOME_3D_SESSION_KEY = 'nihon_heritage_welcome_3d_seen';

const FILTER_OPTIONS: FilterMode[] = ['all', 'cultural', 'natural', 'free', 'trip', 'visited'];
const SEASON_OPTIONS: SeasonFilter[] = ['all', 'spring', 'summer', 'autumn', 'winter'];
const REGION_OPTIONS: RegionId[] = ['all', 'hokkaido', 'kanto', 'chubu', 'kansai', 'chugoku', 'kyushu'];

function formatTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function readStringArray(key: string, fallback: string[]): string[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((v): v is string => typeof v === 'string')
      : fallback;
  } catch {
    return fallback;
  }
}

function readVisitedStamps(): VisitedStampsMap {
  try {
    const rawStamps = window.localStorage.getItem(VISITED_STAMPS_STORAGE_KEY);
    if (rawStamps) {
      const parsed = JSON.parse(rawStamps);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        const clean: VisitedStampsMap = {};
        for (const [k, v] of Object.entries(parsed)) {
          if (typeof k === 'string' && typeof v === 'string') {
            clean[k] = v;
          }
        }
        return clean;
      }
    }
    // Migrate legacy visited IDs array cleanly
    const legacyIds = readStringArray(VISITED_STORAGE_KEY, ['mount-fuji']);
    const today = formatTodayIso();
    const migrated: VisitedStampsMap = {};
    for (const id of legacyIds) {
      migrated[id] = today;
    }
    return migrated;
  } catch {
    return { 'mount-fuji': formatTodayIso() };
  }
}

function HeritageAtlasApp() {
  const { language, t } = useLanguage();

  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [seasonFilter, setSeasonFilter] = useState<SeasonFilter>('all');
  const [regionFilter, setRegionFilter] = useState<RegionId>('all');
  const [sortMode, setSortMode] = useState<SortMode>('year');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');

  const [tripIds, setTripIds] = useState<string[]>(() =>
    readStringArray(TRIP_STORAGE_KEY, ['kyoto-monuments', 'itsukushima-shrine'])
  );
  const [visitedStamps, setVisitedStamps] = useState<VisitedStampsMap>(() => readVisitedStamps());

  const [selectedSite, setSelectedSite] = useState<HeritageSite | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState<DrawerTab>('trip');
  const [etiquetteOpen, setEtiquetteOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [focusedAiSite, setFocusedAiSite] = useState<HeritageSite | null>(null);
  const [pendingAiPrompt, setPendingAiPrompt] = useState<string | null>(null);
  const [showWelcome3d, setShowWelcome3d] = useState<boolean>(() => {
    try {
      if (typeof window === 'undefined') return false;
      if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
        return false;
      }
      return window.sessionStorage.getItem(WELCOME_3D_SESSION_KEY) !== '1';
    } catch {
      return false;
    }
  });

  const handleCompleteWelcome3d = () => {
    try {
      window.sessionStorage.setItem(WELCOME_3D_SESSION_KEY, '1');
    } catch {
      // Ignore storage errors
    }
    setShowWelcome3d(false);
  };

  const handleReplayWelcome3d = () => {
    setShowWelcome3d(true);
  };

  const visitedIds = useMemo(() => Object.keys(visitedStamps), [visitedStamps]);

  // Global ⌘K / Ctrl+K shortcut for Command Search Palette
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(TRIP_STORAGE_KEY, JSON.stringify(tripIds));
    } catch {
      // Ignore storage errors
    }
  }, [tripIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(VISITED_STAMPS_STORAGE_KEY, JSON.stringify(visitedStamps));
      window.localStorage.setItem(VISITED_STORAGE_KEY, JSON.stringify(Object.keys(visitedStamps)));
    } catch {
      // Ignore storage errors
    }
  }, [visitedStamps]);

  const toggleTrip = (siteId: string) => {
    setTripIds((prev) =>
      prev.includes(siteId) ? prev.filter((id) => id !== siteId) : [...prev, siteId]
    );
  };

  const toggleVisited = (siteId: string) => {
    setVisitedStamps((prev) => {
      const next = { ...prev };
      if (next[siteId]) {
        delete next[siteId];
      } else {
        next[siteId] = formatTodayIso();
      }
      return next;
    });
  };

  const openDrawer = (tab: DrawerTab) => {
    setDrawerTab(tab);
    setDrawerOpen(true);
  };

  const handleJumpToMap = () => {
    setViewMode('map');
    const el = document.getElementById('collection');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleAskAiFromModal = (site: HeritageSite) => {
    const siteName = language === 'ja' ? site.name_jp : site.name_en;
    setSelectedSite(null);
    setFocusedAiSite(site);
    setPendingAiPrompt(t.drawer.guide.askAboutSitePrompt(siteName));
    setDrawerTab('guide');
    setDrawerOpen(true);
  };

  const filteredSites = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = HERITAGE_SITES.filter((site) => {
      if (filterMode === 'cultural' && site.category !== 'cultural') return false;
      if (filterMode === 'natural' && site.category !== 'natural') return false;
      if (filterMode === 'free' && !site.isFreeEntry) return false;
      if (filterMode === 'trip' && !tripIds.includes(site.id)) return false;
      if (filterMode === 'visited' && !visitedStamps[site.id]) return false;
      if (regionFilter !== 'all' && site.region !== regionFilter) return false;
      if (
        seasonFilter !== 'all' &&
        site.bestSeasonKey !== seasonFilter &&
        site.seasons[seasonFilter].rating < 4
      ) {
        return false;
      }

      if (q) {
        const haystack = [
          site.name_en,
          site.name_jp,
          site.prefecture_en,
          site.prefecture_jp,
          site.nearest_station_en,
          site.nearest_station_jp,
          site.summary_en,
          site.summary_jp,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    return [...list].sort((a, b) => {
      if (seasonFilter !== 'all') {
        const aPeak = a.bestSeasonKey === seasonFilter ? 1 : 0;
        const bPeak = b.bestSeasonKey === seasonFilter ? 1 : 0;
        if (aPeak !== bPeak) return bPeak - aPeak;
        const ratingDiff = b.seasons[seasonFilter].rating - a.seasons[seasonFilter].rating;
        if (ratingDiff !== 0) return ratingDiff;
      }
      if (sortMode === 'year') return a.inscribedYear - b.inscribedYear;
      if (sortMode === 'fee') return a.entryFeeJpy - b.entryFeeJpy;
      const nameA = language === 'ja' ? a.name_jp : a.name_en;
      const nameB = language === 'ja' ? b.name_jp : b.name_en;
      return nameA.localeCompare(nameB, language === 'ja' ? 'ja' : 'en');
    });
  }, [searchQuery, filterMode, seasonFilter, regionFilter, sortMode, tripIds, visitedStamps, language]);

  const resetFilters = () => {
    setSearchQuery('');
    setFilterMode('all');
    setSeasonFilter('all');
    setRegionFilter('all');
    setSortMode('year');
  };

  return (
    <div
      id="top"
      className="washi-canvas min-h-screen text-[#1C1B18] transition-colors dark:text-[#F5F2EB]"
    >
      {/* Cinematic 3D Shoji Opening Curtain ("Welcome to Japan / 日本へようこそ") */}
      <WelcomeCurtain3D
        isOpen={showWelcome3d}
        onComplete={handleCompleteWelcome3d}
      />

      {/* Sticky Glass Navbar with Animated 日 Hanko Logo & ⌘K Search */}
      <Navbar
        tripCount={tripIds.length}
        onOpenDrawer={openDrawer}
        onOpenEtiquette={() => setEtiquetteOpen(true)}
        onOpenCommandSearch={() => setCommandOpen(true)}
        onJumpToMap={handleJumpToMap}
      />

      {/* Full-Bleed Split-Screen Archival Hero */}
      <SplitHero
        allSites={HERITAGE_SITES}
        visitedCount={visitedIds.length}
        onOpenMonograph={setSelectedSite}
        onJumpToMap={handleJumpToMap}
        onOpenEtiquette={() => setEtiquetteOpen(true)}
        onOpenAiGuide={() => openDrawer('guide')}
        onOpenPassport={() => openDrawer('passport')}
        onReplayWelcome3d={handleReplayWelcome3d}
      />

      {/* Delicate Seigaiha (Wave) Archival Divider */}
      <div className="pt-6">
        <JapanesePatternDivider variant="seigaiha" label="UNESCO · JAPAN" />
      </div>

      {/* Main Catalog & Interactive Filter Workspace */}
      <main id="collection" className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10">
        {/* Search, Region & Sort Bar */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 max-w-xl">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.search.placeholder}
              aria-label={t.search.placeholder}
              className="h-11 w-full rounded-full border border-[#D4C9B3] bg-[#FCFBF7] pl-11 pr-10 text-sm text-[#1C1B18] placeholder:text-stone-400 transition-colors focus:border-[#B8332A] focus:outline-none dark:border-[#3A342B] dark:bg-[#191715] dark:text-[#F5F2EB] dark:placeholder:text-stone-500"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label={t.search.clear}
                className="absolute right-2.5 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-stone-400 hover:bg-[#EFE9DC] hover:text-[#1C1B18] dark:hover:bg-stone-800 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Region & Sort Selectors */}
          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
              <span className="whitespace-nowrap">{t.search.regionLabel}</span>
              <select
                value={regionFilter}
                onChange={(e) => setRegionFilter(e.target.value as RegionId)}
                className="h-10 rounded-full border border-[#D4C9B3] bg-[#FCFBF7] px-3.5 text-xs font-medium text-[#1C1B18] focus:border-[#B8332A] focus:outline-none dark:border-[#3A342B] dark:bg-[#191715] dark:text-[#F5F2EB] cursor-pointer"
              >
                {REGION_OPTIONS.map((region) => (
                  <option key={region} value={region}>
                    {t.regions[region]}
                  </option>
                ))}
              </select>
            </label>

            <label className="inline-flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
              <span className="whitespace-nowrap">{t.search.sortLabel}</span>
              <select
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SortMode)}
                className="h-10 rounded-full border border-[#D4C9B3] bg-[#FCFBF7] px-3.5 text-xs font-medium text-[#1C1B18] focus:border-[#B8332A] focus:outline-none dark:border-[#3A342B] dark:bg-[#191715] dark:text-[#F5F2EB] cursor-pointer"
              >
                <option value="year">{t.search.sortYear}</option>
                <option value="fee">{t.search.sortFee}</option>
                <option value="name">{t.search.sortName}</option>
              </select>
            </label>
          </div>
        </div>

        {/* Category Filters & Results Counter */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-b border-[#DFD6C3] pb-5 dark:border-[#2F2B25]">
          <div
            role="group"
            aria-label="Heritage category filters"
            className="flex flex-wrap items-center gap-1.5"
          >
            {FILTER_OPTIONS.map((mode) => {
              const active = filterMode === mode;
              const count =
                mode === 'trip'
                  ? tripIds.length
                  : mode === 'visited'
                  ? visitedIds.length
                  : null;

              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setFilterMode(mode)}
                  aria-pressed={active}
                  className={`inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8332A] ${
                    active
                      ? 'bg-[#1C1B18] text-[#F7F4EC] dark:bg-[#F5F2EB] dark:text-[#1C1B18]'
                      : 'border border-[#DFD6C3] bg-[#FCFBF7] text-stone-700 hover:border-[#B8332A]/40 hover:text-[#1C1B18] dark:border-[#322D26] dark:bg-[#191715] dark:text-stone-300 dark:hover:bg-stone-800'
                  }`}
                >
                  <span>{t.filters[mode]}</span>
                  {count !== null && (
                    <span className="font-mono-num text-[11px] opacity-75">({count})</span>
                  )}
                </button>
              );
            })}
          </div>

          <p className="font-mono-num text-xs text-stone-500 dark:text-stone-400">
            {t.search.resultsCount(filteredSites.length, HERITAGE_SITES.length)}
          </p>
        </div>

        {/* Seasonal Filter Bar & 3-Way Switcher (Grid | Editorial Magazine | Japan Map) */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div
            role="group"
            aria-label={t.seasons.modalHeading}
            className="flex flex-wrap items-center gap-1.5"
          >
            {SEASON_OPTIONS.map((season) => {
              const active = seasonFilter === season;
              return (
                <button
                  key={season}
                  type="button"
                  onClick={() => setSeasonFilter(season)}
                  aria-pressed={active}
                  className={`inline-flex h-9 items-center rounded-full px-3.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8332A] ${
                    active
                      ? 'bg-[#B8332A] text-white shadow-xs'
                      : 'border border-[#DFD6C3] bg-[#FCFBF7] text-stone-700 hover:border-[#B8332A]/45 hover:text-[#1C1B18] dark:border-[#322D26] dark:bg-[#191715] dark:text-stone-300 dark:hover:bg-stone-800'
                  }`}
                >
                  {t.seasons[season]}
                </button>
              );
            })}
          </div>

          {/* 3-Way View Switcher: Grid | Editorial Magazine | Japan Map */}
          <div
            role="group"
            aria-label="Collection view mode"
            className="inline-flex h-10 items-center rounded-full border border-[#DFD6C3] bg-[#EFE9DC] p-1 dark:border-[#353028] dark:bg-[#1B1917]"
          >
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-pressed={viewMode === 'grid'}
              className={`inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8332A] ${
                viewMode === 'grid'
                  ? 'bg-white text-[#1C1B18] shadow-xs dark:bg-stone-800 dark:text-[#F5F2EB]'
                  : 'text-stone-600 hover:text-[#1C1B18] dark:text-stone-400 dark:hover:text-stone-200'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.viewToggle.grid}</span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode('magazine')}
              aria-pressed={viewMode === 'magazine'}
              className={`inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8332A] ${
                viewMode === 'magazine'
                  ? 'bg-white text-[#1C1B18] shadow-xs dark:bg-stone-800 dark:text-[#F5F2EB]'
                  : 'text-stone-600 hover:text-[#1C1B18] dark:text-stone-400 dark:hover:text-stone-200'
              }`}
            >
              <BookOpenText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.viewToggle.magazine}</span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode('map')}
              aria-pressed={viewMode === 'map'}
              className={`inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8332A] ${
                viewMode === 'map'
                  ? 'bg-[#B8332A] text-white shadow-xs'
                  : 'text-stone-600 hover:text-[#1C1B18] dark:text-stone-400 dark:hover:text-stone-200'
              }`}
            >
              <MapIcon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.viewToggle.map}</span>
            </button>
          </div>
        </div>

        {/* Archive Presentation: Grid | Editorial Magazine | Japan Map */}
        {filteredSites.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-dashed border-[#D4C9B3] px-6 py-16 text-center dark:border-[#353028]">
            <h2 className="font-editorial text-2xl font-semibold text-[#1C1B18] dark:text-[#F5F2EB]">
              {t.search.emptyTitle}
            </h2>
            <p className="mt-2 text-sm text-stone-500 dark:text-stone-400">
              {t.search.emptyDesc}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 inline-flex h-10 items-center rounded-full bg-[#1C1B18] px-5 text-xs font-medium text-[#F7F4EC] hover:bg-[#312F2B] dark:bg-[#F5F2EB] dark:text-[#1C1B18] cursor-pointer"
            >
              {t.search.resetFilters}
            </button>
          </div>
        ) : viewMode === 'map' ? (
          <div className="mt-4">
            <JapanHeritageMap
              allSites={HERITAGE_SITES}
              filteredSites={filteredSites}
              tripIds={tripIds}
              visitedIds={visitedIds}
              onViewDetails={setSelectedSite}
              onToggleTrip={toggleTrip}
            />
          </div>
        ) : viewMode === 'magazine' ? (
          <EditorialMagazineView
            sites={filteredSites}
            tripIds={tripIds}
            visitedStamps={visitedStamps}
            onViewDetails={setSelectedSite}
            onToggleTrip={toggleTrip}
            onToggleVisited={toggleVisited}
          />
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredSites.map((site) => (
              <SiteCard
                key={site.id}
                site={site}
                isInTrip={tripIds.includes(site.id)}
                isVisited={Boolean(visitedStamps[site.id])}
                visitedDate={visitedStamps[site.id]}
                onViewDetails={setSelectedSite}
                onToggleTrip={toggleTrip}
                onToggleVisited={toggleVisited}
              />
            ))}
          </div>
        )}
      </main>

      {/* Delicate Asanoha (Hemp Leaf) Divider above Footer */}
      <div className="mt-12">
        <JapanesePatternDivider variant="asanoha" />
      </div>

      {/* Quiet Institutional Footer */}
      <footer className="mt-6 bg-[#F2ECE0]/75 dark:bg-[#161513]">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-4 px-4 py-8 text-xs text-stone-500 sm:flex-row sm:items-center sm:px-6 lg:px-10 dark:text-stone-400">
          <div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <p className="font-editorial text-base font-semibold text-[#1C1B18] dark:text-[#F5F2EB]">
                {t.footer.tagline}
              </p>
              <span
                className="inline-flex items-center gap-2 rounded-full border border-[#DFD6C3] bg-[#FCFBF7]/90 px-3 py-1 text-[11px] font-medium tracking-wide text-[#1C1B18] shadow-[0_1px_2px_rgba(28,27,24,0.04)] dark:border-[#353028] dark:bg-[#1E1C19] dark:text-[#F5F2EB]"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex h-[18px] w-[18px] rotate-[-4deg] items-center justify-center rounded-[3px] border border-[#B8332A]/90 bg-[#B8332A]/10 font-editorial text-[10px] font-bold leading-none text-[#B8332A] dark:border-[#E06B60] dark:bg-[#B8332A]/20 dark:text-[#F08A7B]"
                >
                  印
                </span>
                <span className="font-editorial text-[13px] font-semibold tracking-normal">
                  {t.footer.credit}
                </span>
              </span>
            </div>
            <p className="mt-1.5 max-w-2xl leading-relaxed">{t.footer.note}</p>
          </div>
          <p className="font-mono-num shrink-0 text-[#7A6642] dark:text-[#C4A86E]">
            {t.footer.sitesIndex}
          </p>
        </div>
      </footer>

      {/* ⌘K Command Search Palette */}
      <CommandSearchModal
        isOpen={commandOpen}
        onClose={() => setCommandOpen(false)}
        allSites={HERITAGE_SITES}
        onSelectSite={setSelectedSite}
        onJumpToMap={handleJumpToMap}
        onOpenEtiquette={() => setEtiquetteOpen(true)}
        onOpenPassport={() => openDrawer('passport')}
      />

      {/* Magazine-Style Site Detail Slide-Over Drawer */}
      <SiteDetailModal
        site={selectedSite}
        isInTrip={selectedSite ? tripIds.includes(selectedSite.id) : false}
        isVisited={selectedSite ? Boolean(visitedStamps[selectedSite.id]) : false}
        visitedDate={selectedSite ? visitedStamps[selectedSite.id] : undefined}
        onClose={() => setSelectedSite(null)}
        onToggleTrip={toggleTrip}
        onToggleVisited={toggleVisited}
        onAskAi={handleAskAiFromModal}
      />

      {/* Temple & Shrine Etiquette & Phrasebook Modal */}
      <EtiquetteModal isOpen={etiquetteOpen} onClose={() => setEtiquetteOpen(false)} />

      {/* My Heritage Trip Drawer (Tab 1: Itinerary & Budget | Tab 2: Goshuin 御朱印帳 | Tab 3: AI Guide) */}
      <TripGuideDrawer
        isOpen={drawerOpen}
        activeTab={drawerTab}
        onTabChange={setDrawerTab}
        onClose={() => setDrawerOpen(false)}
        allSites={HERITAGE_SITES}
        tripIds={tripIds}
        visitedStamps={visitedStamps}
        onRemoveFromTrip={(siteId) =>
          setTripIds((prev) => prev.filter((id) => id !== siteId))
        }
        onClearTrip={() => setTripIds([])}
        onToggleVisited={toggleVisited}
        onSelectSite={(site) => {
          setDrawerOpen(false);
          setSelectedSite(site);
        }}
        focusedSite={focusedAiSite}
        onClearFocusSite={() => setFocusedAiSite(null)}
        pendingAiPrompt={pendingAiPrompt}
        onConsumePendingPrompt={() => setPendingAiPrompt(null)}
      />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <HeritageAtlasApp />
    </LanguageProvider>
  );
}
