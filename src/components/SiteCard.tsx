import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  Bookmark,
  Check,
  CheckCircle2,
  Stamp,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { HeritageSite } from '../types/heritage';
import { useLanguage } from '../i18n/LanguageContext';
import { SiteMediaFrame } from './ArchivalPlate';
import { speakJapanese, subscribeSpeech } from '../utils/speech';

interface SiteCardProps {
  site: HeritageSite;
  isInTrip: boolean;
  isVisited: boolean;
  visitedDate?: string;
  onViewDetails: (site: HeritageSite) => void;
  onToggleTrip: (siteId: string) => void;
  onToggleVisited: (siteId: string) => void;
}

export function getCrowdIntensity(site: HeritageSite): 1 | 2 | 3 {
  if (
    site.id === 'kyoto-monuments' ||
    site.id === 'nara-monuments' ||
    site.id === 'itsukushima-shrine' ||
    site.id === 'mount-fuji'
  ) {
    return 3;
  }
  if (
    site.id === 'yakushima' ||
    site.id === 'shiretoko' ||
    site.id === 'kii-mountain-range'
  ) {
    return 1;
  }
  return 2;
}

export function SiteCard({
  site,
  isInTrip,
  isVisited,
  visitedDate,
  onViewDetails,
  onToggleTrip,
  onToggleVisited,
}: SiteCardProps) {
  const { language, t, formatFee } = useLanguage();
  const speechKey = `card-hover-${site.id}`;
  const [speakingKey, setSpeakingKey] = useState<string | null>(null);

  useEffect(() => subscribeSpeech(setSpeakingKey), []);
  const isSpeaking = speakingKey === speechKey;

  const primaryTitle = language === 'ja' ? site.name_jp : site.name_en;
  const secondaryTitle = language === 'ja' ? site.name_en : site.name_jp;
  const prefecture = language === 'ja' ? site.prefecture_jp : site.prefecture_en;
  const summary = language === 'ja' ? site.summary_jp : site.summary_en;
  const categoryLabel = site.category === 'cultural' ? t.card.cultural : t.card.natural;
  const quietHours = language === 'ja' ? site.quiet_hours_jp : site.quiet_hours_en;
  const peakHours = language === 'ja' ? site.peak_hours_jp : site.peak_hours_en;

  const crowdLevel = getCrowdIntensity(site);
  const crowdText =
    crowdLevel === 1
      ? t.card.crowdLow
      : crowdLevel === 2
      ? t.card.crowdModerate
      : t.card.crowdHigh;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#DFD6C3] bg-[#FCFBF7] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[#C6B694] hover:shadow-[0_18px_36px_-18px_rgba(28,27,24,0.2)] dark:border-[#322D26] dark:bg-[#191715] dark:hover:border-[#4D4437] dark:hover:shadow-[0_18px_36px_-18px_rgba(0,0,0,0.65)]">
      {/* 4:3 Image Frame with Inner Hairline, UNESCO Year + Region Badge, & Hover Actions */}
      <div className="relative overflow-hidden">
        <button
          type="button"
          onClick={() => onViewDetails(site)}
          className="block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#B8332A]"
          aria-label={`${t.card.openMonograph}: ${primaryTitle}`}
        >
          <SiteMediaFrame site={site} aspectClass="aspect-[4/3]" />
        </button>

        {/* Visited Red Hanko Corner Seal Badge */}
        {isVisited && (
          <span
            title={visitedDate ? t.goshuin.stampedOn(visitedDate) : t.goshuin.stamped}
            className="pointer-events-none absolute right-5 top-5 inline-flex h-8 w-8 rotate-[-6deg] items-center justify-center rounded-[4px] border border-[#F7F4EC]/75 bg-[#B8332A] font-editorial text-xs font-bold text-[#F7F4EC] shadow-md"
          >
            {Array.from(site.goshuinKanji)[0]}
          </span>
        )}

        {/* Hover / Focus Action Overlay Bar: Listen · Save to Trip · Stamp Visited */}
        <div className="absolute inset-x-4 bottom-4 z-10 flex items-center justify-between gap-1.5 rounded-full border border-[#F7F4EC]/30 bg-[#141311]/82 p-1.5 text-[#F7F4EC] opacity-95 backdrop-blur-md transition-all duration-200 sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 sm:group-focus-within:translate-y-0 sm:group-focus-within:opacity-100">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              speakJapanese(site.name_jp, speechKey);
            }}
            aria-label={`${isSpeaking ? t.audio.stop : t.audio.listen}: ${site.name_jp}`}
            className={`inline-flex h-8 flex-1 items-center justify-center gap-1.5 rounded-full px-2.5 text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7F4EC] ${
              isSpeaking
                ? 'bg-[#B8332A] text-white'
                : 'hover:bg-white/15 text-[#F7F4EC]'
            }`}
          >
            {isSpeaking ? (
              <VolumeX className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            ) : (
              <Volume2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            )}
            <span>{isSpeaking ? t.audio.stop : t.audio.listen}</span>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleTrip(site.id);
            }}
            aria-pressed={isInTrip}
            className={`inline-flex h-8 flex-1 items-center justify-center gap-1.5 rounded-full px-2.5 text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7F4EC] ${
              isInTrip
                ? 'bg-[#B8332A] text-white'
                : 'hover:bg-white/15 text-[#F7F4EC]'
            }`}
          >
            {isInTrip ? (
              <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            ) : (
              <Bookmark className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            )}
            <span className="truncate">{isInTrip ? t.card.inTrip : t.card.saveToTrip}</span>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleVisited(site.id);
            }}
            aria-pressed={isVisited}
            className={`inline-flex h-8 flex-1 items-center justify-center gap-1.5 rounded-full px-2.5 text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7F4EC] ${
              isVisited
                ? 'bg-[#14532D] text-[#ECFDF5]'
                : 'hover:bg-white/15 text-[#F7F4EC]'
            }`}
          >
            <Stamp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{isVisited ? t.card.visited : t.card.stampVisited}</span>
          </button>
        </div>
      </div>

      {/* Card Editorial Body */}
      <div className="flex flex-1 flex-col p-5">
        {/* Quiet Unboxed Archival Kicker */}
        <div className="flex items-center justify-between gap-2 text-xs text-stone-500 dark:text-stone-400">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-mono-num text-[11px] text-[#8B7347] dark:text-[#C4A86E]">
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
          </div>
          <span className="truncate text-[11px]">{prefecture}</span>
        </div>

        {/* Title & Bilingual Subtitle */}
        <div className="mt-2.5">
          <h3 className="font-editorial text-[1.35rem] font-semibold leading-snug text-[#1C1B18] dark:text-[#F5F2EB]">
            <button
              type="button"
              onClick={() => onViewDetails(site)}
              className="text-left transition-colors hover:text-[#B8332A] dark:hover:text-[#F08A7B] cursor-pointer focus-visible:outline-none focus-visible:underline"
            >
              {primaryTitle}
            </button>
          </h3>
          <p className="mt-0.5 text-xs text-stone-500 dark:text-stone-400 line-clamp-1">
            {secondaryTitle}
          </p>
        </div>

        {/* Editorial Summary */}
        <p className="mt-3 flex-1 text-sm leading-relaxed text-stone-600 dark:text-stone-300 line-clamp-2">
          {summary}
        </p>

        {/* Micro-Pills Row: Entry Fee (Active Currency) · JR Pass (Green) / Local Line (Amber) · Crowd Dots */}
        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          {/* Entry Fee Micro-Pill */}
          <span
            className={`inline-flex items-center rounded-full border px-2.5 py-1 font-mono-num text-[11px] font-medium ${
              site.isFreeEntry
                ? 'border-[#14532D]/25 bg-[#14532D]/8 text-[#14532D] dark:border-[#6EE7B7]/30 dark:bg-[#14532D]/25 dark:text-[#6EE7B7]'
                : 'border-[#DFD6C3] bg-[#F7F4EC] text-[#1C1B18] dark:border-[#3A342B] dark:bg-[#23201C] dark:text-[#F5F2EB]'
            }`}
          >
            {formatFee(site.entryFeeJpy, { showFreeLabel: true })}
          </span>

          {/* JR Pass (Green) or Local Line (Amber) Micro-Pill */}
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium ${
              site.jrPassCovered
                ? 'border border-[#14532D]/25 bg-[#14532D]/10 text-[#14532D] dark:border-[#6EE7B7]/30 dark:bg-[#14532D]/28 dark:text-[#6EE7B7]'
                : 'border border-amber-800/25 bg-amber-500/12 text-amber-900 dark:border-amber-400/30 dark:bg-amber-500/15 dark:text-amber-200'
            }`}
          >
            {site.jrPassCovered ? (
              <CheckCircle2 className="h-3 w-3 shrink-0" aria-hidden="true" />
            ) : (
              <AlertTriangle className="h-3 w-3 shrink-0" aria-hidden="true" />
            )}
            <span>{site.jrPassCovered ? t.card.jrPassShort : t.card.localLineShort}</span>
          </span>

          {/* Crowd Dots Micro-Pill */}
          <span
            title={`${t.card.quietLabel}: ${quietHours} | ${t.card.peakLabel}: ${peakHours}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#DFD6C3] bg-[#F7F4EC] px-2.5 py-1 text-[11px] text-stone-700 dark:border-[#3A342B] dark:bg-[#23201C] dark:text-stone-300"
          >
            <span className="inline-flex items-center gap-0.5" aria-hidden="true">
              {[1, 2, 3].map((dot) => (
                <span
                  key={dot}
                  className={`h-1.5 w-1.5 rounded-full ${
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

        {/* Hairline Footer with Quiet Hours & Open Monograph Link */}
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#EAE2D3] pt-3.5 text-xs dark:border-[#2E2A24]">
          <span className="truncate font-mono-num text-[11px] text-stone-500 dark:text-stone-400">
            {t.card.quietLabel}: {quietHours}
          </span>
          <button
            type="button"
            onClick={() => onViewDetails(site)}
            className="inline-flex items-center gap-1 font-medium text-[#1C1B18] transition-colors hover:text-[#B8332A] dark:text-[#F5F2EB] dark:hover:text-[#F08A7B] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:underline"
          >
            <span>{t.card.openMonograph}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
