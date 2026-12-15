import { useEffect, useState } from 'react';
import {
  BedDouble,
  Compass,
  ExternalLink,
  Plane,
  Ticket,
  TrainFront,
} from 'lucide-react';
import type { HeritageSite } from '../types/heritage';
import { useLanguage } from '../i18n/LanguageContext';
import { getSiteBookingLinks } from '../utils/bookingLinks';

interface BookAndPlanCardProps {
  /** Single heritage site (used inside SiteDetailModal) */
  site?: HeritageSite;
  /** Multiple saved sites (used inside TripGuideDrawer) */
  sites?: HeritageSite[];
  compact?: boolean;
}

export function BookAndPlanCard({ site, sites, compact = false }: BookAndPlanCardProps) {
  const { language, t } = useLanguage();
  const availableSites = site ? [site] : sites ?? [];
  const [selectedId, setSelectedId] = useState<string>(availableSites[0]?.id ?? '');

  useEffect(() => {
    if (site) {
      setSelectedId(site.id);
    } else if (sites && sites.length > 0 && !sites.some((s) => s.id === selectedId)) {
      setSelectedId(sites[0].id);
    }
  }, [site, sites, selectedId]);

  const activeSite = availableSites.find((s) => s.id === selectedId) ?? availableSites[0];
  if (!activeSite) return null;

  const links = getSiteBookingLinks(activeSite);
  const displayName = language === 'ja' ? activeSite.name_jp : activeSite.name_en;
  const displayPrefecture = language === 'ja' ? activeSite.prefecture_jp : activeSite.prefecture_en;

  const passLinkClass =
    'group inline-flex h-9 items-center justify-between gap-2 rounded-full border border-[#DFD6C3] bg-[#F7F4EC] px-3.5 text-xs font-medium text-[#1C1B18] transition-all duration-150 hover:border-[#B8332A]/60 hover:bg-white hover:text-[#B8332A] dark:border-[#3A342B] dark:bg-[#141311] dark:text-[#F5F2EB] dark:hover:border-[#E06B60]/60 dark:hover:bg-[#1F1C19] dark:hover:text-[#F08A7B] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8332A]';

  const passCardClass =
    'relative overflow-hidden rounded-xl border border-[#DFD6C3] bg-[#FCFBF7] dark:border-[#322D26] dark:bg-[#1A1816]';

  return (
    <section aria-label={t.booking.heading} className="space-y-4">
      {/* Section Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Compass className="h-4 w-4 text-[#B8332A] dark:text-[#F08A7B]" aria-hidden="true" />
            <h3 className="font-editorial text-xl font-semibold text-[#1C1B18] dark:text-[#F5F2EB]">
              {t.booking.heading}
            </h3>
          </div>
          <p className="mt-0.5 text-xs leading-relaxed text-stone-500 dark:text-stone-400">
            {t.booking.subtitle}
          </p>
        </div>
      </div>

      {/* Site Selector when used in Trip Drawer with multiple saved sites */}
      {!site && availableSites.length > 1 && (
        <label className="block text-xs">
          <span className="text-[11px] font-medium text-stone-500 dark:text-stone-400">
            {t.booking.forSiteLabel}
          </span>
          <select
            value={activeSite.id}
            onChange={(e) => setSelectedId(e.target.value)}
            className="mt-1 h-10 w-full rounded-xl border border-[#DFD6C3] bg-[#FCFBF7] px-3 text-xs font-medium text-[#1C1B18] focus:border-[#B8332A] focus:outline-none dark:border-[#353028] dark:bg-[#141311] dark:text-[#F5F2EB] cursor-pointer"
          >
            {availableSites.map((item) => (
              <option key={item.id} value={item.id}>
                {language === 'ja'
                  ? `${item.name_jp} (${item.prefecture_jp})`
                  : `${item.name_en} (${item.prefecture_en})`}
              </option>
            ))}
          </select>
        </label>
      )}

      {/* Travel-Pass Style Perforated Booking Cards */}
      <div className={`grid grid-cols-1 gap-3.5 ${compact ? '' : 'sm:grid-cols-2'}`}>
        {/* PASS 01: Official Entry & Attraction Tickets */}
        <div className={passCardClass}>
          <div className="flex items-center justify-between border-b border-dashed border-[#D9CEB8] bg-[#F4EFE3]/75 px-4 py-2.5 dark:border-[#353028] dark:bg-[#201D19]">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#1C1B18] dark:text-[#F5F2EB]">
              <Ticket className="h-3.5 w-3.5 text-[#B8332A] dark:text-[#F08A7B]" aria-hidden="true" />
              <span>{t.booking.bookTickets}</span>
            </div>
            <span className="font-mono-num text-[10px] tracking-widest text-[#8B7347] dark:text-[#C4A86E]">
              PASS · 01
            </span>
          </div>
          <div className="p-3.5 space-y-2.5">
            <p className="text-[11px] text-stone-500 dark:text-stone-400 truncate">
              {displayName}
            </p>
            <div className="grid grid-cols-2 gap-2">
              <a
                href={links.klookTickets}
                target="_blank"
                rel="noopener noreferrer"
                title={t.booking.ticketsTooltip(displayName)}
                className={passLinkClass}
              >
                <span className="truncate">{t.booking.klookTickets}</span>
                <ExternalLink
                  className="h-3 w-3 shrink-0 opacity-65 group-hover:opacity-100"
                  aria-hidden="true"
                />
              </a>
              <a
                href={links.getYourGuide}
                target="_blank"
                rel="noopener noreferrer"
                title={t.booking.ticketsTooltip(displayName)}
                className={passLinkClass}
              >
                <span className="truncate">{t.booking.getYourGuide}</span>
                <ExternalLink
                  className="h-3 w-3 shrink-0 opacity-65 group-hover:opacity-100"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>

        {/* PASS 02: Nearby Hotels & Ryokans */}
        <div className={passCardClass}>
          <div className="flex items-center justify-between border-b border-dashed border-[#D9CEB8] bg-[#F4EFE3]/75 px-4 py-2.5 dark:border-[#353028] dark:bg-[#201D19]">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#1C1B18] dark:text-[#F5F2EB]">
              <BedDouble className="h-3.5 w-3.5 text-[#A88B56] dark:text-[#D5BC87]" aria-hidden="true" />
              <span>{t.booking.findHotels}</span>
            </div>
            <span className="font-mono-num text-[10px] tracking-widest text-[#8B7347] dark:text-[#C4A86E]">
              PASS · 02
            </span>
          </div>
          <div className="p-3.5 space-y-2.5">
            <p className="text-[11px] text-stone-500 dark:text-stone-400 truncate">
              {displayPrefecture} · {displayName}
            </p>
            <div className="grid grid-cols-2 gap-2">
              <a
                href={links.bookingHotels}
                target="_blank"
                rel="noopener noreferrer"
                title={t.booking.hotelsTooltip(displayName)}
                className={passLinkClass}
              >
                <span className="truncate">{t.booking.bookingCom}</span>
                <ExternalLink
                  className="h-3 w-3 shrink-0 opacity-65 group-hover:opacity-100"
                  aria-hidden="true"
                />
              </a>
              <a
                href={links.agodaHotels}
                target="_blank"
                rel="noopener noreferrer"
                title={t.booking.hotelsTooltip(displayName)}
                className={passLinkClass}
              >
                <span className="truncate">{t.booking.agoda}</span>
                <ExternalLink
                  className="h-3 w-3 shrink-0 opacity-65 group-hover:opacity-100"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>

        {/* PASS 03: Shinkansen & JR Pass Booking */}
        <div className={passCardClass}>
          <div className="flex items-center justify-between border-b border-dashed border-[#D9CEB8] bg-[#F4EFE3]/75 px-4 py-2.5 dark:border-[#353028] dark:bg-[#201D19]">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#1C1B18] dark:text-[#F5F2EB]">
              <TrainFront className="h-3.5 w-3.5 text-[#14532D] dark:text-[#6EE7B7]" aria-hidden="true" />
              <span>{t.booking.bookRail}</span>
            </div>
            <span className="font-mono-num text-[10px] tracking-widest text-[#8B7347] dark:text-[#C4A86E]">
              PASS · 03
            </span>
          </div>
          <div className="p-3.5 space-y-2.5">
            <p className="text-[11px] text-stone-500 dark:text-stone-400 truncate">
              {language === 'ja' ? activeSite.nearest_station_jp : activeSite.nearest_station_en}
            </p>
            <div className="grid grid-cols-2 gap-2">
              <a
                href={links.smartEx}
                target="_blank"
                rel="noopener noreferrer"
                title={t.booking.railTooltip}
                className={passLinkClass}
              >
                <span className="truncate">{t.booking.smartEx}</span>
                <ExternalLink
                  className="h-3 w-3 shrink-0 opacity-65 group-hover:opacity-100"
                  aria-hidden="true"
                />
              </a>
              <a
                href={links.klookJrPass}
                target="_blank"
                rel="noopener noreferrer"
                title={t.booking.railTooltip}
                className={passLinkClass}
              >
                <span className="truncate">{t.booking.klookJrPass}</span>
                <ExternalLink
                  className="h-3 w-3 shrink-0 opacity-65 group-hover:opacity-100"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>

        {/* PASS 04: Flights to Nearest Airport */}
        <div className={passCardClass}>
          <div className="flex items-center justify-between border-b border-dashed border-[#D9CEB8] bg-[#F4EFE3]/75 px-4 py-2.5 dark:border-[#353028] dark:bg-[#201D19]">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#1C1B18] dark:text-[#F5F2EB]">
              <Plane className="h-3.5 w-3.5 text-[#34547A] dark:text-[#93C5FD]" aria-hidden="true" />
              <span>{t.booking.checkFlights}</span>
            </div>
            <span className="font-mono-num text-[10px] tracking-widest text-[#8B7347] dark:text-[#C4A86E]">
              PASS · 04
            </span>
          </div>
          <div className="p-3.5 space-y-2.5">
            <p className="text-[11px] text-stone-500 dark:text-stone-400 truncate">
              {displayPrefecture} · Japan
            </p>
            <a
              href={links.googleFlights}
              target="_blank"
              rel="noopener noreferrer"
              title={t.booking.flightsTooltip(displayPrefecture)}
              className={`${passLinkClass} w-full`}
            >
              <span className="truncate">
                {t.booking.googleFlights} · {displayPrefecture}
              </span>
              <ExternalLink
                className="h-3 w-3 shrink-0 opacity-65 group-hover:opacity-100"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
