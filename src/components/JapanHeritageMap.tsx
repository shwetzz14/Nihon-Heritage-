import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  Bookmark,
  Check,
  CheckCircle2,
  MapPin,
  TrainFront,
} from 'lucide-react';
import type { HeritageSite, RegionId } from '../types/heritage';
import { useLanguage } from '../i18n/LanguageContext';
import { SiteMediaFrame } from './ArchivalPlate';
import { SpeakButton } from './SpeakButton';

interface JapanHeritageMapProps {
  allSites: HeritageSite[];
  filteredSites: HeritageSite[];
  tripIds: string[];
  visitedIds: string[];
  onViewDetails: (site: HeritageSite) => void;
  onToggleTrip: (siteId: string) => void;
}

const REGION_HIGHLIGHT_ZONES: Record<
  Exclude<RegionId, 'all'>,
  { cx: number; cy: number; rx: number; ry: number }
> = {
  hokkaido: { cx: 552, cy: 112, rx: 68, ry: 56 },
  kanto: { cx: 472, cy: 350, rx: 46, ry: 38 },
  chubu: { cx: 406, cy: 360, rx: 52, ry: 44 },
  kansai: { cx: 334, cy: 416, rx: 48, ry: 48 },
  chugoku: { cx: 238, cy: 404, rx: 48, ry: 30 },
  kyushu: { cx: 164, cy: 495, rx: 42, ry: 66 },
};

const SHINKANSEN_HUBS = [
  { id: 'tokyo', x: 476, y: 368, en: 'Tokyo', ja: '東京' },
  { id: 'kanazawa', x: 384, y: 336, en: 'Kanazawa', ja: '金沢' },
  { id: 'kyoto', x: 344, y: 400, en: 'Kyoto', ja: '京都' },
  { id: 'hiroshima', x: 236, y: 406, en: 'Hiroshima', ja: '広島' },
  { id: 'hakata', x: 162, y: 442, en: 'Hakata', ja: '博多' },
  { id: 'kagoshima', x: 162, y: 520, en: 'Kagoshima', ja: '鹿児島' },
];

export function JapanHeritageMap({
  allSites,
  filteredSites,
  tripIds,
  visitedIds,
  onViewDetails,
  onToggleTrip,
}: JapanHeritageMapProps) {
  const { language, t, formatFee } = useLanguage();
  const [activeSiteId, setActiveSiteId] = useState<string>(
    filteredSites[0]?.id ?? allSites[0]?.id ?? ''
  );

  useEffect(() => {
    if (
      filteredSites.length > 0 &&
      !filteredSites.some((s) => s.id === activeSiteId)
    ) {
      setActiveSiteId(filteredSites[0].id);
    }
  }, [filteredSites, activeSiteId]);

  const filteredIds = new Set(filteredSites.map((s) => s.id));
  const activeSite =
    allSites.find((s) => s.id === activeSiteId) ?? filteredSites[0] ?? allSites[0];

  const isInTrip = activeSite ? tripIds.includes(activeSite.id) : false;
  const activeRegion = activeSite?.region ?? 'kansai';
  const regionZone = REGION_HIGHLIGHT_ZONES[activeRegion];
  const isOkinawaSelected = activeSite?.id === 'ryukyu-gusuku';

  return (
    <section
      aria-label={t.mapView.heading}
      className="mt-8 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12"
    >
      {/* Left: Archival Stylized Woodblock SVG Map of Japan with Shinkansen Lines */}
      <div className="relative flex flex-col overflow-hidden rounded-2xl border border-[#DFD6C3] bg-[#F2ECE0] p-4 sm:p-6 dark:border-[#322D26] dark:bg-[#191714] lg:col-span-7">
        {/* Map Header & Legend */}
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#DFD6C3]/85 pb-3.5 dark:border-[#2E2A24]">
          <div>
            <h2 className="font-editorial text-2xl font-semibold text-[#1C1B18] dark:text-[#F5F2EB]">
              {t.mapView.heading}
            </h2>
            <p className="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
              {t.mapView.subtitle}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3.5 text-[11px] text-stone-600 dark:text-stone-400">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#B8332A]" aria-hidden="true" />
              <span>{t.mapView.allPinsLegend}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                className="inline-block h-0.5 w-4 border-t-2 border-dashed border-[#34547A] dark:border-[#7EA6D6]"
                aria-hidden="true"
              />
              <span>{t.mapView.shinkansenLegend}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                className="h-2.5 w-2.5 rounded-full border-2 border-[#14532D] bg-[#B8332A] dark:border-[#6EE7B7]"
                aria-hidden="true"
              />
              <span>{t.mapView.visitedLegend}</span>
            </span>
          </div>
        </div>

        {/* Highlighted Region Status Strip */}
        {activeSite && (
          <div className="mt-3 flex items-center justify-between gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 font-mono-num text-[11px] text-[#7A6642] dark:text-[#C4A86E]">
              <span>{t.mapView.activeRegionLabel}:</span>
              <strong className="font-semibold text-[#B8332A] dark:text-[#F08A7B]">
                {t.regions[activeRegion]}
              </strong>
            </span>
            <span className="inline-flex items-center gap-1 font-mono-num text-[11px] text-stone-500 dark:text-stone-400">
              <TrainFront className="h-3.5 w-3.5 text-[#34547A] dark:text-[#7EA6D6]" aria-hidden="true" />
              <span>
                {language === 'ja' ? activeSite.nearest_station_jp : activeSite.nearest_station_en}
              </span>
            </span>
          </div>
        )}

        {/* SVG Archipelago Canvas */}
        <div className="relative mt-2 flex flex-1 items-center justify-center">
          <svg
            viewBox="0 0 680 610"
            className="h-auto w-full max-w-[650px] select-none"
            role="img"
            aria-label={t.mapView.heading}
          >
            <defs>
              <filter id="vermilion-glow" x="-60%" y="-60%" width="220%" height="220%">
                <feGaussianBlur stdDeviation="4.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <radialGradient id="region-aura" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#B8332A" stopOpacity="0.22" />
                <stop offset="70%" stopColor="#B8332A" stopOpacity="0.06" />
                <stop offset="100%" stopColor="#B8332A" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Archival Graticule Hairlines & Subtle Woodblock Sea Waves */}
            <g stroke="#A88B56" strokeOpacity="0.16" strokeWidth="0.8" strokeDasharray="3 5">
              {[120, 240, 360, 480].map((y) => (
                <line key={`h-${y}`} x1="20" y1={y} x2="660" y2={y} />
              ))}
              {[140, 280, 420, 560].map((x) => (
                <line key={`v-${x}`} x1={x} y1="20" x2={x} y2="590" />
              ))}
            </g>

            {/* Subtle Ukiyo-e Sea Wave Accents */}
            <g
              fill="none"
              stroke="#A88B56"
              strokeOpacity="0.22"
              strokeWidth="0.9"
              aria-hidden="true"
            >
              <path d="M56 268 Q72 258 88 268 T120 268 T152 268" />
              <path d="M526 392 Q542 382 558 392 T590 392 T622 392" />
              <path d="M294 532 Q310 522 326 532 T358 532" />
            </g>

            {/* Minimal Archival Compass Rose */}
            <g transform="translate(76, 84)" stroke="#A88B56" strokeOpacity="0.58" fill="none">
              <circle cx="0" cy="0" r="21" strokeWidth="0.9" />
              <path
                d="M0 -27 L4 -4 L27 0 L4 4 L0 27 L-4 4 L-27 0 L-4 -4 Z"
                strokeWidth="0.8"
                fill="#A88B56"
                fillOpacity="0.14"
              />
              <text
                x="0"
                y="-31"
                textAnchor="middle"
                fontSize="9"
                fill="#8B7347"
                stroke="none"
                fontFamily="monospace"
              >
                N
              </text>
            </g>

            {/* HOKKAIDO */}
            <path
              d="M500 54 L536 42 L572 68 L614 82 L624 106 L596 126 L584 152 L554 160 L534 184 L506 186 L486 164 L496 138 L478 124 L498 100 Z"
              className={`transition-colors duration-300 ${
                activeRegion === 'hokkaido'
                  ? 'fill-[#DFCCB0] stroke-[#B8332A] dark:fill-[#382722] dark:stroke-[#E06B60]'
                  : 'fill-[#E6DEC9] stroke-[#B7A787] dark:fill-[#27241F] dark:stroke-[#544A3B]'
              }`}
              strokeWidth={activeRegion === 'hokkaido' ? '1.8' : '1.3'}
              strokeLinejoin="round"
            />
            <text
              x="546"
              y="124"
              textAnchor="middle"
              className="fill-stone-500 dark:fill-stone-400"
              fontSize="10"
              letterSpacing="1.5"
            >
              {language === 'ja' ? '北海道' : 'HOKKAIDO'}
            </text>

            {/* HONSHU */}
            <path
              d="M494 202 L514 208 L522 246 L516 290 L504 334 L508 368 L484 388 L466 376 L450 388 L420 398 L398 408 L374 424 L362 464 L334 468 L322 440 L306 424 L274 416 L236 418 L194 426 L186 408 L216 382 L262 368 L308 364 L344 342 L366 310 L396 314 L424 282 L456 248 L474 214 Z"
              className={`transition-colors duration-300 ${
                ['kanto', 'chubu', 'kansai', 'chugoku'].includes(activeRegion)
                  ? 'fill-[#E2D6BE] stroke-[#A88B56] dark:fill-[#2D2722] dark:stroke-[#8E7652]'
                  : 'fill-[#E6DEC9] stroke-[#B7A787] dark:fill-[#27241F] dark:stroke-[#544A3B]'
              }`}
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <text
              x="442"
              y="286"
              textAnchor="middle"
              className="fill-stone-500 dark:fill-stone-400"
              fontSize="10"
              letterSpacing="1.8"
            >
              {language === 'ja' ? '本州' : 'HONSHU'}
            </text>

            {/* SHIKOKU */}
            <path
              d="M236 436 L278 428 L302 444 L294 472 L268 468 L244 484 L224 466 Z"
              className="fill-[#E6DEC9] stroke-[#B7A787] dark:fill-[#27241F] dark:stroke-[#544A3B]"
              strokeWidth="1.3"
              strokeLinejoin="round"
            />
            <text
              x="264"
              y="458"
              textAnchor="middle"
              className="fill-stone-500 dark:fill-stone-400"
              fontSize="9"
              letterSpacing="1.2"
            >
              {language === 'ja' ? '四国' : 'SHIKOKU'}
            </text>

            {/* KYUSHU */}
            <path
              d="M158 430 L186 432 L200 456 L194 494 L172 528 L152 520 L146 496 L128 478 L138 446 Z"
              className={`transition-colors duration-300 ${
                activeRegion === 'kyushu' && !isOkinawaSelected
                  ? 'fill-[#DFCCB0] stroke-[#B8332A] dark:fill-[#382722] dark:stroke-[#E06B60]'
                  : 'fill-[#E6DEC9] stroke-[#B7A787] dark:fill-[#27241F] dark:stroke-[#544A3B]'
              }`}
              strokeWidth={activeRegion === 'kyushu' && !isOkinawaSelected ? '1.8' : '1.3'}
              strokeLinejoin="round"
            />
            <text
              x="166"
              y="482"
              textAnchor="middle"
              className="fill-stone-500 dark:fill-stone-400"
              fontSize="9"
              letterSpacing="1.2"
            >
              {language === 'ja' ? '九州' : 'KYUSHU'}
            </text>

            {/* YAKUSHIMA ISLAND */}
            <circle
              cx="158"
              cy="548"
              r="7.5"
              className={`transition-colors duration-300 ${
                activeSite?.id === 'yakushima'
                  ? 'fill-[#DFCCB0] stroke-[#B8332A] dark:fill-[#382722] dark:stroke-[#E06B60]'
                  : 'fill-[#E6DEC9] stroke-[#B7A787] dark:fill-[#27241F] dark:stroke-[#544A3B]'
              }`}
              strokeWidth="1.3"
            />

            {/* Highlighted Regional Glow Overlay (for Kanto / Chubu / Kansai / Chugoku / Hokkaido / Kyushu) */}
            {!isOkinawaSelected && regionZone && (
              <ellipse
                cx={regionZone.cx}
                cy={regionZone.cy}
                rx={regionZone.rx}
                ry={regionZone.ry}
                fill="url(#region-aura)"
                className="pointer-events-none transition-all duration-300"
              />
            )}

            {/* SHINKANSEN BULLET TRAIN CORRIDORS */}
            <g aria-label="Shinkansen corridors" className="pointer-events-none">
              {/* Hokkaido & Tohoku Shinkansen: Shin-Hakodate -> Aomori -> Sendai -> Tokyo */}
              <path
                d="M506 168 L496 208 L504 268 L492 318 L476 368"
                fill="none"
                className="stroke-[#34547A] dark:stroke-[#7EA6D6]"
                strokeOpacity="0.65"
                strokeWidth="1.75"
                strokeDasharray="5 3"
                strokeLinecap="round"
              />
              {/* Hokuriku Shinkansen: Tokyo -> Nagano -> Kanazawa */}
              <path
                d="M476 368 Q430 342 384 336"
                fill="none"
                className="stroke-[#34547A] dark:stroke-[#7EA6D6]"
                strokeOpacity="0.58"
                strokeWidth="1.5"
                strokeDasharray="4 3"
                strokeLinecap="round"
              />
              {/* Tokaido & Sanyo Shinkansen: Tokyo -> Shizuoka -> Nagoya -> Kyoto -> Himeji -> Hiroshima -> Hakata */}
              <path
                d="M476 368 Q434 388 386 392 Q358 394 344 400 L306 406 L236 406 L162 442"
                fill="none"
                className="stroke-[#34547A] dark:stroke-[#7EA6D6]"
                strokeOpacity="0.78"
                strokeWidth="2.1"
                strokeDasharray="6 3"
                strokeLinecap="round"
              />
              {/* Kyushu Shinkansen: Hakata -> Kumamoto -> Kagoshima-Chuo */}
              <path
                d="M162 442 Q168 480 162 520"
                fill="none"
                className="stroke-[#34547A] dark:stroke-[#7EA6D6]"
                strokeOpacity="0.65"
                strokeWidth="1.75"
                strokeDasharray="5 3"
                strokeLinecap="round"
              />

              {/* Subtle Shinkansen Hub Dots */}
              {SHINKANSEN_HUBS.map((hub) => (
                <g key={hub.id} transform={`translate(${hub.x}, ${hub.y})`}>
                  <circle
                    r="2.6"
                    className="fill-[#F7F4EC] stroke-[#34547A] dark:fill-[#191714] dark:stroke-[#7EA6D6]"
                    strokeWidth="1.3"
                  />
                </g>
              ))}
            </g>

            {/* OKINAWA / RYUKYU ARCHIVAL INSET BOX */}
            <g>
              <rect
                x="472"
                y="494"
                width="174"
                height="96"
                rx="10"
                className={`transition-colors duration-300 ${
                  isOkinawaSelected
                    ? 'fill-[#FBF4F0] stroke-[#B8332A] dark:fill-[#261A18] dark:stroke-[#E06B60]'
                    : 'fill-[#F7F4EC]/92 stroke-[#C6B694] dark:fill-[#141311]/92 dark:stroke-[#4A4235]'
                }`}
                strokeWidth={isOkinawaSelected ? '1.6' : '1.1'}
                strokeDasharray="4 3"
              />
              <text
                x="484"
                y="512"
                className="fill-[#8B7347] dark:fill-[#C4A86E]"
                fontSize="9"
                letterSpacing="0.8"
              >
                {t.mapView.okinawaInset}
              </text>
              <path
                d="M578 524 L584 532 L564 554 L548 566 L538 562 L546 546 L562 532 Z"
                className={`transition-colors duration-300 ${
                  isOkinawaSelected
                    ? 'fill-[#DFCCB0] stroke-[#B8332A] dark:fill-[#382722] dark:stroke-[#E06B60]'
                    : 'fill-[#E6DEC9] stroke-[#B7A787] dark:fill-[#27241F] dark:stroke-[#544A3B]'
                }`}
                strokeWidth="1.2"
              />
              <circle
                cx="516"
                cy="568"
                r="3"
                className="fill-[#E6DEC9] stroke-[#B7A787] dark:fill-[#27241F] dark:stroke-[#544A3B]"
                strokeWidth="1"
              />
              <circle
                cx="496"
                cy="574"
                r="3.5"
                className="fill-[#E6DEC9] stroke-[#B7A787] dark:fill-[#27241F] dark:stroke-[#544A3B]"
                strokeWidth="1"
              />
            </g>

            {/* 12 PULSING TORII-RED UNESCO HERITAGE PINS */}
            {allSites.map((site) => {
              const isMatched = filteredIds.has(site.id);
              const isSelected = activeSite?.id === site.id;
              const isVisited = visitedIds.includes(site.id);
              const roman = site.accessionNo.replace('PL. ', '');
              const label = language === 'ja' ? site.name_jp : site.name_en;

              return (
                <g
                  key={site.id}
                  transform={`translate(${site.mapX}, ${site.mapY})`}
                  onMouseEnter={() => setActiveSiteId(site.id)}
                  onClick={() => setActiveSiteId(site.id)}
                  role="button"
                  tabIndex={0}
                  aria-label={`${site.accessionNo}: ${label}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveSiteId(site.id);
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                  opacity={isMatched ? 1 : 0.25}
                >
                  {/* Pulsing Torii-Red Signal Ring */}
                  {isMatched && (
                    <circle
                      r={isSelected ? 11 : 8}
                      fill="none"
                      stroke="#B8332A"
                      strokeWidth={isSelected ? 2 : 1.3}
                      className="animate-torii-pulse"
                    />
                  )}

                  {/* Glowing Vermilion Halo for Active Pin */}
                  {isSelected && (
                    <circle
                      r="16"
                      fill="#B8332A"
                      fillOpacity="0.22"
                      filter="url(#vermilion-glow)"
                    />
                  )}

                  {/* Outer Visited Ring or Clean Washi Border */}
                  <circle
                    r={isSelected ? 10 : 7.2}
                    fill="#B8332A"
                    stroke={isVisited ? '#14532D' : '#F7F4EC'}
                    strokeWidth={isSelected ? 2.4 : 1.8}
                    className="transition-all duration-150"
                  />

                  {/* Roman Numeral Plate Index inside selected pin */}
                  {isSelected && (
                    <text
                      y="3.2"
                      textAnchor="middle"
                      fontSize="7.5"
                      fontWeight="700"
                      fill="#F7F4EC"
                      fontFamily="monospace"
                    >
                      {roman}
                    </text>
                  )}

                  {/* Subtle Floating Label on Active Pin */}
                  {isSelected && (
                    <g transform="translate(0, -19)">
                      <rect
                        x="-82"
                        y="-16"
                        width="164"
                        height="21"
                        rx="10"
                        className="fill-[#1C1B18] dark:fill-[#F5F2EB]"
                      />
                      <text
                        x="0"
                        y="-2.5"
                        textAnchor="middle"
                        fontSize="9.5"
                        fontWeight="600"
                        className="fill-[#F7F4EC] dark:fill-[#1C1B18]"
                      >
                        {label.length > 21 ? `${label.slice(0, 20)}…` : label}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Right: Luxury Preview Card with Open Monograph & Add to Trip */}
      <div className="flex flex-col gap-4 lg:col-span-5">
        {activeSite ? (
          <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#DFD6C3] bg-[#FCFBF7] shadow-xs dark:border-[#322D26] dark:bg-[#191715]">
            <SiteMediaFrame site={activeSite} aspectClass="aspect-[16/10]" />

            <div className="flex flex-1 flex-col p-5">
              {/* Region + JR Pass Status */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-mono-num font-medium text-[#7A6642] dark:text-[#C4A86E]">
                  {activeSite.accessionNo} · {t.regions[activeSite.region]}
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                    activeSite.jrPassCovered
                      ? 'bg-[#14532D]/10 text-[#14532D] dark:bg-[#14532D]/30 dark:text-[#6EE7B7]'
                      : 'bg-amber-900/10 text-amber-900 dark:bg-amber-500/15 dark:text-amber-200'
                  }`}
                >
                  {activeSite.jrPassCovered ? (
                    <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                  ) : (
                    <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                  )}
                  <span>
                    {activeSite.jrPassCovered ? t.modal.jrPassValid : t.modal.jrPassExtra}
                  </span>
                </span>
              </div>

              {/* Bilingual Site Title + Native Pronunciation */}
              <div className="mt-3 flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="font-editorial text-2xl font-semibold leading-snug text-[#1C1B18] dark:text-[#F5F2EB]">
                    {language === 'ja' ? activeSite.name_jp : activeSite.name_en}
                  </h3>
                  <p className="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                    {language === 'ja' ? activeSite.name_en : activeSite.name_jp}
                  </p>
                </div>
                <SpeakButton text={activeSite.name_jp} speechKey={`map-${activeSite.id}`} compact />
              </div>

              <p className="mt-3 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                {language === 'ja' ? activeSite.summary_jp : activeSite.summary_en}
              </p>

              {/* Entry Fee & Station Info */}
              <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-[#EAE2D3] pt-3.5 text-xs dark:border-[#2E2A24]">
                <div>
                  <dt className="text-stone-500 dark:text-stone-400">{t.modal.entryFee}</dt>
                  <dd className="mt-0.5 font-mono-num font-semibold text-[#1C1B18] dark:text-[#F5F2EB]">
                    {formatFee(activeSite.entryFeeJpy, { showFreeLabel: true })}
                  </dd>
                </div>
                <div>
                  <dt className="text-stone-500 dark:text-stone-400">{t.modal.nearestStation}</dt>
                  <dd className="mt-0.5 font-medium text-[#1C1B18] dark:text-[#F5F2EB] truncate">
                    {language === 'ja' ? activeSite.nearest_station_jp : activeSite.nearest_station_en}
                  </dd>
                </div>
              </dl>

              {/* Open Monograph & Add to Trip Buttons */}
              <div className="mt-5 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onViewDetails(activeSite)}
                  className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full bg-[#1C1B18] px-4 text-xs font-medium text-[#F7F4EC] transition-colors hover:bg-[#312F2B] dark:bg-[#F5F2EB] dark:text-[#1C1B18] dark:hover:bg-white whitespace-nowrap cursor-pointer"
                >
                  <span>{t.mapView.openMonograph}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onToggleTrip(activeSite.id)}
                  aria-pressed={isInTrip}
                  className={`inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full border px-4 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    isInTrip
                      ? 'border-[#B8332A] bg-[#B8332A] text-white hover:bg-[#9C2921]'
                      : 'border-[#D4C9B3] bg-[#F7F4EC] text-[#1C1B18] hover:border-[#B8332A]/50 dark:border-[#3A342B] dark:bg-stone-900 dark:text-[#F5F2EB]'
                  }`}
                >
                  {isInTrip ? (
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{isInTrip ? t.card.inTrip : t.card.addToTrip}</span>
                </button>
              </div>
            </div>
          </article>
        ) : (
          <div className="flex flex-1 items-center justify-center rounded-2xl border border-dashed border-[#DFD6C3] p-8 text-center text-sm text-stone-500">
            {t.mapView.selectPrompt}
          </div>
        )}

        {/* Quick Site Index Selector for Touch / Keyboard Navigation */}
        <div className="rounded-2xl border border-[#DFD6C3] bg-[#FCFBF7] p-3.5 dark:border-[#322D26] dark:bg-[#191715]">
          <div className="flex flex-wrap gap-1.5">
            {filteredSites.map((site) => {
              const selected = activeSite?.id === site.id;
              return (
                <button
                  key={site.id}
                  type="button"
                  onClick={() => setActiveSiteId(site.id)}
                  className={`inline-flex h-8 items-center gap-1 rounded-full px-3 text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    selected
                      ? 'bg-[#B8332A] text-white'
                      : 'border border-[#EAE2D3] bg-[#F7F4EC] text-stone-700 hover:border-[#B8332A]/45 dark:border-[#322D26] dark:bg-[#141311] dark:text-stone-300'
                  }`}
                >
                  <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>{language === 'ja' ? site.goshuinKanji : site.accessionNo}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
