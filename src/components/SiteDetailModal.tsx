import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  Calendar,
  Camera,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  ExternalLink,
  FileText,
  Sparkles,
  Stamp,
  Train,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import type { HeritageSite, SeasonKey } from '../types/heritage';
import { useLanguage } from '../i18n/LanguageContext';
import { SiteMediaFrame } from './ArchivalPlate';
import { SpeakButton } from './SpeakButton';
import { BookAndPlanCard } from './BookAndPlanCard';
import { getCrowdIntensity } from './SiteCard';

interface SiteDetailModalProps {
  site: HeritageSite | null;
  isInTrip: boolean;
  isVisited: boolean;
  visitedDate?: string;
  onClose: () => void;
  onToggleTrip: (siteId: string) => void;
  onToggleVisited: (siteId: string) => void;
  onAskAi: (site: HeritageSite) => void;
}

type MonographTab = 'overview' | 'transit' | 'photo' | 'book';

export function SiteDetailModal({
  site,
  isInTrip,
  isVisited,
  visitedDate,
  onClose,
  onToggleTrip,
  onToggleVisited,
  onAskAi,
}: SiteDetailModalProps) {
  const { language, t, formatFee } = useLanguage();
  const [activeTab, setActiveTab] = useState<MonographTab>('overview');

  useEffect(() => {
    setActiveTab('overview');
  }, [site?.id]);

  useEffect(() => {
    if (!site) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [site, onClose]);

  if (!site) return null;

  const primaryTitle = language === 'ja' ? site.name_jp : site.name_en;
  const secondaryTitle = language === 'ja' ? site.name_en : site.name_jp;
  const prefecture = language === 'ja' ? site.prefecture_jp : site.prefecture_en;
  const summary = language === 'ja' ? site.summary_jp : site.summary_en;
  const history = language === 'ja' ? site.history_jp : site.history_en;
  const feeNotes = language === 'ja' ? site.fee_notes_jp : site.fee_notes_en;
  const nearestStation = language === 'ja' ? site.nearest_station_jp : site.nearest_station_en;
  const transitTime = language === 'ja' ? site.transit_time_jp : site.transit_time_en;
  const transitNote = language === 'ja' ? site.transit_note_jp : site.transit_note_en;
  const bestSeason = language === 'ja' ? site.best_season_jp : site.best_season_en;
  const quietHours = language === 'ja' ? site.quiet_hours_jp : site.quiet_hours_en;
  const peakHours = language === 'ja' ? site.peak_hours_jp : site.peak_hours_en;
  const photoTip = language === 'ja' ? site.photo_tip_jp : site.photo_tip_en;
  const visitorTips = language === 'ja' ? site.visitor_tips_jp : site.visitor_tips_en;
  const categoryLabel = site.category === 'cultural' ? t.card.cultural : t.card.natural;

  const entryFeeDisplay = site.isFreeEntry
    ? t.modal.freeEntryValue
    : formatFee(site.entryFeeJpy);

  const mapsDeepLink = `https://www.google.com/maps/search/?api=1&query=${site.lat},${site.lng}`;
  const crowdLevel = getCrowdIntensity(site);
  const crowdText =
    crowdLevel === 1
      ? t.card.crowdLow
      : crowdLevel === 2
      ? t.card.crowdModerate
      : t.card.crowdHigh;

  const tabs: Array<{ id: MonographTab; label: string; icon: typeof FileText }> = [
    { id: 'overview', label: t.modal.tabOverview, icon: FileText },
    { id: 'transit', label: t.modal.tabTransit, icon: Train },
    { id: 'photo', label: t.modal.tabPhoto, icon: Camera },
    { id: 'book', label: t.modal.tabBook, icon: Compass },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="site-monograph-title"
      className="fixed inset-0 z-50 flex justify-end"
    >
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-[#12110F]/65 backdrop-blur-xs"
        aria-hidden="true"
      />

      {/* Magazine-Style Slide-Over Monograph Sheet */}
      <motion.aside
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex h-full w-full max-w-3xl flex-col border-l border-[#DFD6C3] bg-[#F7F4EC] text-[#1C1B18] shadow-2xl dark:border-[#353028] dark:bg-[#141311] dark:text-[#F5F2EB]"
      >
        {/* Top Masthead Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#DFD6C3] bg-[#F7F4EC]/95 px-6 py-4 backdrop-blur-md dark:border-[#2F2B25] dark:bg-[#141311]/95">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 text-xs text-stone-500 dark:text-stone-400">
              <span className="font-mono-num text-[#8B7347] dark:text-[#C4A86E]">
                {site.accessionNo}
              </span>
              <span aria-hidden="true">·</span>
              <span
                className={
                  site.category === 'natural'
                    ? 'font-medium text-[#14532D] dark:text-[#6EE7B7]'
                    : 'font-medium text-[#B8332A] dark:text-[#F08A7B]'
                }
              >
                {categoryLabel}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-num">
                {t.card.inscribed(site.inscribedYear)} · {t.regions[site.region]}
              </span>
            </div>

            <div className="mt-1 flex flex-wrap items-center gap-2.5">
              <h2
                id="site-monograph-title"
                className="font-editorial text-2xl font-semibold leading-tight text-[#1C1B18] dark:text-[#F5F2EB] sm:text-3xl"
              >
                {primaryTitle}
              </h2>
              <SpeakButton text={site.name_jp} speechKey={`modal-name-${site.id}`} compact />
            </div>
            <p className="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
              {secondaryTitle} · {prefecture}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.modal.close}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#DFD6C3] bg-white text-stone-600 transition-colors hover:bg-[#EFE9DC] hover:text-[#1C1B18] dark:border-[#353028] dark:bg-[#1C1A18] dark:text-stone-300 dark:hover:bg-stone-800 dark:hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8332A]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Sticky 4-Tab Editorial Bar */}
        <div
          role="tablist"
          aria-label="Monograph sections"
          className="sticky top-0 z-20 flex items-center gap-1 overflow-x-auto border-b border-[#DFD6C3] bg-[#F2ECE0]/90 px-4 py-2 backdrop-blur-md sm:px-6 dark:border-[#2F2B25] dark:bg-[#1A1815]/95"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8332A] ${
                  active
                    ? 'bg-[#1C1B18] text-[#F7F4EC] shadow-xs dark:bg-[#F5F2EB] dark:text-[#1C1B18]'
                    : 'text-stone-600 hover:bg-white/75 hover:text-[#1C1B18] dark:text-stone-400 dark:hover:bg-[#25221E] dark:hover:text-[#F5F2EB]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Scrollable Editorial Magazine Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8">
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-7">
              {/* Hero Plate */}
              <figure>
                <div className="overflow-hidden rounded-2xl border border-[#DFD6C3] dark:border-[#353028]">
                  <SiteMediaFrame site={site} aspectClass="aspect-[16/10]" />
                </div>
                <figcaption className="mt-2.5 flex items-center justify-between gap-2 text-xs italic text-stone-500 dark:text-stone-400">
                  <span>
                    {site.accessionNo} — {primaryTitle}
                  </span>
                  <SpeakButton
                    text={site.prefecture_jp}
                    speechKey={`modal-pref-${site.id}`}
                    compact
                  />
                </figcaption>
              </figure>

              {/* Editorial Summary Deck */}
              <p className="font-editorial text-xl leading-relaxed text-[#1C1B18] dark:text-[#F5F2EB]">
                {summary}
              </p>

              {/* Accession Metadata Hairline Grid */}
              <dl className="grid grid-cols-2 gap-4 border-y border-[#DFD6C3] py-4 text-sm sm:grid-cols-4 dark:border-[#2F2B25]">
                <div>
                  <dt className="text-[11px] font-medium text-stone-500 dark:text-stone-400">
                    {t.modal.entryFee}
                  </dt>
                  <dd
                    className={`mt-1 font-mono-num text-sm font-semibold ${
                      site.isFreeEntry
                        ? 'text-[#14532D] dark:text-[#6EE7B7]'
                        : 'text-[#1C1B18] dark:text-[#F5F2EB]'
                    }`}
                  >
                    {entryFeeDisplay}
                  </dd>
                </div>

                <div>
                  <dt className="text-[11px] font-medium text-stone-500 dark:text-stone-400">
                    {t.modal.prefecture}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#1C1B18] dark:text-[#F5F2EB]">
                    {prefecture}
                  </dd>
                </div>

                <div>
                  <dt className="text-[11px] font-medium text-stone-500 dark:text-stone-400">
                    {t.modal.bestSeason}
                  </dt>
                  <dd className="mt-1 text-sm text-[#1C1B18] dark:text-[#F5F2EB]">
                    {bestSeason}
                  </dd>
                </div>

                <div>
                  <dt className="text-[11px] font-medium text-stone-500 dark:text-stone-400">
                    {t.modal.inscribedYear}
                  </dt>
                  <dd className="mt-1 font-mono-num text-sm text-[#1C1B18] dark:text-[#F5F2EB]">
                    {site.inscribedYear} · {categoryLabel}
                  </dd>
                </div>
              </dl>

              {/* Historical Monograph Essay */}
              <section>
                <h3 className="font-editorial text-2xl font-semibold text-[#1C1B18] dark:text-[#F5F2EB]">
                  {t.modal.history}
                </h3>
                <p
                  className={`mt-3 text-sm leading-[1.85] text-stone-700 dark:text-stone-300 ${
                    language === 'en' ? 'editorial-drop-cap' : ''
                  }`}
                >
                  {history}
                </p>
              </section>

              {/* Admission Notes */}
              <section className="border-t border-[#DFD6C3] pt-5 dark:border-[#2F2B25]">
                <h3 className="font-editorial text-lg font-semibold text-[#1C1B18] dark:text-[#F5F2EB]">
                  {t.modal.feeNotes}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                  {feeNotes}
                </p>
              </section>

              {/* Curator Field Notes */}
              <section className="border-t border-[#DFD6C3] pt-5 dark:border-[#2F2B25]">
                <h3 className="font-editorial text-lg font-semibold text-[#1C1B18] dark:text-[#F5F2EB]">
                  {t.modal.visitorTips}
                </h3>
                <ol className="mt-3 space-y-3">
                  {visitorTips.map((tip, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm leading-relaxed text-stone-700 dark:text-stone-300"
                    >
                      <span className="mt-0.5 font-mono-num text-xs font-semibold text-[#B8332A] dark:text-[#F08A7B]">
                        0{idx + 1}.
                      </span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ol>
              </section>
            </div>
          )}

          {/* TAB 2: TRANSIT & JR PASS */}
          {activeTab === 'transit' && (
            <div className="space-y-6">
              <section className="rounded-2xl border border-[#DFD6C3] bg-[#FCFBF7] p-6 space-y-5 dark:border-[#322D26] dark:bg-[#1A1816]">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Train
                      className="h-5 w-5 text-[#B8332A] dark:text-[#F08A7B]"
                      aria-hidden="true"
                    />
                    <h3 className="font-editorial text-2xl font-semibold text-[#1C1B18] dark:text-[#F5F2EB]">
                      {t.modal.transitHeading}
                    </h3>
                  </div>

                  {/* JR Pass Status Badge */}
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                      site.jrPassCovered
                        ? 'bg-[#14532D]/12 text-[#14532D] dark:bg-[#14532D]/35 dark:text-[#6EE7B7]'
                        : 'bg-amber-900/10 text-amber-900 dark:bg-amber-500/15 dark:text-amber-200'
                    }`}
                  >
                    {site.jrPassCovered ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    )}
                    <span>
                      {site.jrPassCovered ? t.modal.jrPassValid : t.modal.jrPassExtra}
                    </span>
                  </span>
                </div>

                <dl className="grid grid-cols-1 gap-4 border-y border-[#EAE2D3] py-4 sm:grid-cols-3 dark:border-[#2E2A24]">
                  <div>
                    <dt className="text-xs text-stone-500 dark:text-stone-400">
                      {t.modal.nearestStation}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-[#1C1B18] dark:text-[#F5F2EB]">
                      {nearestStation}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-stone-500 dark:text-stone-400">
                      {t.modal.stationTransfer}
                    </dt>
                    <dd className="mt-1 text-sm text-stone-700 dark:text-stone-200">
                      {transitTime}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-stone-500 dark:text-stone-400">
                      {t.modal.localFareEstimate}
                    </dt>
                    <dd className="mt-1 font-mono-num text-sm font-semibold text-[#B8332A] dark:text-[#F08A7B]">
                      {site.localFareExtraJpy > 0
                        ? formatFee(site.localFareExtraJpy)
                        : t.modal.noExtraLocalFare}
                    </dd>
                  </div>
                </dl>

                <p className="text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                  {transitNote}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={mapsDeepLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#1C1B18] px-5 text-xs font-medium text-[#F7F4EC] transition-colors hover:bg-[#312F2B] dark:bg-[#F5F2EB] dark:text-[#1C1B18] dark:hover:bg-white whitespace-nowrap"
                  >
                    <span>{t.modal.openGoogleMaps}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setActiveTab('book')}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#D4C9B3] bg-[#F7F4EC] px-5 text-xs font-medium text-[#1C1B18] transition-colors hover:border-[#B8332A]/50 dark:border-[#3A342B] dark:bg-[#141311] dark:text-[#F5F2EB] whitespace-nowrap cursor-pointer"
                  >
                    <Compass className="h-3.5 w-3.5 text-[#B8332A] dark:text-[#F08A7B]" aria-hidden="true" />
                    <span>{t.booking.bookRail}</span>
                  </button>
                </div>
              </section>
            </div>
          )}

          {/* TAB 3: PHOTO & CROWD GUIDE */}
          {activeTab === 'photo' && (
            <div className="space-y-6">
              {/* Crowd & Golden Hour Card */}
              <section className="rounded-2xl border border-[#DFD6C3] bg-[#FCFBF7] p-6 space-y-5 dark:border-[#322D26] dark:bg-[#1A1816]">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Camera
                      className="h-5 w-5 text-[#B8332A] dark:text-[#F08A7B]"
                      aria-hidden="true"
                    />
                    <h3 className="font-editorial text-2xl font-semibold text-[#1C1B18] dark:text-[#F5F2EB]">
                      {t.modal.crowdHeading}
                    </h3>
                  </div>

                  {/* Crowd Level Dots */}
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#DFD6C3] bg-[#F7F4EC] px-3 py-1 text-xs font-medium text-[#1C1B18] dark:border-[#3A342B] dark:bg-[#141311] dark:text-[#F5F2EB]">
                    <span>{t.card.crowdLabel}:</span>
                    <span className="inline-flex items-center gap-1" aria-hidden="true">
                      {[1, 2, 3].map((dot) => (
                        <span
                          key={dot}
                          className={`h-2 w-2 rounded-full ${
                            dot <= crowdLevel
                              ? crowdLevel === 3
                                ? 'bg-[#B8332A] dark:bg-[#F08A7B]'
                                : crowdLevel === 2
                                ? 'bg-[#A88B56] dark:bg-[#D5BC87]'
                                : 'bg-[#14532D] dark:bg-[#6EE7B7]'
                              : 'bg-stone-300 dark:bg-stone-700'
                          }`}
                        />
                      ))}
                    </span>
                    <span>{crowdText}</span>
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#DFD6C3] bg-[#F7F4EC] px-4 py-3.5 dark:border-[#322D26] dark:bg-[#141311]">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#14532D] dark:text-[#6EE7B7]">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.modal.quietHours}</span>
                    </div>
                    <p className="mt-1.5 font-mono-num text-sm font-medium text-[#1C1B18] dark:text-[#F5F2EB]">
                      {quietHours}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#DFD6C3] bg-[#F7F4EC] px-4 py-3.5 dark:border-[#322D26] dark:bg-[#141311]">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#B8332A] dark:text-[#F08A7B]">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.modal.peakHours}</span>
                    </div>
                    <p className="mt-1.5 font-mono-num text-sm font-medium text-[#1C1B18] dark:text-[#F5F2EB]">
                      {peakHours}
                    </p>
                  </div>
                </div>

                <div className="border-t border-[#EAE2D3] pt-4 dark:border-[#2E2A24]">
                  <p className="text-xs font-semibold tracking-wide text-[#8B7347] dark:text-[#C4A86E]">
                    {t.modal.goldenHourTip}
                  </p>
                  <p className="mt-1.5 font-editorial text-lg italic leading-relaxed text-[#1C1B18] dark:text-[#F5F2EB]">
                    “{photoTip}”
                  </p>
                </div>
              </section>

              {/* 4-Season Beauty & Weather Rating Matrix */}
              <section className="rounded-2xl border border-[#DFD6C3] bg-[#FCFBF7] p-6 space-y-4 dark:border-[#322D26] dark:bg-[#1A1816]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Calendar
                      className="h-4 w-4 text-[#B8332A] dark:text-[#F08A7B]"
                      aria-hidden="true"
                    />
                    <h3 className="font-editorial text-xl font-semibold text-[#1C1B18] dark:text-[#F5F2EB]">
                      {t.seasons.modalHeading}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#B8332A]/35 bg-[#B8332A]/10 px-3 py-1 text-[11px] font-semibold text-[#B8332A] dark:border-[#F08A7B]/35 dark:bg-[#B8332A]/20 dark:text-[#F08A7B]">
                    <span>{t.seasons.peakBadge}:</span>
                    <span>{t.seasons[site.bestSeasonKey]}</span>
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {(['spring', 'summer', 'autumn', 'winter'] as SeasonKey[]).map((key) => {
                    const detail = site.seasons[key];
                    const isPeak = site.bestSeasonKey === key;
                    const note = language === 'ja' ? detail.note_jp : detail.note_en;
                    return (
                      <div
                        key={key}
                        className={`rounded-xl border p-3.5 transition-colors ${
                          isPeak
                            ? 'border-[#B8332A]/45 bg-[#FDF7F5] dark:border-[#F08A7B]/40 dark:bg-[#261A18]'
                            : 'border-[#EAE2D3] bg-[#F7F4EC] dark:border-[#2F2A24] dark:bg-[#141311]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-[#1C1B18] dark:text-[#F5F2EB]">
                            {t.seasons[key]}
                          </span>
                          <div
                            className="flex items-center gap-1"
                            aria-label={t.seasons.ratingOutOfFive(detail.rating)}
                          >
                            {[1, 2, 3, 4, 5].map((dot) => (
                              <span
                                key={dot}
                                className={`h-2 w-2 rounded-full ${
                                  dot <= detail.rating
                                    ? isPeak
                                      ? 'bg-[#B8332A] dark:bg-[#F08A7B]'
                                      : 'bg-[#7A6642] dark:bg-[#C4A86E]'
                                    : 'bg-stone-200 dark:bg-stone-700'
                                }`}
                              />
                            ))}
                            <span className="ml-1 font-mono-num text-[11px] text-stone-500 dark:text-stone-400">
                              {t.seasons.ratingOutOfFive(detail.rating)}
                            </span>
                          </div>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-stone-600 dark:text-stone-300">
                          {note}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </section>
            </div>
          )}

          {/* TAB 4: BOOK & PLAN (TRAVEL-PASS STYLE CARDS) */}
          {activeTab === 'book' && (
            <div className="space-y-6">
              <BookAndPlanCard site={site} />
            </div>
          )}
        </div>

        {/* Sticky Monograph Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DFD6C3] bg-[#F2ECE0]/90 px-6 py-4 dark:border-[#2F2B25] dark:bg-[#1A1815]">
          <button
            type="button"
            onClick={() => onAskAi(site)}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-[#B8332A]/40 bg-white px-4 text-xs font-medium text-[#B8332A] transition-colors hover:bg-[#B8332A]/8 dark:border-[#F08A7B]/40 dark:bg-[#141311] dark:text-[#F08A7B] dark:hover:bg-[#B8332A]/20 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8332A]"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.modal.askAiAboutSite}</span>
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onToggleVisited(site.id)}
              aria-pressed={isVisited}
              className={`inline-flex h-10 items-center gap-1.5 rounded-full border px-4 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8332A] ${
                isVisited
                  ? 'border-[#14532D]/40 bg-[#14532D]/10 text-[#14532D] dark:border-[#6EE7B7]/40 dark:bg-[#14532D]/30 dark:text-[#6EE7B7]'
                  : 'border-[#D4C9B3] bg-white text-[#1C1B18] hover:bg-[#F7F4EC] dark:border-[#3A342B] dark:bg-[#141311] dark:text-[#F5F2EB]'
              }`}
            >
              <Stamp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {isVisited && visitedDate
                  ? t.goshuin.stampedOn(visitedDate)
                  : t.card.stampVisited}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onToggleTrip(site.id)}
              aria-pressed={isInTrip}
              className={`inline-flex h-10 items-center gap-1.5 rounded-full px-5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8332A] ${
                isInTrip
                  ? 'bg-[#B8332A] text-white hover:bg-[#9C2921]'
                  : 'bg-[#1C1B18] text-[#F7F4EC] hover:bg-[#312F2B] dark:bg-[#F5F2EB] dark:text-[#1C1B18] dark:hover:bg-white'
              }`}
            >
              {isInTrip ? (
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{isInTrip ? t.card.inTrip : t.card.saveToTrip}</span>
            </button>
          </div>
        </div>
      </motion.aside>
    </div>
  );
}
