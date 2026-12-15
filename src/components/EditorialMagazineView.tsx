import {
  AlertTriangle,
  ArrowUpRight,
  Bookmark,
  Check,
  CheckCircle2,
  Clock,
  Stamp,
} from 'lucide-react';
import type { HeritageSite, VisitedStampsMap } from '../types/heritage';
import { useLanguage } from '../i18n/LanguageContext';
import { SiteMediaFrame } from './ArchivalPlate';
import { SpeakButton } from './SpeakButton';
import { getCrowdIntensity } from './SiteCard';

interface EditorialMagazineViewProps {
  sites: HeritageSite[];
  tripIds: string[];
  visitedStamps: VisitedStampsMap;
  onViewDetails: (site: HeritageSite) => void;
  onToggleTrip: (siteId: string) => void;
  onToggleVisited: (siteId: string) => void;
}

export function EditorialMagazineView({
  sites,
  tripIds,
  visitedStamps,
  onViewDetails,
  onToggleTrip,
  onToggleVisited,
}: EditorialMagazineViewProps) {
  const { language, t, formatFee } = useLanguage();

  if (sites.length === 0) return null;

  const [leadSite, ...restSites] = sites;

  const renderSpread = (site: HeritageSite, index: number, isLead: boolean) => {
    const primary = language === 'ja' ? site.name_jp : site.name_en;
    const secondary = language === 'ja' ? site.name_en : site.name_jp;
    const prefecture = language === 'ja' ? site.prefecture_jp : site.prefecture_en;
    const summary = language === 'ja' ? site.summary_jp : site.summary_en;
    const photoTip = language === 'ja' ? site.photo_tip_jp : site.photo_tip_en;
    const quietHours = language === 'ja' ? site.quiet_hours_jp : site.quiet_hours_en;
    const isInTrip = tripIds.includes(site.id);
    const stampedDate = visitedStamps[site.id];
    const isVisited = Boolean(stampedDate);
    const crowdLevel = getCrowdIntensity(site);
    const crowdText =
      crowdLevel === 1
        ? t.card.crowdLow
        : crowdLevel === 2
        ? t.card.crowdModerate
        : t.card.crowdHigh;

    const reverseOrder = !isLead && index % 2 === 1;

    return (
      <article
        key={site.id}
        className={`group grid grid-cols-1 items-center gap-8 border-b border-[#DFD6C3] pb-12 last:border-b-0 dark:border-[#2F2B25] lg:grid-cols-12 lg:gap-12 ${
          isLead ? 'pt-2' : 'pt-4'
        }`}
      >
        {/* Visual Plate Column */}
        <div
          className={`${isLead ? 'lg:col-span-7' : 'lg:col-span-6'} ${
            reverseOrder ? 'lg:order-2' : ''
          }`}
        >
          <button
            type="button"
            onClick={() => onViewDetails(site)}
            className="block w-full overflow-hidden rounded-2xl border border-[#DFD6C3] text-left shadow-xs transition-shadow hover:shadow-md dark:border-[#353028] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8332A]"
          >
            <SiteMediaFrame
              site={site}
              aspectClass={isLead ? 'aspect-[16/10]' : 'aspect-[4/3]'}
            />
          </button>
          <p className="mt-2.5 flex items-center justify-between gap-2 text-xs italic text-stone-500 dark:text-stone-400">
            <span className="truncate">
              {site.accessionNo} — {primary} ({prefecture})
            </span>
            <span className="font-mono-num not-italic text-[11px] text-[#8B7347] dark:text-[#C4A86E] shrink-0">
              {t.seasons[site.bestSeasonKey]}
            </span>
          </p>
        </div>

        {/* Kinfolk Monograph Editorial Column */}
        <div
          className={`${isLead ? 'lg:col-span-5' : 'lg:col-span-6'} ${
            reverseOrder ? 'lg:order-1' : ''
          }`}
        >
          <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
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
              {site.category === 'natural' ? t.card.natural : t.card.cultural}
            </span>
            <span aria-hidden="true">·</span>
            <span>{t.regions[site.region]}</span>
          </div>

          <div className="mt-3 flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3
                className={`font-editorial font-semibold leading-[1.12] text-[#1C1B18] dark:text-[#F5F2EB] ${
                  isLead ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onViewDetails(site)}
                  className="text-left transition-colors hover:text-[#B8332A] dark:hover:text-[#F08A7B] cursor-pointer"
                >
                  {primary}
                </button>
              </h3>
              <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">{secondary}</p>
            </div>
            <SpeakButton text={site.name_jp} speechKey={`mag-${site.id}`} compact />
          </div>

          <p
            className={`mt-4 text-sm leading-[1.8] text-stone-700 dark:text-stone-300 ${
              isLead && language === 'en' ? 'editorial-drop-cap' : ''
            }`}
          >
            {summary}
          </p>

          {/* Subtle Editorial Golden Hour Pull Note */}
          <p className="mt-4 border-y border-[#EAE2D3] py-3 font-editorial text-base italic leading-relaxed text-stone-600 dark:border-[#2E2A24] dark:text-stone-300">
            “{photoTip}”
          </p>

          {/* Micro-Pills: Entry Fee · JR Pass · Crowd Dots · Quiet Window */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full border border-[#DFD6C3] bg-white px-3 py-1 font-mono-num text-[11px] font-medium text-[#1C1B18] dark:border-[#353028] dark:bg-[#1B1917] dark:text-[#F5F2EB]">
              {formatFee(site.entryFeeJpy, { showFreeLabel: true })}
            </span>

            <span
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-medium ${
                site.jrPassCovered
                  ? 'border border-[#14532D]/25 bg-[#14532D]/10 text-[#14532D] dark:border-[#6EE7B7]/30 dark:bg-[#14532D]/25 dark:text-[#6EE7B7]'
                  : 'border border-amber-800/25 bg-amber-500/12 text-amber-900 dark:border-amber-400/30 dark:bg-amber-500/15 dark:text-amber-200'
              }`}
            >
              {site.jrPassCovered ? (
                <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
              ) : (
                <AlertTriangle className="h-3 w-3" aria-hidden="true" />
              )}
              <span>{site.jrPassCovered ? t.card.jrPassShort : t.card.localLineShort}</span>
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DFD6C3] bg-white px-3 py-1 text-[11px] text-stone-700 dark:border-[#353028] dark:bg-[#1B1917] dark:text-stone-300">
              <Clock className="h-3 w-3 text-[#A88B56]" aria-hidden="true" />
              <span className="font-mono-num">{quietHours}</span>
              <span aria-hidden="true">·</span>
              <span>{crowdText}</span>
            </span>
          </div>

          {/* Magazine Action Row */}
          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onViewDetails(site)}
              className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#1C1B18] px-5 text-xs font-medium text-[#F7F4EC] transition-colors hover:bg-[#312F2B] dark:bg-[#F5F2EB] dark:text-[#1C1B18] dark:hover:bg-white cursor-pointer"
            >
              <span>{t.card.openMonograph}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onToggleTrip(site.id)}
              aria-pressed={isInTrip}
              className={`inline-flex h-10 items-center gap-1.5 rounded-full border px-4 text-xs font-medium transition-colors cursor-pointer ${
                isInTrip
                  ? 'border-[#B8332A] bg-[#B8332A] text-white'
                  : 'border-[#D4C9B3] bg-white text-[#1C1B18] hover:border-[#B8332A]/50 dark:border-[#3A342B] dark:bg-[#1B1917] dark:text-[#F5F2EB]'
              }`}
            >
              {isInTrip ? (
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{isInTrip ? t.card.inTrip : t.card.saveToTrip}</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleVisited(site.id)}
              aria-pressed={isVisited}
              className={`inline-flex h-10 items-center gap-1.5 rounded-full border px-4 text-xs font-medium transition-colors cursor-pointer ${
                isVisited
                  ? 'border-[#14532D]/40 bg-[#14532D]/10 text-[#14532D] dark:border-[#6EE7B7]/40 dark:bg-[#14532D]/25 dark:text-[#6EE7B7]'
                  : 'border-[#D4C9B3] bg-transparent text-stone-600 hover:bg-white hover:text-[#1C1B18] dark:border-[#3A342B] dark:text-stone-300 dark:hover:bg-[#1B1917]'
              }`}
            >
              <Stamp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {isVisited && stampedDate
                  ? t.goshuin.stampedOn(stampedDate)
                  : t.card.stampVisited}
              </span>
            </button>
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="mt-8 space-y-10">
      {renderSpread(leadSite, 0, true)}
      {restSites.map((site, idx) => renderSpread(site, idx + 1, false))}
    </div>
  );
}
