import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Map as MapIcon,
  RotateCcw,
  Sparkles,
  Stamp,
  SunMedium,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { HeritageSite } from '../types/heritage';
import { useLanguage } from '../i18n/LanguageContext';
import { SpeakButton } from './SpeakButton';
import { ArchivalPlate } from './ArchivalPlate';
import {
  LayeredJapanBackdrop3D,
  SakuraEmberField,
  usePrefersReducedMotion,
} from './HeroAtmosphere3D';

interface SplitHeroProps {
  allSites: HeritageSite[];
  visitedCount: number;
  onOpenMonograph: (site: HeritageSite) => void;
  onJumpToMap: () => void;
  onOpenEtiquette: () => void;
  onOpenAiGuide: () => void;
  onOpenPassport: () => void;
  onReplayWelcome3d: () => void;
}

function useJapanGoldenHour() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(id);
  }, []);

  return useMemo(() => {
    const jstTime = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Tokyo',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(now);

    const [hourStr] = jstTime.split(':');
    const hour = Number(hourStr);

    let phaseEn = 'Next Golden Hour · 16:30–17:45';
    let phaseJa = '次のゴールデンアワー · 16:30–17:45';
    let isGoldenNow = false;

    if (hour >= 5 && hour < 7) {
      phaseEn = 'Morning Golden Hour Active';
      phaseJa = '朝のゴールデンアワー中';
      isGoldenNow = true;
    } else if (hour >= 16 && hour < 18) {
      phaseEn = 'Evening Golden Hour Active';
      phaseJa = '夕暮れゴールデンアワー中';
      isGoldenNow = true;
    } else if (hour >= 7 && hour < 16) {
      phaseEn = 'Clear Daylight · Dusk 16:30';
      phaseJa = '日中光 · 夕景 16:30頃';
    } else {
      phaseEn = 'Quiet Night · Dawn 05:45';
      phaseJa = '静寂の夜 · 朝焼け 05:45頃';
    }

    return { jstTime, phaseEn, phaseJa, isGoldenNow };
  }, [now]);
}

export function SplitHero({
  allSites,
  visitedCount,
  onOpenMonograph,
  onJumpToMap,
  onOpenEtiquette,
  onOpenAiGuide,
  onOpenPassport,
  onReplayWelcome3d,
}: SplitHeroProps) {
  const { language, t, nightTransition } = useLanguage();
  const goldenHour = useJapanGoldenHour();
  const prefersReducedMotion = usePrefersReducedMotion();
  const [duskRipple, setDuskRipple] = useState<{ id: number; leftPercent: number } | null>(null);

  useEffect(() => {
    if (!nightTransition || prefersReducedMotion) return;
    const vw = typeof window !== 'undefined' && window.innerWidth > 0 ? window.innerWidth : 1280;
    const leftPercent = Math.max(8, Math.min(96, (nightTransition.x / vw) * 100));
    setDuskRipple({ id: nightTransition.id, leftPercent });
    const timer = window.setTimeout(() => {
      setDuskRipple((cur) => (cur?.id === nightTransition.id ? null : cur));
    }, 840);
    return () => window.clearTimeout(timer);
  }, [nightTransition, prefersReducedMotion]);

  const featuredSites = useMemo(
    () => allSites.filter((s) => Boolean(s.imageUrl)),
    [allSites]
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0, rx: 0, ry: 0 });
  const [failedImageIds, setFailedImageIds] = useState<Record<string, boolean>>({});

  const markImageFailed = (id: string) => {
    setFailedImageIds((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  useEffect(() => {
    if (isPaused || featuredSites.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % featuredSites.length);
    }, 6200);
    return () => window.clearInterval(timer);
  }, [isPaused, featuredSites.length]);

  // Subtle mobile gyroscope 3D tilt listener (disabled when prefers-reduced-motion is active)
  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') return;
    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (e.beta == null || e.gamma == null) return;
      const clampedGamma = Math.max(-25, Math.min(25, e.gamma));
      const clampedBeta = Math.max(-25, Math.min(25, e.beta - 45));
      setTilt({
        x: (clampedGamma / 25) * -14,
        y: (clampedBeta / 25) * -10,
        rx: (clampedBeta / 25) * -7,
        ry: (clampedGamma / 25) * 9,
      });
    };
    window.addEventListener('deviceorientation', handleOrientation, true);
    return () => window.removeEventListener('deviceorientation', handleOrientation, true);
  }, [prefersReducedMotion]);

  const activeSite = featuredSites[activeIndex] ?? allSites[0];
  const nextSite = featuredSites[(activeIndex + 1) % featuredSites.length];
  const thirdSite = featuredSites[(activeIndex + 2) % featuredSites.length];

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      x: relX * -16,
      y: relY * -12,
      rx: relY * -8.5,
      ry: relX * 10.5,
    });
  };

  const handleHeroMouseLeave = () => {
    setTilt({ x: 0, y: 0, rx: 0, ry: 0 });
    setIsPaused(false);
  };

  const activeTitle = language === 'ja' ? activeSite.name_jp : activeSite.name_en;
  const activeSubtitle = language === 'ja' ? activeSite.name_en : activeSite.name_jp;
  const activePrefecture = language === 'ja' ? activeSite.prefecture_jp : activeSite.prefecture_en;

  return (
    <section
      aria-label={t.hero.featuredSanctuary}
      onMouseMove={handleHeroMouseMove}
      onMouseLeave={handleHeroMouseLeave}
      className="relative overflow-hidden border-b border-[#DFD6C3] transition-colors duration-[800ms] ease-out dark:border-[#2F2B25] dark:bg-[#12110F]"
    >
      {/* Smooth 0.8s Twilight Dusk Ripple / Crossfade Wave when Entering Night Mode */}
      {duskRipple && !prefersReducedMotion && (
        <div
          key={duskRipple.id}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 overflow-hidden"
        >
          <span
            className="animate-twilight-ripple absolute top-0 block h-[1100px] w-[1100px] rounded-full"
            style={{
              left: `${duskRipple.leftPercent}%`,
              background:
                'radial-gradient(circle, rgba(18,17,15,0.88) 0%, rgba(28,25,36,0.72) 48%, rgba(251,191,36,0.22) 72%, rgba(217,249,157,0.12) 84%, transparent 100%)',
            }}
          />
        </div>
      )}

      {/* Floating 3D Sakura Petals (Light) & Bioluminescent Hotaru Fireflies (Dark) across Hero */}
      <div className="pointer-events-none absolute inset-0 z-20">
        <SakuraEmberField density="hero" />
      </div>

      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-stretch lg:grid-cols-12">
        {/* LEFT SPLIT: Washi Paper Canvas with 3D Mount Fuji/Torii Watermark & Editorial Typography */}
        <div className="relative flex flex-col justify-between overflow-hidden bg-[#F7F4EC]/75 px-5 py-10 transition-colors duration-[800ms] ease-out sm:px-8 lg:col-span-6 lg:border-r lg:border-[#DFD6C3] lg:px-12 lg:py-16 dark:bg-[#12110F]/92 dark:lg:border-[#2F2B25]">
          {/* Minimalist 3D Layered Torii Gate & Mount Fuji Silhouette Backdrop */}
          <LayeredJapanBackdrop3D
            tiltX={prefersReducedMotion ? 0 : tilt.x}
            tiltY={prefersReducedMotion ? 0 : tilt.y}
            variant="hero"
          />

          {/* Traditional Woodblock Vertical Typography Watermark (日本遺産 · 世界遺産) */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none hidden xl:flex flex-col items-center gap-4 absolute right-6 top-12 bottom-12 justify-between z-10"
          >
            <span className="writing-vertical-rl font-editorial text-lg tracking-[0.42em] text-[#A88B56]/35 dark:text-[#C4A86E]/25">
              日本遺産・世界遺産
            </span>
            <span className="h-12 w-px bg-[#DFD6C3] dark:bg-[#353028]" />
            <span className="font-mono-num text-[10px] tracking-widest text-[#8B7347]/55 dark:text-[#C4A86E]/40">
              XII
            </span>
          </div>

          <div className="relative z-10 max-w-xl xl:pr-12">
            {/* Bilingual Synced 3D Welcome Lockup */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
              <span className="font-editorial text-sm font-semibold tracking-[0.16em] text-[#B8332A] vermilion-glow dark:text-[#F08A7B]">
                {t.welcome3d.headline}
              </span>
              <span aria-hidden="true" className="text-[#A88B56]/70">
                ·
              </span>
              <span className="font-editorial text-sm tracking-[0.18em] text-[#7A6642] dark:text-[#D5BC87]">
                {t.welcome3d.subtitle}
              </span>
            </div>

            {/* Editorial Monograph Kicker */}
            <p className="mt-2 font-mono-num text-[11px] font-medium tracking-[0.2em] text-stone-500 dark:text-stone-400">
              {t.hero.kicker}
            </p>

            {/* Primary Display Headline */}
            <h1
              className="mt-4 font-editorial text-4xl font-semibold leading-[1.08] tracking-tight text-[#1C1B18] dark:text-[#F5F2EB] sm:text-5xl xl:text-[3.55rem]"
              style={{ textWrap: 'balance' }}
            >
              {t.hero.title}
            </h1>

            {/* Kinfolk-style Editorial Deck */}
            <p className="mt-6 text-base leading-[1.72] text-stone-600 dark:text-stone-300">
              {t.hero.subtitle}
            </p>

            {/* Pill Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#collection"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[#B8332A] px-6 text-sm font-medium text-[#F7F4EC] shadow-[0_6px_18px_-6px_rgba(184,51,42,0.55)] transition-all hover:-translate-y-0.5 hover:bg-[#9C2921] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8332A]"
              >
                <span>{t.hero.exploreCta}</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onJumpToMap}
                className="inline-flex h-11 items-center gap-2 rounded-full border border-[#D4C9B3] bg-white px-5 text-sm font-medium text-[#1C1B18] transition-all hover:-translate-y-0.5 hover:border-[#B8332A]/45 hover:bg-[#FCFBF7] dark:border-[#3A342B] dark:bg-[#1C1A17] dark:text-[#F5F2EB] dark:hover:border-[#E06B60]/45 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8332A]"
              >
                <MapIcon className="h-4 w-4 text-[#B8332A] dark:text-[#F08A7B]" aria-hidden="true" />
                <span>{t.hero.mapCta}</span>
              </button>

              <button
                type="button"
                onClick={onOpenEtiquette}
                className="inline-flex h-11 items-center gap-2 rounded-full border border-[#D4C9B3] bg-transparent px-4 text-sm font-medium text-stone-700 transition-colors hover:bg-white hover:text-[#1C1B18] dark:border-[#3A342B] dark:text-stone-300 dark:hover:bg-[#1C1A17] dark:hover:text-white whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8332A]"
              >
                <BookOpen className="h-4 w-4 text-[#8B7347] dark:text-[#C4A86E]" aria-hidden="true" />
                <span>{t.hero.etiquetteCta}</span>
              </button>

              <button
                type="button"
                onClick={onOpenAiGuide}
                className="inline-flex h-11 items-center gap-2 rounded-full border border-[#D4C9B3] bg-transparent px-4 text-sm font-medium text-stone-700 transition-colors hover:bg-white hover:text-[#1C1B18] dark:border-[#3A342B] dark:text-stone-300 dark:hover:bg-[#1C1A17] dark:hover:text-white whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8332A]"
              >
                <Sparkles className="h-4 w-4 text-[#B8332A] dark:text-[#F08A7B]" aria-hidden="true" />
                <span>{t.hero.guideCta}</span>
              </button>
            </div>
          </div>

          {/* Quiet Editorial Archival Footer Strip inside Left Split */}
          <div className="relative z-10 mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#DFD6C3] pt-5 text-xs text-stone-600 dark:border-[#2F2B25] dark:text-stone-400">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span>{t.hero.ribbonSites}</span>
              <span aria-hidden="true">·</span>
              <span>{t.hero.ribbonFree}</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onReplayWelcome3d}
                className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#D4C9B3] bg-[#FCFBF7]/90 px-3 text-[11px] font-medium text-[#1C1B18] transition-colors hover:border-[#B8332A]/45 hover:bg-white dark:border-[#3A342B] dark:bg-[#1E1C19] dark:text-[#F5F2EB] dark:hover:border-[#E06B60]/45 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8332A]"
              >
                <RotateCcw className="h-3 w-3 text-[#8B7347] dark:text-[#C4A86E]" aria-hidden="true" />
                <span>{t.hero.replayWelcome3d}</span>
              </button>

              <button
                type="button"
                onClick={onOpenPassport}
                className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#B8332A]/35 bg-[#B8332A]/8 px-3 font-mono-num text-[11px] font-semibold text-[#B8332A] transition-colors hover:bg-[#B8332A]/15 dark:border-[#E06B60]/35 dark:bg-[#B8332A]/20 dark:text-[#F08A7B] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8332A]"
              >
                <Stamp className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.drawer.trip.visitedCount(visitedCount, allSites.length)}</span>
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT SPLIT: Full-Bleed Featured Sanctuary Crossfade Card Stack with 3D Tilt & Golden Hour Indicator */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative flex min-h-[460px] flex-col justify-between overflow-hidden bg-[#EAE3D5] p-5 transition-colors duration-[800ms] ease-out sm:p-8 lg:col-span-6 lg:min-h-[620px] lg:p-10 dark:bg-[#12110F]"
        >
          {/* Ambient Blurred Background Wash synced to Active Plate */}
          <AnimatePresence mode="wait">
            {activeSite.imageUrl && !failedImageIds[activeSite.id] && (
              <motion.img
                key={`bg-${activeSite.id}`}
                src={activeSite.imageUrl}
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                onError={() => markImageFailed(activeSite.id)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.22 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7 }}
                className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover blur-2xl"
              />
            )}
          </AnimatePresence>

          {/* Top Bar: Featured Sanctuary Label + Live Golden Hour in Japan Indicator */}
          <div className="relative z-20 flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono-num text-[11px] font-medium tracking-[0.18em] text-[#1C1B18]/80 dark:text-[#F5F2EB]/85">
              {t.hero.featuredSanctuary} · {String(activeIndex + 1).padStart(2, '0')}/
              {String(featuredSites.length).padStart(2, '0')}
            </span>

            {/* Golden Hour in Japan Live Indicator */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#DFD6C3]/80 bg-[#F7F4EC]/90 px-3.5 py-1.5 text-[11px] text-[#1C1B18] shadow-xs backdrop-blur-md dark:border-[#3A342B] dark:bg-[#161513]/90 dark:text-[#F5F2EB]">
              <SunMedium
                className={`h-3.5 w-3.5 shrink-0 ${
                  goldenHour.isGoldenNow
                    ? 'text-[#B8332A] dark:text-[#F08A7B]'
                    : 'text-[#A88B56] dark:text-[#C4A86E]'
                }`}
                aria-hidden="true"
              />
              <span className="font-medium">{t.hero.goldenHourLabel}</span>
              <span aria-hidden="true" className="opacity-40">
                ·
              </span>
              <span className="font-mono-num text-[#7A6642] dark:text-[#D5BC87]">
                {goldenHour.jstTime} {t.hero.jstClockLabel}
              </span>
              <span className="hidden sm:inline text-stone-500 dark:text-stone-400">
                ({language === 'ja' ? goldenHour.phaseJa : goldenHour.phaseEn})
              </span>
            </div>
          </div>

          {/* Center: Layered 3D Archival Card Stack with Smooth Mouse/Gyroscope Perspective */}
          <div className="relative z-10 my-6 flex flex-1 items-center justify-center perspective-1200">
            <div
              className="relative w-full max-w-[560px] aspect-[4/3] preserve-3d transition-transform duration-300 ease-out"
              style={{
                transform: prefersReducedMotion
                  ? undefined
                  : `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              }}
            >
              {/* Back-most Stacked Folio Plate */}
              {thirdSite?.imageUrl && !failedImageIds[thirdSite.id] && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl border border-[#DFD6C3]/80 bg-[#F7F4EC] opacity-55 shadow-md transition-transform duration-300 ease-out dark:border-[#3A342B] dark:bg-[#1E1C19]"
                  style={{
                    transform: prefersReducedMotion
                      ? 'translate3d(16px, 14px, 0) rotate(2.4deg)'
                      : `translate3d(${16 + tilt.x * 0.25}px, ${14 + tilt.y * 0.25}px, -36px) rotate(2.4deg)`,
                  }}
                >
                  <img
                    src={thirdSite.imageUrl}
                    alt=""
                    referrerPolicy="no-referrer"
                    onError={() => markImageFailed(thirdSite.id)}
                    className="h-full w-full object-cover opacity-70"
                  />
                </div>
              )}

              {/* Middle Stacked Folio Plate */}
              {nextSite?.imageUrl && !failedImageIds[nextSite.id] && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl border border-[#DFD6C3]/90 bg-[#F7F4EC] opacity-80 shadow-lg transition-transform duration-300 ease-out dark:border-[#3A342B] dark:bg-[#1E1C19]"
                  style={{
                    transform: prefersReducedMotion
                      ? 'translate3d(8px, 7px, 0) rotate(1.15deg)'
                      : `translate3d(${8 + tilt.x * 0.5}px, ${7 + tilt.y * 0.5}px, -16px) rotate(1.15deg)`,
                  }}
                >
                  <img
                    src={nextSite.imageUrl}
                    alt=""
                    referrerPolicy="no-referrer"
                    onError={() => markImageFailed(nextSite.id)}
                    className="h-full w-full object-cover opacity-85"
                  />
                </div>
              )}

              {/* Active Front Featured Sanctuary Card */}
              <div
                className="relative h-full w-full overflow-hidden rounded-2xl border border-[#F7F4EC]/70 bg-[#1C1B18] shadow-[0_28px_60px_-20px_rgba(28,27,24,0.5)] transition-transform duration-300 ease-out dark:border-[#4A4235]"
                style={{
                  transform: prefersReducedMotion
                    ? undefined
                    : `translate3d(${tilt.x * 0.55}px, ${tilt.y * 0.55}px, 22px)`,
                }}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSite.id}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.985 }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    className="relative h-full w-full"
                  >
                    {activeSite.imageUrl && !failedImageIds[activeSite.id] ? (
                      <img
                        src={activeSite.imageUrl}
                        alt={activeTitle}
                        referrerPolicy="no-referrer"
                        onError={() => markImageFailed(activeSite.id)}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <ArchivalPlate
                        variant={activeSite.plateVariant ?? 'nara'}
                        accessionNo={activeSite.accessionNo}
                        caption={activeTitle}
                      />
                    )}
                    {/* Archival Inner Hairline Frame */}
                    <div className="pointer-events-none absolute inset-3 rounded-xl border border-[#F7F4EC]/40" />
                    {/* Measured Contrast Scrim */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12110F]/88 via-[#12110F]/25 to-black/20" />

                    {/* Top-Left Plate Accession Stamp */}
                    <div className="absolute left-6 top-6 flex items-center gap-2">
                      <span className="rounded-full border border-[#F7F4EC]/35 bg-[#12110F]/60 px-3 py-1 font-mono-num text-[10px] font-medium tracking-widest text-[#F7F4EC] backdrop-blur-sm">
                        {t.card.plateBadge(activeSite.accessionNo, activeSite.inscribedYear)}
                      </span>
                    </div>

                    {/* Bottom Sanctuary Caption & Actions */}
                    <div className="absolute inset-x-6 bottom-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                      <div className="min-w-0">
                        <p className="font-mono-num text-[11px] text-[#E6D5B3]">
                          {activePrefecture} · {t.regions[activeSite.region]}
                        </p>
                        <h2 className="mt-1 font-editorial text-2xl font-semibold leading-tight text-[#F7F4EC] sm:text-3xl">
                          {activeTitle}
                        </h2>
                        <p className="mt-0.5 text-xs text-[#F7F4EC]/75 truncate">
                          {activeSubtitle}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <SpeakButton
                          text={activeSite.name_jp}
                          speechKey={`hero-${activeSite.id}`}
                          compact
                        />
                        <button
                          type="button"
                          onClick={() => onOpenMonograph(activeSite)}
                          className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#F7F4EC] px-4 text-xs font-semibold text-[#1C1B18] transition-colors hover:bg-white whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7F4EC]"
                        >
                          <span>{t.hero.openMonograph}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Bottom Stack Switcher Controls */}
          <div className="relative z-20 flex items-center justify-between gap-4">
            <div className="flex items-center gap-1.5" role="tablist" aria-label={t.hero.featuredSanctuary}>
              {featuredSites.map((site, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <button
                    key={site.id}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    aria-label={language === 'ja' ? site.name_jp : site.name_en}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      isCurrent
                        ? 'w-7 bg-[#B8332A]'
                        : 'w-2 bg-[#1C1B18]/25 hover:bg-[#1C1B18]/45 dark:bg-[#F7F4EC]/30 dark:hover:bg-[#F7F4EC]/55'
                    }`}
                  />
                );
              })}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev - 1 + featuredSites.length) % featuredSites.length)
                }
                aria-label="Previous sanctuary"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DFD6C3] bg-[#F7F4EC]/90 text-[#1C1B18] transition-colors hover:bg-white dark:border-[#3A342B] dark:bg-[#161513]/90 dark:text-[#F5F2EB] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev + 1) % featuredSites.length)}
                aria-label="Next sanctuary"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DFD6C3] bg-[#F7F4EC]/90 text-[#1C1B18] transition-colors hover:bg-white dark:border-[#3A342B] dark:bg-[#161513]/90 dark:text-[#F5F2EB] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
