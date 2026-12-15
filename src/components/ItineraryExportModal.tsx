import { useEffect, useState } from 'react';
import { Check, Copy, Download, ExternalLink, Printer, X } from 'lucide-react';
import type { HeritageSite } from '../types/heritage';
import { useLanguage } from '../i18n/LanguageContext';
import { SpeakButton } from './SpeakButton';

interface ItineraryExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  sites: HeritageSite[];
  travelers: number;
  includeTransitEst: boolean;
  perPersonAdmissionJpy: number;
  transitAndLunchJpy: number;
  grandTotalJpy: number;
}

export function ItineraryExportModal({
  isOpen,
  onClose,
  sites,
  travelers,
  includeTransitEst,
  perPersonAdmissionJpy,
  transitAndLunchJpy,
  grandTotalJpy,
}: ItineraryExportModalProps) {
  const { language, currency, t, formatFee } = useLanguage();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const preparedDate = new Date().toLocaleDateString(language === 'ja' ? 'ja-JP' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  const buildPlainTextSummary = (): string => {
    const header =
      language === 'ja'
        ? `=== 日本遺産アトラス（Nihon Heritage）マイ旅程サマリー ===\n作成日: ${preparedDate} | 人数: ${travelers}名 | 表示通貨: ${currency}\n`
        : `=== Nihon Heritage (日本遺産) — Trip Itinerary Summary ===\nPrepared: ${preparedDate} | Travelers: ${travelers} | Currency: ${currency}\n`;

    const siteLines = sites
      .map((site, idx) => {
        const feeStr = formatFee(site.entryFeeJpy, { showFreeLabel: true });
        const jrStatus = site.jrPassCovered ? t.modal.jrPassValid : t.modal.jrPassExtra;
        const localFare =
          site.localFareExtraJpy > 0
            ? formatFee(site.localFareExtraJpy)
            : t.modal.noExtraLocalFare;
        const station = language === 'ja' ? site.nearest_station_jp : site.nearest_station_en;
        const transfer = language === 'ja' ? site.transit_time_jp : site.transit_time_en;
        const quiet = language === 'ja' ? site.quiet_hours_jp : site.quiet_hours_en;
        const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${site.lat},${site.lng}`;

        return [
          `${idx + 1}. ${site.name_jp} / ${site.name_en}`,
          `   ${t.modal.prefecture}: ${site.prefecture_jp} (${site.prefecture_en})`,
          `   ${t.modal.nearestStation}: ${station}`,
          `   ${t.modal.stationTransfer}: ${transfer}`,
          `   JR Pass: ${jrStatus} (${t.exportModal.localExtraLabel}: ${localFare})`,
          `   ${t.exportModal.quietHoursLabel}: ${quiet}`,
          `   ${t.modal.entryFee}: ${feeStr}`,
          `   ${t.exportModal.mapsLinkLabel}: ${mapsUrl}`,
        ].join('\n');
      })
      .join('\n\n');

    const footer = [
      '--------------------------------------------------',
      `${t.exportModal.admissionSubtotal} (${t.drawer.trip.perPerson}): ${formatFee(perPersonAdmissionJpy)}`,
      ...(includeTransitEst
        ? [`${t.exportModal.transitAllowance}: ${formatFee(transitAndLunchJpy)}`]
        : []),
      `${t.exportModal.totalBudgetLabel} (${t.exportModal.travelersLabel(travelers)}): ${formatFee(grandTotalJpy)}`,
    ].join('\n');

    return `${header}\n${siteLines}\n\n${footer}\n`;
  };

  const handleCopy = async () => {
    const text = buildPlainTextSummary();
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const handleDownloadTxt = () => {
    const text = buildPlainTextSummary();
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `nihon-heritage-itinerary-${language}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-modal-title"
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6"
    >
      <div
        onClick={onClose}
        className="no-print fixed inset-0 bg-stone-950/70 backdrop-blur-xs"
        aria-hidden="true"
      />

      <div
        id="printable-itinerary"
        className="relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white text-stone-900 shadow-2xl dark:border-stone-800 dark:bg-[#161514] dark:text-stone-100"
      >
        {/* Top Action Bar (hidden when printing) */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 bg-[#F4F0E8] px-6 py-4 dark:border-stone-800 dark:bg-[#1C1A18]">
          <div>
            <h2
              id="export-modal-title"
              className="font-editorial text-xl font-semibold text-stone-950 dark:text-stone-50"
            >
              {t.exportModal.title}
            </h2>
            <p className="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
              {t.exportModal.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.exportModal.close}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-stone-200 bg-white text-stone-600 hover:bg-stone-100 hover:text-stone-950 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300 cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Action Toolbar (hidden when printing) */}
        <div className="no-print flex flex-wrap items-center gap-2 border-b border-stone-200 px-6 py-3 dark:border-stone-800">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#B43423] px-4 text-xs font-medium text-white transition-colors hover:bg-[#992B1D] whitespace-nowrap cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.exportModal.printPdf}</span>
          </button>

          <button
            type="button"
            onClick={() => void handleCopy()}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-stone-300 bg-white px-4 text-xs font-medium text-stone-900 transition-colors hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100 dark:hover:bg-stone-800 whitespace-nowrap cursor-pointer"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-[#14532D] dark:text-[#6EE7B7]" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{copied ? t.exportModal.copied : t.exportModal.copySummary}</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadTxt}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-stone-300 bg-white px-4 text-xs font-medium text-stone-900 transition-colors hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100 dark:hover:bg-stone-800 whitespace-nowrap cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.exportModal.downloadTxt}</span>
          </button>
        </div>

        {/* Printable Document Content */}
        <div className="overflow-y-auto px-6 py-6 sm:px-8 space-y-6">
          {/* Document Masthead */}
          <div className="border-b border-stone-300 pb-4 dark:border-stone-700">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="font-mono-num text-[11px] tracking-widest text-[#B43423] dark:text-[#F08A7B]">
                  NIHON HERITAGE · 日本遺産
                </p>
                <h3 className="mt-1 font-editorial text-2xl font-semibold text-stone-950 dark:text-stone-50">
                  {t.brand} — {t.drawer.tabTrip}
                </h3>
              </div>
              <div className="text-right font-mono-num text-xs text-stone-500 dark:text-stone-400">
                <p>
                  {t.exportModal.generatedDate}: {preparedDate}
                </p>
                <p>
                  {t.exportModal.travelersLabel(travelers)} · {currency}
                </p>
              </div>
            </div>
            <p className="mt-2 text-xs text-stone-500 dark:text-stone-400">
              {t.exportModal.taxiNote}
            </p>
          </div>

          {/* Site Entries */}
          <ol className="divide-y divide-stone-200 dark:divide-stone-800">
            {sites.map((site, idx) => {
              const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${site.lat},${site.lng}`;
              return (
                <li key={site.id} className="py-4 first:pt-0">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono-num text-xs font-semibold text-[#B43423] dark:text-[#F08A7B]">
                          0{idx + 1}.
                        </span>
                        <span className="font-editorial text-xl font-semibold text-stone-950 dark:text-stone-50">
                          {site.name_jp}
                        </span>
                        <span className="no-print">
                          <SpeakButton
                            text={site.name_jp}
                            speechKey={`export-${site.id}`}
                            compact
                          />
                        </span>
                      </div>
                      <p className="mt-0.5 text-sm text-stone-600 dark:text-stone-300">
                        {site.name_en} · {site.prefecture_jp} ({site.prefecture_en})
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="font-mono-num text-sm font-semibold text-stone-900 dark:text-stone-100">
                        {formatFee(site.entryFeeJpy, { showFreeLabel: true })}
                      </p>
                      <p className="text-[11px] text-stone-500 dark:text-stone-400">
                        {site.jrPassCovered ? t.modal.jrPassValid : t.modal.jrPassExtra}
                      </p>
                    </div>
                  </div>

                  <dl className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 text-xs sm:grid-cols-2">
                    <div>
                      <dt className="text-stone-500 dark:text-stone-400">{t.modal.nearestStation}</dt>
                      <dd className="mt-0.5 text-stone-800 dark:text-stone-200">
                        {language === 'ja' ? site.nearest_station_jp : site.nearest_station_en}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-stone-500 dark:text-stone-400">
                        {t.exportModal.quietHoursLabel}
                      </dt>
                      <dd className="mt-0.5 font-mono-num text-stone-800 dark:text-stone-200">
                        {language === 'ja' ? site.quiet_hours_jp : site.quiet_hours_en}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-stone-500 dark:text-stone-400">{t.modal.stationTransfer}</dt>
                      <dd className="mt-0.5 text-stone-800 dark:text-stone-200">
                        {language === 'ja' ? site.transit_time_jp : site.transit_time_en}
                      </dd>
                    </div>
                    <div className="flex items-end justify-between gap-2">
                      <div>
                        <dt className="text-stone-500 dark:text-stone-400">
                          {t.exportModal.localExtraLabel}
                        </dt>
                        <dd className="mt-0.5 font-mono-num text-stone-800 dark:text-stone-200">
                          {site.localFareExtraJpy > 0
                            ? formatFee(site.localFareExtraJpy)
                            : t.modal.noExtraLocalFare}
                        </dd>
                      </div>
                      <a
                        href={mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="no-print inline-flex items-center gap-1 text-xs font-medium text-[#B43423] hover:underline dark:text-[#F08A7B] whitespace-nowrap"
                      >
                        <span>{t.exportModal.mapsLinkLabel}</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  </dl>
                </li>
              );
            })}
          </ol>

          {/* Budget Summary Block */}
          <div className="rounded-xl border border-stone-200 bg-[#FBF9F5] p-5 dark:border-stone-800 dark:bg-[#1C1A18]">
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between text-stone-600 dark:text-stone-400">
                <span>
                  {t.exportModal.admissionSubtotal} ({t.drawer.trip.perPerson})
                </span>
                <span className="font-mono-num">{formatFee(perPersonAdmissionJpy)}</span>
              </div>
              {includeTransitEst && (
                <div className="flex items-center justify-between text-stone-600 dark:text-stone-400">
                  <span>{t.exportModal.transitAllowance}</span>
                  <span className="font-mono-num">{formatFee(transitAndLunchJpy)}</span>
                </div>
              )}
              <div className="flex items-baseline justify-between border-t border-stone-200 pt-3 dark:border-stone-700">
                <span className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                  {t.exportModal.totalBudgetLabel} ({t.exportModal.travelersLabel(travelers)})
                </span>
                <span className="font-mono-num text-xl font-semibold text-[#B43423] dark:text-[#F08A7B]">
                  {formatFee(grandTotalJpy)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
