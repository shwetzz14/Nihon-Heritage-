import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  BedDouble,
  Briefcase,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileDown,
  Loader2,
  MapPin,
  Minus,
  Plus,
  RotateCcw,
  Route,
  Send,
  Sparkles,
  Stamp,
  Train,
  TrainFront,
  Trash2,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import type {
  ChatMessage,
  HeritageSite,
  ItineraryDayPlan,
  RegionId,
  VisitedStampsMap,
} from '../types/heritage';
import { useLanguage } from '../i18n/LanguageContext';
import { SpeakButton } from './SpeakButton';
import { ItineraryExportModal } from './ItineraryExportModal';
import { BookAndPlanCard } from './BookAndPlanCard';
import { getSiteBookingLinks } from '../utils/bookingLinks';
import { buildDeterministicShinkansenPlan } from '../utils/itineraryFallback';

export type DrawerTab = 'trip' | 'passport' | 'guide';

interface TripGuideDrawerProps {
  isOpen: boolean;
  activeTab: DrawerTab;
  onTabChange: (tab: DrawerTab) => void;
  onClose: () => void;
  allSites: HeritageSite[];
  tripIds: string[];
  visitedStamps: VisitedStampsMap;
  onRemoveFromTrip: (siteId: string) => void;
  onClearTrip: () => void;
  onToggleVisited: (siteId: string) => void;
  onSelectSite: (site: HeritageSite) => void;
  focusedSite: HeritageSite | null;
  onClearFocusSite: () => void;
  pendingAiPrompt: string | null;
  onConsumePendingPrompt: () => void;
}

const TRANSIT_MEAL_EST_JPY_PER_SITE = 3500;

const REGION_CORRIDOR_ORDER: Array<Exclude<RegionId, 'all'>> = [
  'hokkaido',
  'kanto',
  'chubu',
  'kansai',
  'chugoku',
  'kyushu',
];

function HankoSealSvg({
  kanji,
  shape,
  stamped,
}: {
  kanji: string;
  shape: HeritageSite['goshuinShape'];
  stamped: boolean;
}) {
  const chars = Array.from(kanji);
  const strokeColor = stamped ? '#B8332A' : '#B8AC96';

  return (
    <svg
      viewBox="0 0 88 88"
      className={`h-[72px] w-[72px] select-none transition-transform duration-300 ${
        stamped ? 'rotate-[-5deg] scale-100' : 'opacity-40'
      }`}
      aria-hidden="true"
    >
      {shape === 'square' && (
        <>
          <rect
            x="8"
            y="8"
            width="72"
            height="72"
            rx="5"
            fill={stamped ? '#B8332A' : 'none'}
            fillOpacity={stamped ? '0.08' : '0'}
            stroke={strokeColor}
            strokeWidth="3"
          />
          <rect
            x="13"
            y="13"
            width="62"
            height="62"
            rx="2.5"
            fill="none"
            stroke={strokeColor}
            strokeWidth="1"
            strokeDasharray={stamped ? undefined : '3 3'}
          />
        </>
      )}
      {shape === 'oval' && (
        <>
          <ellipse
            cx="44"
            cy="44"
            rx="32"
            ry="38"
            fill={stamped ? '#B8332A' : 'none'}
            fillOpacity={stamped ? '0.08' : '0'}
            stroke={strokeColor}
            strokeWidth="3"
          />
          <ellipse
            cx="44"
            cy="44"
            rx="27"
            ry="33"
            fill="none"
            stroke={strokeColor}
            strokeWidth="1"
            strokeDasharray={stamped ? undefined : '3 3'}
          />
        </>
      )}
      {shape === 'octagonal' && (
        <>
          <polygon
            points="28,8 60,8 80,28 80,60 60,80 28,80 8,60 8,28"
            fill={stamped ? '#B8332A' : 'none'}
            fillOpacity={stamped ? '0.08' : '0'}
            stroke={strokeColor}
            strokeWidth="3"
          />
          <polygon
            points="30,13 58,13 75,30 75,58 58,75 30,75 13,58 13,30"
            fill="none"
            stroke={strokeColor}
            strokeWidth="1"
            strokeDasharray={stamped ? undefined : '3 3'}
          />
        </>
      )}

      {chars.map((char, i) => (
        <text
          key={i}
          x="44"
          y={28 + i * 21}
          textAnchor="middle"
          fontSize="18"
          fontWeight="700"
          fill={strokeColor}
          fontFamily='"Noto Serif JP", Georgia, serif'
        >
          {char}
        </text>
      ))}
    </svg>
  );
}

export function TripGuideDrawer({
  isOpen,
  activeTab,
  onTabChange,
  onClose,
  allSites,
  tripIds,
  visitedStamps,
  onRemoveFromTrip,
  onClearTrip,
  onToggleVisited,
  onSelectSite,
  focusedSite,
  onClearFocusSite,
  pendingAiPrompt,
  onConsumePendingPrompt,
}: TripGuideDrawerProps) {
  const { language, currency, t, formatFee } = useLanguage();

  const [travelers, setTravelers] = useState<number>(2);
  const [includeTransitEst, setIncludeTransitEst] = useState<boolean>(false);
  const [exportOpen, setExportOpen] = useState<boolean>(false);
  const [copiedPassport, setCopiedPassport] = useState<boolean>(false);

  // AI Day-by-Day Route Builder State
  const [dayPlan, setDayPlan] = useState<ItineraryDayPlan[] | null>(null);
  const [isGeneratingPlan, setIsGeneratingPlan] = useState<boolean>(false);
  const [planError, setPlanError] = useState<string | null>(null);

  // AI Guide Chat State
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  const visitedIds = useMemo(() => Object.keys(visitedStamps), [visitedStamps]);

  const tripSites = useMemo(
    () =>
      tripIds
        .map((id) => allSites.find((s) => s.id === id))
        .filter((s): s is HeritageSite => Boolean(s)),
    [tripIds, allSites]
  );

  // Group saved sites by geographic region in north-to-south Shinkansen corridor order
  const groupedRegionalStops = useMemo(() => {
    const groups: Array<{ region: Exclude<RegionId, 'all'>; sites: HeritageSite[] }> = [];
    for (const region of REGION_CORRIDOR_ORDER) {
      const regionSites = tripSites
        .filter((s) => s.region === region)
        .sort((a, b) => b.lng - a.lng);
      if (regionSites.length > 0) {
        groups.push({ region, sites: regionSites });
      }
    }
    return groups;
  }, [tripSites]);

  const orderedTripSites = useMemo(
    () => groupedRegionalStops.flatMap((g) => g.sites),
    [groupedRegionalStops]
  );

  const perPersonAdmissionJpy = tripSites.reduce((sum, s) => sum + s.entryFeeJpy, 0);
  const totalAdmissionJpy = perPersonAdmissionJpy * travelers;
  const transitAndLunchJpy = includeTransitEst
    ? tripSites.length * TRANSIT_MEAL_EST_JPY_PER_SITE * travelers
    : 0;
  const grandTotalJpy = totalAdmissionJpy + transitAndLunchJpy;

  const visitedCount = visitedIds.length;
  const visitedPercent =
    allSites.length > 0 ? Math.round((visitedCount / allSites.length) * 100) : 0;

  const travelerRank =
    visitedCount >= 10
      ? t.goshuin.ranks.master
      : visitedCount >= 6
      ? t.goshuin.ranks.explorer
      : visitedCount >= 3
      ? t.goshuin.ranks.wayfarer
      : t.goshuin.ranks.novice;

  useEffect(() => {
    if (!isOpen || exportOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, exportOpen, onClose]);

  useEffect(() => {
    if (activeTab === 'guide') {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading, activeTab]);

  const tripIdsKey = tripIds.join(',');
  useEffect(() => {
    setDayPlan(null);
    setPlanError(null);
  }, [tripIdsKey, language]);

  const handleGenerateDayPlan = async () => {
    if (tripSites.length === 0 || isGeneratingPlan) return;
    setPlanError(null);
    setIsGeneratingPlan(true);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 14_000);

    try {
      const response = await fetch('/api/itinerary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          sites: orderedTripSites.map((s) => ({
            id: s.id,
            name_en: s.name_en,
            name_jp: s.name_jp,
            prefecture_en: s.prefecture_en,
            prefecture_jp: s.prefecture_jp,
            region: s.region,
            nearest_station_en: s.nearest_station_en,
            nearest_station_jp: s.nearest_station_jp,
            entryFeeJpy: s.entryFeeJpy,
            localFareExtraJpy: s.localFareExtraJpy,
            jrPassCovered: s.jrPassCovered,
            lat: s.lat,
            lng: s.lng,
          })),
          language,
          currency,
          travelers,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        days?: ItineraryDayPlan[];
        error?: string;
      };

      if (response.ok && Array.isArray(data.days) && data.days.length > 0) {
        setDayPlan(data.days);
      } else {
        setDayPlan(buildDeterministicShinkansenPlan(orderedTripSites, language));
      }
    } catch {
      setDayPlan(buildDeterministicShinkansenPlan(orderedTripSites, language));
    } finally {
      window.clearTimeout(timeoutId);
      setIsGeneratingPlan(false);
    }
  };

  const sendMessage = async (promptText: string) => {
    const trimmed = promptText.trim();
    if (!trimmed || isLoading) return;

    setErrorMsg(null);
    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
      timestamp: Date.now(),
    };

    const nextHistory = [...messages, userMessage];
    setMessages(nextHistory);
    setInput('');
    setIsLoading(true);

    try {
      const visitedSiteNames = visitedIds
        .map((id) => allSites.find((s) => s.id === id))
        .filter((s): s is HeritageSite => Boolean(s))
        .map((s) => (language === 'ja' ? s.name_jp : s.name_en));

      const response = await fetch('/api/guide', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextHistory.map((m) => ({ role: m.role, text: m.text })),
          language,
          currency,
          tripSites: orderedTripSites.map((s) => ({
            name_en: s.name_en,
            name_jp: s.name_jp,
            prefecture_en: s.prefecture_en,
            prefecture_jp: s.prefecture_jp,
            entryFeeJpy: s.entryFeeJpy,
          })),
          visitedSiteNames,
          focusedSite: focusedSite
            ? {
                name_en: focusedSite.name_en,
                name_jp: focusedSite.name_jp,
                prefecture_en: focusedSite.prefecture_en,
                prefecture_jp: focusedSite.prefecture_jp,
                nearest_station_en: focusedSite.nearest_station_en,
                nearest_station_jp: focusedSite.nearest_station_jp,
                entryFeeJpy: focusedSite.entryFeeJpy,
                best_season_en: focusedSite.best_season_en,
                best_season_jp: focusedSite.best_season_jp,
              }
            : null,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        reply?: string;
        error?: string;
      };
      if (!response.ok || !data.reply) {
        throw new Error(data.error || t.drawer.guide.errorFallback);
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          text: data.reply!,
          timestamp: Date.now(),
        },
      ]);
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : t.drawer.guide.errorFallback);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen && activeTab === 'guide' && pendingAiPrompt) {
      const promptToRun = pendingAiPrompt;
      onConsumePendingPrompt();
      void sendMessage(promptToRun);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, activeTab, pendingAiPrompt]);

  const handleCopyPassport = async () => {
    const stampedLines = allSites
      .filter((s) => Boolean(visitedStamps[s.id]))
      .map((s) => `⛩️ ${s.name_jp} (${s.name_en}) [${s.goshuinKanji}] · ${visitedStamps[s.id]}`)
      .join('\n');

    const text = [
      `Nihon Heritage (日本遺産) — ${t.goshuin.title}`,
      `${t.goshuin.rankLabel}: ${travelerRank}`,
      `${t.goshuin.collectedLabel(visitedCount, allSites.length)} (${visitedPercent}%)`,
      '',
      stampedLines || (language === 'ja' ? 'まだ押印がありません' : 'No seals collected yet.'),
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedPassport(true);
    window.setTimeout(() => setCopiedPassport(false), 2200);
  };

  const handleDownloadPassportPng = () => {
    const canvas = document.createElement('canvas');
    const width = 1200;
    const height = 880;
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#F7F4EC';
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = '#C6B694';
    ctx.lineWidth = 3;
    ctx.strokeRect(24, 24, width - 48, height - 48);
    ctx.strokeStyle = '#DFD6C3';
    ctx.lineWidth = 1;
    ctx.strokeRect(34, 34, width - 68, height - 68);

    ctx.fillStyle = '#B8332A';
    ctx.font = '600 15px monospace';
    ctx.fillText('NIHON HERITAGE · 御朱印帳', 64, 80);

    ctx.fillStyle = '#1C1B18';
    ctx.font = '700 34px Georgia, serif';
    ctx.fillText(t.goshuin.title, 64, 122);

    ctx.fillStyle = '#6B6257';
    ctx.font = '500 18px sans-serif';
    ctx.fillText(
      `${t.goshuin.rankLabel}: ${travelerRank}   ·   ${t.goshuin.collectedLabel(
        visitedCount,
        allSites.length
      )}`,
      64,
      156
    );

    ctx.strokeStyle = '#DFD6C3';
    ctx.beginPath();
    ctx.moveTo(64, 178);
    ctx.lineTo(width - 64, 178);
    ctx.stroke();

    const cols = 4;
    const cellW = 256;
    const cellH = 198;
    const startX = 68;
    const startY = 204;
    const gapX = 14;
    const gapY = 14;

    allSites.forEach((site, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const x = startX + col * (cellW + gapX);
      const y = startY + row * (cellH + gapY);
      const stampDate = visitedStamps[site.id];
      const stamped = Boolean(stampDate);

      ctx.fillStyle = stamped ? '#FFFFFF' : '#F2ECE0';
      ctx.fillRect(x, y, cellW, cellH);
      ctx.strokeStyle = stamped ? '#D5C9B1' : '#E5DEC9';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x, y, cellW, cellH);

      const cx = x + cellW / 2;
      const cy = y + 72;
      ctx.save();
      ctx.translate(cx, cy);
      if (stamped) ctx.rotate(-0.07);
      ctx.strokeStyle = stamped ? '#B8332A' : '#C8BFA8';
      ctx.lineWidth = 3;
      ctx.strokeRect(-32, -38, 64, 76);
      ctx.fillStyle = stamped ? '#B8332A' : '#C8BFA8';
      ctx.font = '700 20px serif';
      ctx.textAlign = 'center';
      Array.from(site.goshuinKanji).forEach((ch, ci) => {
        ctx.fillText(ch, 0, -14 + ci * 22);
      });
      ctx.restore();

      ctx.textAlign = 'center';
      ctx.fillStyle = '#1C1B18';
      ctx.font = '600 13px sans-serif';
      const title = language === 'ja' ? site.name_jp : site.name_en;
      const clipped = title.length > 22 ? `${title.slice(0, 21)}…` : title;
      ctx.fillText(clipped, x + cellW / 2, y + 148);

      ctx.fillStyle = stamped ? '#B8332A' : '#8C8375';
      ctx.font = '500 11px monospace';
      ctx.fillText(
        stamped && stampDate
          ? `${site.accessionNo} · ${stampDate}`
          : `${site.accessionNo} · ${t.goshuin.uncollected}`,
        x + cellW / 2,
        y + 174
      );
      ctx.textAlign = 'left';
    });

    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `nihon-heritage-goshuin-passport-${visitedCount}of${allSites.length}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleOptimizeTrip = () => {
    const names = orderedTripSites
      .map((s) => (language === 'ja' ? s.name_jp : s.name_en))
      .join(language === 'ja' ? '、' : ', ');
    onTabChange('guide');
    void sendMessage(t.drawer.trip.optimizePrompt(names));
  };

  let stopCounter = 0;

  return (
    <>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t.drawer.title}
        className="fixed inset-0 z-50 flex justify-end"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#12110F]/60 backdrop-blur-xs"
          aria-hidden="true"
        />

        {/* Slide-Over Panel */}
        <motion.aside
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 flex h-full w-full max-w-xl flex-col border-l border-[#DFD6C3] bg-[#F7F4EC] text-[#1C1B18] shadow-2xl dark:border-[#353028] dark:bg-[#141311] dark:text-[#F5F2EB]"
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between border-b border-[#DFD6C3] px-5 py-4 dark:border-[#2F2B25]">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="inline-flex h-7 w-7 items-center justify-center rounded-[4px] bg-[#B8332A] font-editorial text-sm font-bold text-[#F7F4EC]"
              >
                旅
              </span>
              <h2 className="font-editorial text-xl font-semibold text-[#1C1B18] dark:text-[#F5F2EB]">
                {t.drawer.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.drawer.close}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DFD6C3] bg-white text-stone-600 transition-colors hover:bg-[#EFE9DC] hover:text-[#1C1B18] dark:border-[#353028] dark:bg-stone-900 dark:text-stone-300 dark:hover:bg-stone-800 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8332A]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* 3-Tab Segmented Switcher: Itinerary & Budget | Goshuin 御朱印帳 | AI Guide */}
          <div className="border-b border-[#DFD6C3] px-5 py-3 dark:border-[#2F2B25]">
            <div className="grid grid-cols-3 gap-1 rounded-full bg-[#EAE3D5] p-1 dark:bg-[#1E1C19]">
              <button
                type="button"
                onClick={() => onTabChange('trip')}
                className={`inline-flex h-9 items-center justify-center gap-1.5 rounded-full px-2 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === 'trip'
                    ? 'bg-white text-[#1C1B18] shadow-xs dark:bg-stone-800 dark:text-[#F5F2EB]'
                    : 'text-stone-600 hover:text-[#1C1B18] dark:text-stone-400 dark:hover:text-stone-200'
                }`}
              >
                <Briefcase className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">{t.drawer.tabTrip}</span>
                <span className="font-mono-num text-[10px] opacity-75">({tripSites.length})</span>
              </button>

              <button
                type="button"
                onClick={() => onTabChange('passport')}
                className={`inline-flex h-9 items-center justify-center gap-1.5 rounded-full px-2 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === 'passport'
                    ? 'bg-[#B8332A] text-white shadow-xs'
                    : 'text-stone-600 hover:text-[#1C1B18] dark:text-stone-400 dark:hover:text-stone-200'
                }`}
              >
                <Stamp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">{t.drawer.tabPassport}</span>
              </button>

              <button
                type="button"
                onClick={() => onTabChange('guide')}
                className={`inline-flex h-9 items-center justify-center gap-1.5 rounded-full px-2 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === 'guide'
                    ? 'bg-white text-[#1C1B18] shadow-xs dark:bg-stone-800 dark:text-[#F5F2EB]'
                    : 'text-stone-600 hover:text-[#1C1B18] dark:text-stone-400 dark:hover:text-stone-200'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">{t.drawer.tabGuide}</span>
              </button>
            </div>
          </div>

          {/* TAB 1: ITINERARY & BUDGET (REGION-GROUPED + ROUTE ORDER + PER-STOP LINKS + LIVE BUDGET) */}
          {activeTab === 'trip' && (
            <div className="flex flex-1 flex-col overflow-y-auto px-5 py-5 space-y-6">
              {/* Live Budget Calculator Card */}
              <section className="rounded-2xl border border-[#DFD6C3] bg-[#FCFBF7] p-5 space-y-4 dark:border-[#322D26] dark:bg-[#1A1816]">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-[#1C1B18] dark:text-[#F5F2EB]">
                    {t.drawer.trip.travelers}
                  </span>
                  <div className="inline-flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setTravelers((n) => Math.max(1, n - 1))}
                      aria-label="Decrease travelers"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#DFD6C3] bg-[#F7F4EC] text-stone-700 hover:bg-white dark:border-[#3A342B] dark:bg-stone-900 dark:text-stone-200 cursor-pointer"
                    >
                      <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <span className="min-w-[4rem] text-center font-mono-num text-sm font-medium">
                      {travelers} {t.drawer.trip.personUnit}
                    </span>
                    <button
                      type="button"
                      onClick={() => setTravelers((n) => Math.min(12, n + 1))}
                      aria-label="Increase travelers"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#DFD6C3] bg-[#F7F4EC] text-stone-700 hover:bg-white dark:border-[#3A342B] dark:bg-stone-900 dark:text-stone-200 cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <label className="flex items-start gap-3 border-t border-[#EAE2D3] pt-3.5 text-xs cursor-pointer dark:border-[#2E2A24]">
                  <input
                    type="checkbox"
                    checked={includeTransitEst}
                    onChange={(e) => setIncludeTransitEst(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-stone-300 accent-[#B8332A]"
                  />
                  <span>
                    <span className="block font-medium text-[#1C1B18] dark:text-[#F5F2EB]">
                      {t.drawer.trip.includeTransitEst}
                    </span>
                    <span className="mt-0.5 block text-stone-500 dark:text-stone-400">
                      {t.drawer.trip.transitEstNote}
                    </span>
                  </span>
                </label>

                <div className="space-y-2 border-t border-[#EAE2D3] pt-3.5 text-sm dark:border-[#2E2A24]">
                  <div className="flex items-center justify-between text-xs text-stone-600 dark:text-stone-400">
                    <span>
                      {t.drawer.trip.admissionTotal} ({t.drawer.trip.perPerson})
                    </span>
                    <span className="font-mono-num">{formatFee(perPersonAdmissionJpy)}</span>
                  </div>
                  <div className="flex items-baseline justify-between pt-1">
                    <span className="font-medium text-[#1C1B18] dark:text-[#F5F2EB]">
                      {t.drawer.trip.grandTotal}
                    </span>
                    <span className="font-mono-num text-2xl font-semibold text-[#B8332A] dark:text-[#F08A7B]">
                      {formatFee(grandTotalJpy)}
                    </span>
                  </div>
                </div>
              </section>

              {/* Saved Sites Grouped by Region in Suggested Route Order */}
              <section className="space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-xs font-semibold tracking-wide text-stone-600 dark:text-stone-300">
                      {t.drawer.trip.selectedSites}
                    </h3>
                    {tripSites.length > 0 && (
                      <p className="mt-0.5 text-[11px] text-stone-500 dark:text-stone-400">
                        {t.drawer.trip.groupedByRegion}
                      </p>
                    )}
                  </div>
                  {tripSites.length > 0 && (
                    <button
                      type="button"
                      onClick={onClearTrip}
                      className="text-xs text-stone-500 hover:text-[#B8332A] transition-colors cursor-pointer"
                    >
                      {t.drawer.trip.clearTrip}
                    </button>
                  )}
                </div>

                {tripSites.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-[#D4C9B3] px-5 py-10 text-center dark:border-[#353028]">
                    <p className="font-editorial text-xl font-medium text-[#1C1B18] dark:text-[#F5F2EB]">
                      {t.drawer.trip.emptyTitle}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-stone-500 dark:text-stone-400">
                      {t.drawer.trip.emptyDesc}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {groupedRegionalStops.map((group) => (
                      <div
                        key={group.region}
                        className="overflow-hidden rounded-2xl border border-[#DFD6C3] bg-[#FCFBF7] dark:border-[#322D26] dark:bg-[#1A1816]"
                      >
                        {/* Region Group Header */}
                        <div className="flex items-center justify-between border-b border-[#EAE2D3] bg-[#F2ECE0]/80 px-4 py-2 text-xs dark:border-[#2E2A24] dark:bg-[#201D19]">
                          <span className="inline-flex items-center gap-1.5 font-semibold text-[#1C1B18] dark:text-[#F5F2EB]">
                            <MapPin
                              className="h-3.5 w-3.5 text-[#B8332A] dark:text-[#F08A7B]"
                              aria-hidden="true"
                            />
                            <span>{t.regions[group.region]}</span>
                          </span>
                          <span className="font-mono-num text-[11px] text-[#7A6642] dark:text-[#C4A86E]">
                            {group.sites.length}{' '}
                            {language === 'ja' ? '箇所' : group.sites.length === 1 ? 'stop' : 'stops'}
                          </span>
                        </div>

                        <ul className="divide-y divide-[#EAE2D3] dark:divide-[#2E2A24]">
                          {group.sites.map((site) => {
                            stopCounter += 1;
                            const stopNum = stopCounter;
                            const stampedDate = visitedStamps[site.id];
                            const isVisited = Boolean(stampedDate);
                            const primary = language === 'ja' ? site.name_jp : site.name_en;
                            const secondary = language === 'ja' ? site.name_en : site.name_jp;
                            const booking = getSiteBookingLinks(site);

                            return (
                              <li key={site.id} className="p-4 space-y-2.5">
                                <div className="flex items-start justify-between gap-3">
                                  <div className="min-w-0 flex-1">
                                    <div className="flex flex-wrap items-center gap-2">
                                      <span className="inline-flex items-center rounded-full bg-[#B8332A]/12 px-2 py-0.5 font-mono-num text-[10px] font-semibold text-[#B8332A] dark:bg-[#B8332A]/25 dark:text-[#F08A7B]">
                                        {t.drawer.trip.suggestedStop(stopNum)}
                                      </span>
                                      <button
                                        type="button"
                                        onClick={() => onSelectSite(site)}
                                        className="text-left font-editorial text-base font-semibold text-[#1C1B18] hover:text-[#B8332A] dark:text-[#F5F2EB] dark:hover:text-[#F08A7B] transition-colors cursor-pointer"
                                      >
                                        {primary}
                                      </button>
                                      <SpeakButton
                                        text={site.name_jp}
                                        speechKey={`trip-${site.id}`}
                                        compact
                                      />
                                    </div>
                                    <p className="mt-0.5 text-[11px] text-stone-500 dark:text-stone-400 truncate">
                                      {secondary} ·{' '}
                                      {language === 'ja'
                                        ? site.nearest_station_jp
                                        : site.nearest_station_en}
                                    </p>
                                  </div>

                                  <button
                                    type="button"
                                    onClick={() => onRemoveFromTrip(site.id)}
                                    aria-label={`${t.drawer.trip.remove} ${primary}`}
                                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-stone-400 hover:bg-[#EFE9DC] hover:text-[#B8332A] dark:hover:bg-stone-800 cursor-pointer"
                                  >
                                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                                  </button>
                                </div>

                                {/* Fee + Stamp + Per-Stop Hotel & Train Links */}
                                <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 text-xs">
                                  <div className="flex items-center gap-3">
                                    <span className="font-mono-num font-semibold text-[#1C1B18] dark:text-[#F5F2EB]">
                                      {formatFee(site.entryFeeJpy, { showFreeLabel: true })}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => onToggleVisited(site.id)}
                                      className={`inline-flex items-center gap-1 text-[11px] cursor-pointer ${
                                        isVisited
                                          ? 'text-[#14532D] dark:text-[#6EE7B7] font-medium'
                                          : 'text-stone-500 hover:text-[#B8332A] dark:text-stone-400'
                                      }`}
                                    >
                                      <Stamp className="h-3 w-3" aria-hidden="true" />
                                      <span>
                                        {isVisited && stampedDate
                                          ? t.goshuin.stampedOn(stampedDate)
                                          : t.card.stampVisited}
                                      </span>
                                    </button>
                                  </div>

                                  {/* Per-Stop Hotel & Train Quick Links */}
                                  <div className="flex items-center gap-1.5">
                                    <a
                                      href={booking.bookingHotels}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex h-7 items-center gap-1 rounded-full border border-[#DFD6C3] bg-[#F7F4EC] px-2.5 text-[11px] font-medium text-[#1C1B18] transition-colors hover:border-[#B8332A]/50 hover:text-[#B8332A] dark:border-[#3A342B] dark:bg-[#141311] dark:text-[#F5F2EB]"
                                    >
                                      <BedDouble className="h-3 w-3 text-[#A88B56]" aria-hidden="true" />
                                      <span>{t.drawer.trip.hotelForStop}</span>
                                      <ExternalLink className="h-2.5 w-2.5 opacity-60" aria-hidden="true" />
                                    </a>
                                    <a
                                      href={site.jrPassCovered ? booking.smartEx : booking.klookJrPass}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex h-7 items-center gap-1 rounded-full border border-[#DFD6C3] bg-[#F7F4EC] px-2.5 text-[11px] font-medium text-[#1C1B18] transition-colors hover:border-[#B8332A]/50 hover:text-[#B8332A] dark:border-[#3A342B] dark:bg-[#141311] dark:text-[#F5F2EB]"
                                    >
                                      <TrainFront className="h-3 w-3 text-[#14532D] dark:text-[#6EE7B7]" aria-hidden="true" />
                                      <span>{t.drawer.trip.trainForStop}</span>
                                      <ExternalLink className="h-2.5 w-2.5 opacity-60" aria-hidden="true" />
                                    </a>
                                  </div>
                                </div>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}

                {tripSites.length > 0 && (
                  <div className="space-y-4 pt-1">
                    {/* AI Day-by-Day Route Builder */}
                    <section className="rounded-2xl border border-[#DFD6C3] bg-[#FCFBF7] p-4 space-y-3.5 dark:border-[#322D26] dark:bg-[#1A1816]">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <Route
                            className="h-4 w-4 text-[#B8332A] dark:text-[#F08A7B]"
                            aria-hidden="true"
                          />
                          <h3 className="font-editorial text-base font-semibold text-[#1C1B18] dark:text-[#F5F2EB]">
                            {t.routeBuilder.heading}
                          </h3>
                        </div>
                        <p className="mt-0.5 text-[11px] leading-relaxed text-stone-500 dark:text-stone-400">
                          {t.routeBuilder.subtitle}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => void handleGenerateDayPlan()}
                        disabled={isGeneratingPlan}
                        className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#B8332A] px-4 text-xs font-medium text-white transition-colors hover:bg-[#9C2921] disabled:opacity-60 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8332A]"
                      >
                        {isGeneratingPlan ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                            <span>{t.routeBuilder.generating}</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="h-4 w-4" aria-hidden="true" />
                            <span>
                              {dayPlan ? t.routeBuilder.regenerateBtn : t.routeBuilder.generateBtn}
                            </span>
                          </>
                        )}
                      </button>

                      {planError && (
                        <div
                          role="alert"
                          className="rounded-xl border border-[#B8332A]/40 bg-[#B8332A]/8 px-3 py-2 text-xs text-[#9C2921] dark:border-[#F08A7B]/40 dark:bg-[#B8332A]/20 dark:text-[#FCA5A5]"
                        >
                          {planError}
                        </div>
                      )}

                      {dayPlan && dayPlan.length > 0 && (
                        <ol className="space-y-3 pt-1">
                          {dayPlan.map((day) => {
                            const daySites = day.siteIds
                              .map((id) => allSites.find((s) => s.id === id))
                              .filter((s): s is HeritageSite => Boolean(s));
                            const dayEntryPerPersonJpy = daySites.reduce(
                              (sum, s) => sum + s.entryFeeJpy,
                              0
                            );
                            const dayTotalGroupJpy =
                              (day.estimatedTrainJpy + dayEntryPerPersonJpy) * travelers;
                            const hotelUrl = `https://www.booking.com/searchresults.html?ss=${encodeURIComponent(
                              `${day.hotelSearchQuery} Japan`
                            )}`;

                            return (
                              <li
                                key={`${day.dayNumber}-${day.baseCity}`}
                                className="rounded-xl border border-[#EAE2D3] bg-[#F7F4EC] p-3.5 space-y-2.5 dark:border-[#322D26] dark:bg-[#141311]"
                              >
                                <div className="flex flex-wrap items-start justify-between gap-2">
                                  <div className="min-w-0">
                                    <span className="inline-flex items-center rounded-full bg-[#B8332A] px-2.5 py-0.5 font-mono-num text-[10px] font-semibold text-white">
                                      {t.routeBuilder.dayLabel(day.dayNumber)}
                                    </span>
                                    <h4 className="mt-1 font-editorial text-base font-semibold text-[#1C1B18] dark:text-[#F5F2EB]">
                                      {day.regionTitle}
                                    </h4>
                                  </div>
                                  <div className="text-right shrink-0">
                                    <span className="block text-[10px] text-stone-500 dark:text-stone-400">
                                      {t.routeBuilder.dailyBudgetLabel}
                                    </span>
                                    <span className="font-mono-num text-sm font-semibold text-[#B8332A] dark:text-[#F08A7B]">
                                      {formatFee(dayTotalGroupJpy)}
                                    </span>
                                  </div>
                                </div>

                                <div className="flex items-center gap-1.5 text-xs text-stone-600 dark:text-stone-300">
                                  <MapPin
                                    className="h-3.5 w-3.5 shrink-0 text-[#7A6642] dark:text-[#C4A86E]"
                                    aria-hidden="true"
                                  />
                                  <span className="text-stone-500 dark:text-stone-400">
                                    {t.routeBuilder.baseCityLabel}:
                                  </span>
                                  <span className="font-medium text-[#1C1B18] dark:text-[#F5F2EB]">
                                    {day.baseCity}
                                  </span>
                                </div>

                                <div className="flex flex-wrap gap-1.5">
                                  {daySites.map((s) => (
                                    <button
                                      key={s.id}
                                      type="button"
                                      onClick={() => onSelectSite(s)}
                                      className="inline-flex items-center gap-1 rounded-full border border-[#DFD6C3] bg-white px-2.5 py-1 text-xs font-medium text-[#1C1B18] transition-colors hover:border-[#B8332A]/50 hover:text-[#B8332A] dark:border-[#3A342B] dark:bg-[#1E1C19] dark:text-[#F5F2EB] cursor-pointer"
                                    >
                                      <span>{language === 'ja' ? s.name_jp : s.name_en}</span>
                                    </button>
                                  ))}
                                </div>

                                <div className="space-y-1 border-t border-[#EAE2D3] pt-2 text-xs leading-relaxed text-stone-600 dark:border-[#2F2B25] dark:text-stone-300">
                                  <p className="flex items-start gap-1.5">
                                    <Train
                                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B8332A] dark:text-[#F08A7B]"
                                      aria-hidden="true"
                                    />
                                    <span>{day.shinkansenNote}</span>
                                  </p>
                                  <p className="text-[11px] text-stone-500 dark:text-stone-400">
                                    {day.pacingTip}
                                  </p>
                                </div>

                                <a
                                  href={hotelUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-full border border-[#D4C9B3] bg-white px-3 text-xs font-medium text-[#1C1B18] transition-colors hover:border-[#B8332A]/50 hover:bg-[#F3EEE3] dark:border-[#3A342B] dark:bg-[#1C1A18] dark:text-[#F5F2EB] dark:hover:bg-[#26231F] whitespace-nowrap"
                                >
                                  <BedDouble
                                    className="h-3.5 w-3.5 text-[#B8332A] dark:text-[#F08A7B]"
                                    aria-hidden="true"
                                  />
                                  <span>{t.routeBuilder.bookHotelsForStop}</span>
                                  <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
                                </a>
                              </li>
                            );
                          })}
                        </ol>
                      )}
                    </section>

                    {/* Direct Travel Passes for Saved Trip */}
                    <BookAndPlanCard sites={orderedTripSites} compact />

                    <div className="space-y-2.5">
                      <button
                        type="button"
                        onClick={() => setExportOpen(true)}
                        className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-[#D4C9B3] bg-white px-4 text-xs font-medium text-[#1C1B18] transition-colors hover:bg-[#F3EEE3] dark:border-[#3A342B] dark:bg-stone-900 dark:text-[#F5F2EB] dark:hover:bg-stone-800 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8332A]"
                      >
                        <FileDown className="h-4 w-4 text-[#B8332A] dark:text-[#F08A7B]" aria-hidden="true" />
                        <span>{t.drawer.trip.exportItinerary}</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleOptimizeTrip}
                        className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-[#B8332A]/40 bg-white px-4 text-xs font-medium text-[#B8332A] transition-colors hover:bg-[#B8332A]/8 dark:border-[#F08A7B]/40 dark:bg-stone-900 dark:text-[#F08A7B] dark:hover:bg-[#B8332A]/20 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8332A]"
                      >
                        <Sparkles className="h-4 w-4" aria-hidden="true" />
                        <span>{t.drawer.trip.optimizeWithAi}</span>
                      </button>
                    </div>
                  </div>
                )}
              </section>
            </div>
          )}

          {/* TAB 2: GOSHUIN PASSPORT 御朱印帳 (12 STAMP SLOTS + VISIT DATES + ACHIEVEMENT TITLES) */}
          {activeTab === 'passport' && (
            <div className="flex flex-1 flex-col overflow-y-auto px-5 py-5 space-y-5">
              {/* Achievement Title & Progress Card */}
              <section className="rounded-2xl border border-[#DFD6C3] bg-[#FCFBF7] p-5 space-y-4 dark:border-[#322D26] dark:bg-[#1A1816]">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#B8332A]/30 bg-[#B8332A]/10 text-[#B8332A] dark:text-[#F08A7B]">
                      <Award className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-[11px] font-medium text-stone-500 dark:text-stone-400">
                        {t.goshuin.rankLabel}
                      </p>
                      <h3 className="font-editorial text-xl font-semibold text-[#1C1B18] dark:text-[#F5F2EB]">
                        {travelerRank}
                      </h3>
                    </div>
                  </div>
                  <span className="font-mono-num text-xs font-semibold text-[#B8332A] dark:text-[#F08A7B]">
                    {visitedPercent}%
                  </span>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#7A6642] dark:text-[#C4A86E]">
                      {t.goshuin.collectedLabel(visitedCount, allSites.length)}
                    </span>
                    <span className="font-mono-num text-[11px] text-stone-500 dark:text-stone-400">
                      {visitedCount} / {allSites.length}
                    </span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#EAE2D3] dark:bg-[#2F2B25]">
                    <div
                      className="h-full rounded-full bg-[#B8332A] transition-all duration-300 dark:bg-[#E06B60]"
                      style={{ width: `${visitedPercent}%` }}
                    />
                  </div>
                </div>

                {/* Export / Copy Passport Buttons */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={handleDownloadPassportPng}
                    className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-full bg-[#B8332A] px-3.5 text-xs font-medium text-white transition-colors hover:bg-[#9C2921] whitespace-nowrap cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.goshuin.downloadCard}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleCopyPassport()}
                    className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full border border-[#D4C9B3] bg-white px-3.5 text-xs font-medium text-[#1C1B18] transition-colors hover:bg-[#F3EEE3] dark:border-[#3A342B] dark:bg-stone-900 dark:text-[#F5F2EB] whitespace-nowrap cursor-pointer"
                  >
                    {copiedPassport ? (
                      <Check className="h-3.5 w-3.5 text-[#14532D] dark:text-[#6EE7B7]" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>{copiedPassport ? t.goshuin.copied : t.goshuin.copyProgress}</span>
                  </button>
                </div>
              </section>

              {/* 12 Goshuin Stamp Slots with Red Hanko Seals & Visit Dates */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {allSites.map((site) => {
                  const stampDate = visitedStamps[site.id];
                  const stamped = Boolean(stampDate);
                  const primary = language === 'ja' ? site.name_jp : site.name_en;

                  return (
                    <button
                      key={site.id}
                      type="button"
                      onClick={() => onToggleVisited(site.id)}
                      aria-pressed={stamped}
                      className={`group flex flex-col items-center justify-between rounded-2xl border p-3.5 text-center transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8332A] ${
                        stamped
                          ? 'border-[#C6B694] bg-[#FCFBF7] shadow-xs hover:border-[#B8332A]/60 dark:border-[#4A4235] dark:bg-[#1E1C19]'
                          : 'border-dashed border-[#D8CEBA] bg-[#F2ECE0]/60 hover:border-[#B8332A]/45 hover:bg-white dark:border-[#322D26] dark:bg-[#171513] dark:hover:bg-[#1B1917]'
                      }`}
                    >
                      <span className="font-mono-num text-[10px] tracking-widest text-[#8B7347] dark:text-[#C4A86E]">
                        {site.accessionNo}
                      </span>

                      <div className="my-1.5">
                        <HankoSealSvg
                          kanji={site.goshuinKanji}
                          shape={site.goshuinShape}
                          stamped={stamped}
                        />
                      </div>

                      <div className="w-full">
                        <p className="font-editorial text-sm font-semibold leading-snug text-[#1C1B18] dark:text-[#F5F2EB] line-clamp-2">
                          {primary}
                        </p>
                        {stamped && stampDate ? (
                          <p className="mt-1.5 font-mono-num text-[10px] font-medium text-[#B8332A] dark:text-[#F08A7B]">
                            {t.goshuin.stampedOn(stampDate)}
                          </p>
                        ) : (
                          <p className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-medium text-stone-500 group-hover:text-[#B8332A] dark:text-stone-400">
                            <Stamp className="h-3 w-3" aria-hidden="true" />
                            <span>{t.goshuin.stampNow}</span>
                          </p>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 3: AI HERITAGE GUIDE */}
          {activeTab === 'guide' && (
            <div className="flex flex-1 flex-col overflow-hidden">
              <div className="flex items-center justify-between gap-2 border-b border-[#DFD6C3] bg-[#F2ECE0]/70 px-5 py-2.5 text-xs dark:border-[#2F2B25] dark:bg-[#1B1918]">
                <span className="text-stone-600 dark:text-stone-300">
                  {t.drawer.guide.modeIndicator}
                </span>
                {messages.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setMessages([]);
                      setErrorMsg(null);
                    }}
                    className="inline-flex items-center gap-1 text-stone-500 hover:text-[#1C1B18] dark:text-stone-400 dark:hover:text-stone-100 cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    <span>{t.drawer.guide.clearChat}</span>
                  </button>
                )}
              </div>

              {focusedSite && (
                <div className="flex items-center justify-between gap-2 border-b border-[#DFD6C3] bg-white px-5 py-2.5 text-xs dark:border-[#2F2B25] dark:bg-[#181716]">
                  <div className="min-w-0 truncate">
                    <span className="text-stone-500 dark:text-stone-400">
                      {t.drawer.guide.focusedSiteLabel}:{' '}
                    </span>
                    <span className="font-medium text-[#1C1B18] dark:text-[#F5F2EB]">
                      {language === 'ja' ? focusedSite.name_jp : focusedSite.name_en}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={onClearFocusSite}
                    className="shrink-0 text-stone-500 hover:text-[#B8332A] cursor-pointer"
                  >
                    {t.drawer.guide.clearFocus}
                  </button>
                </div>
              )}

              <div className="flex-1 overflow-y-auto px-5 py-5 space-y-4">
                <div className="rounded-2xl border border-[#DFD6C3] bg-[#FCFBF7] p-4 text-sm leading-relaxed text-stone-700 dark:border-[#322D26] dark:bg-[#1B1918] dark:text-stone-200">
                  <p className="font-editorial text-lg font-semibold text-[#1C1B18] dark:text-[#F5F2EB]">
                    {t.drawer.guide.heading}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-stone-600 dark:text-stone-300">
                    {t.drawer.guide.welcomeMessage}
                  </p>

                  {messages.length === 0 && (
                    <div className="mt-4 flex flex-col gap-2">
                      {t.drawer.guide.quickPrompts.map((q) => (
                        <button
                          key={q}
                          type="button"
                          onClick={() => void sendMessage(q)}
                          className="rounded-xl border border-[#DFD6C3] bg-[#F7F4EC] px-3.5 py-2.5 text-left text-xs text-[#1C1B18] transition-colors hover:border-[#B8332A]/50 hover:bg-white dark:border-[#3A342B] dark:bg-[#141311] dark:text-stone-200 dark:hover:border-[#F08A7B]/50 cursor-pointer"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                        msg.role === 'user'
                          ? 'bg-[#1C1B18] text-[#F7F4EC] dark:bg-[#F5F2EB] dark:text-[#1C1B18]'
                          : 'border border-[#DFD6C3] bg-[#FCFBF7] text-[#1C1B18] dark:border-[#322D26] dark:bg-[#1B1918] dark:text-[#F5F2EB]'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}

                {isLoading && (
                  <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
                    <Loader2 className="h-3.5 w-3.5 animate-spin text-[#B8332A]" aria-hidden="true" />
                    <span>{t.drawer.guide.thinking}</span>
                  </div>
                )}

                {errorMsg && (
                  <div
                    role="alert"
                    className="rounded-xl border border-[#B8332A]/40 bg-[#B8332A]/8 px-3.5 py-2.5 text-xs text-[#9C2921] dark:border-[#F08A7B]/40 dark:bg-[#B8332A]/20 dark:text-[#FCA5A5]"
                  >
                    {errorMsg}
                  </div>
                )}

                <div ref={chatEndRef} />
              </div>

              <form
                onSubmit={handleSubmit}
                className="border-t border-[#DFD6C3] bg-[#FCFBF7] p-4 dark:border-[#2F2B25] dark:bg-[#181716]"
              >
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={t.drawer.guide.placeholder}
                    disabled={isLoading}
                    className="h-11 flex-1 rounded-full border border-[#D4C9B3] bg-[#F7F4EC] px-4 text-sm text-[#1C1B18] placeholder:text-stone-400 focus:border-[#B8332A] focus:outline-none dark:border-[#3A342B] dark:bg-[#141311] dark:text-[#F5F2EB] dark:placeholder:text-stone-500"
                  />
                  <button
                    type="submit"
                    disabled={isLoading || !input.trim()}
                    aria-label={t.drawer.guide.send}
                    className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full bg-[#B8332A] px-5 text-xs font-medium text-white transition-colors hover:bg-[#9C2921] disabled:opacity-45 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8332A]"
                  >
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.drawer.guide.send}</span>
                  </button>
                </div>
              </form>
            </div>
          )}
        </motion.aside>
      </div>

      {/* Printable / Copyable Itinerary Export Modal */}
      <ItineraryExportModal
        isOpen={exportOpen}
        onClose={() => setExportOpen(false)}
        sites={orderedTripSites}
        travelers={travelers}
        includeTransitEst={includeTransitEst}
        perPersonAdmissionJpy={perPersonAdmissionJpy}
        transitAndLunchJpy={transitAndLunchJpy}
        grandTotalJpy={grandTotalJpy}
      />
    </>
  );
}
