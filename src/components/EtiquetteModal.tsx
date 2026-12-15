import { useEffect, useState } from 'react';
import { BookOpen, MessageSquareQuote, X } from 'lucide-react';
import { ETIQUETTE_RULES, TRAVEL_PHRASES, type EtiquetteRule } from '../data/etiquetteData';
import { useLanguage } from '../i18n/LanguageContext';
import { SpeakButton } from './SpeakButton';
import { stopJapaneseSpeech } from '../utils/speech';

interface EtiquetteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function EtiquetteIllustration({ id }: { id: EtiquetteRule['id'] }) {
  switch (id) {
    case 'torii':
      return (
        <svg viewBox="0 0 80 64" className="h-14 w-16 shrink-0 text-stone-800 dark:text-stone-200" aria-hidden="true">
          {/* Torii top lintel */}
          <path d="M10 14 Q40 19 70 14" fill="none" stroke="#B43423" strokeWidth="3" strokeLinecap="round" />
          <line x1="16" y1="24" x2="64" y2="24" stroke="#B43423" strokeWidth="2.2" />
          {/* Pillars */}
          <line x1="24" y1="17" x2="22" y2="56" stroke="currentColor" strokeWidth="2.2" />
          <line x1="56" y1="17" x2="58" y2="56" stroke="currentColor" strokeWidth="2.2" />
          {/* Side walking arrow (avoiding center seichu) */}
          <path d="M31 54 L31 38" stroke="currentColor" strokeOpacity="0.45" strokeDasharray="2 2" strokeWidth="1.2" />
          <line x1="12" y1="56" x2="68" y2="56" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1" />
        </svg>
      );
    case 'temizuya':
      return (
        <svg viewBox="0 0 80 64" className="h-14 w-16 shrink-0 text-stone-800 dark:text-stone-200" aria-hidden="true">
          {/* Stone water basin */}
          <rect x="14" y="34" width="52" height="20" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <line x1="18" y1="40" x2="62" y2="40" stroke="#1E3A8A" strokeOpacity="0.65" strokeWidth="1.4" />
          {/* Bamboo ladle (hishaku) */}
          <line x1="22" y1="24" x2="64" y2="14" stroke="#B43423" strokeWidth="2" strokeLinecap="round" />
          <rect x="18" y="19" width="10" height="10" rx="1.5" fill="none" stroke="#B43423" strokeWidth="1.8" />
          {/* Water droplets */}
          <path d="M23 31 L23 36" stroke="#1E3A8A" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'worship':
      return (
        <svg viewBox="0 0 80 64" className="h-14 w-16 shrink-0 text-stone-800 dark:text-stone-200" aria-hidden="true">
          {/* 2-2-1 numerical rhythm */}
          <circle cx="18" cy="24" r="10" fill="none" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.4" />
          <text x="18" y="28" textAnchor="middle" fontSize="11" fill="currentColor" fontFamily="monospace">2</text>
          <circle cx="40" cy="24" r="10" fill="none" stroke="#B43423" strokeWidth="1.8" />
          <text x="40" y="28" textAnchor="middle" fontSize="11" fill="#B43423" fontFamily="monospace">2</text>
          <circle cx="62" cy="24" r="10" fill="none" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.4" />
          <text x="62" y="28" textAnchor="middle" fontSize="11" fill="currentColor" fontFamily="monospace">1</text>
          {/* Bell rope line */}
          <line x1="14" y1="46" x2="66" y2="46" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1" />
          <text x="40" y="56" textAnchor="middle" fontSize="8" fill="currentColor" fillOpacity="0.6" fontFamily="sans-serif">BOW · CLAP · BOW</text>
        </svg>
      );
    case 'photo':
      return (
        <svg viewBox="0 0 80 64" className="h-14 w-16 shrink-0 text-stone-800 dark:text-stone-200" aria-hidden="true">
          {/* Camera silhouette */}
          <rect x="20" y="20" width="40" height="26" rx="3" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="40" cy="33" r="7" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M30 20 L33 15 H47 L50 20" fill="none" stroke="currentColor" strokeWidth="1.5" />
          {/* Slash indicating No Photography */}
          <line x1="16" y1="50" x2="64" y2="14" stroke="#B43423" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
  }
}

export function EtiquetteModal({ isOpen, onClose }: EtiquetteModalProps) {
  const { language, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'manners' | 'phrases'>('manners');

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        stopJapaneseSpeech();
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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="etiquette-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        onClick={() => {
          stopJapaneseSpeech();
          onClose();
        }}
        className="fixed inset-0 bg-stone-950/65 backdrop-blur-xs"
        aria-hidden="true"
      />

      <div className="relative z-10 flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-stone-200 bg-[#FBF9F5] text-stone-900 shadow-2xl dark:border-stone-800 dark:bg-[#161514] dark:text-stone-100">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-stone-200 px-6 py-4 dark:border-stone-800">
          <div>
            <h2
              id="etiquette-modal-title"
              className="font-editorial text-2xl font-semibold text-stone-950 dark:text-stone-50"
            >
              {t.etiquette.title}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-stone-500 dark:text-stone-400">
              {t.etiquette.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              stopJapaneseSpeech();
              onClose();
            }}
            aria-label={t.etiquette.close}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-stone-200 bg-white text-stone-600 transition-colors hover:bg-stone-100 hover:text-stone-950 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300 dark:hover:bg-stone-800 cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Segmented Tab Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200/80 bg-[#F4F0E8]/60 px-6 py-3 dark:border-stone-800 dark:bg-[#1B1918]">
          <div className="inline-flex rounded-lg bg-stone-200/75 p-1 dark:bg-stone-900">
            <button
              type="button"
              onClick={() => setActiveTab('manners')}
              className={`inline-flex h-9 items-center gap-1.5 rounded-md px-3.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'manners'
                  ? 'bg-white text-stone-950 shadow-xs dark:bg-stone-800 dark:text-stone-50'
                  : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-200'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.etiquette.tabManners}</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('phrases')}
              className={`inline-flex h-9 items-center gap-1.5 rounded-md px-3.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'phrases'
                  ? 'bg-white text-stone-950 shadow-xs dark:bg-stone-800 dark:text-stone-50'
                  : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-200'
              }`}
            >
              <MessageSquareQuote className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.etiquette.tabPhrases}</span>
            </button>
          </div>

          <p className="text-[11px] text-stone-500 dark:text-stone-400">
            {t.etiquette.audioHint}
          </p>
        </div>

        {/* Body */}
        <div className="overflow-y-auto px-6 py-6 space-y-5">
          {activeTab === 'manners' ? (
            <>
              <div className="space-y-4">
                {ETIQUETTE_RULES.map((rule) => {
                  const title = language === 'ja' ? rule.title_jp : rule.title_en;
                  const secondary = language === 'ja' ? rule.title_en : rule.title_jp;
                  const subtitle = language === 'ja' ? rule.subtitle_jp : rule.subtitle_en;
                  const steps = language === 'ja' ? rule.steps_jp : rule.steps_en;

                  return (
                    <article
                      key={rule.id}
                      className="rounded-xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-[#1C1A18]"
                    >
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                        <div className="flex items-center justify-between sm:block">
                          <div className="rounded-lg border border-stone-200/80 bg-[#FBF9F5] p-2 dark:border-stone-800 dark:bg-[#141312]">
                            <EtiquetteIllustration id={rule.id} />
                          </div>
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div>
                              <span className="font-mono-num text-[11px] text-[#B43423] dark:text-[#F08A7B]">
                                {rule.stepNo}.
                              </span>
                              <h3 className="font-editorial text-lg font-semibold text-stone-950 dark:text-stone-50">
                                {title}
                              </h3>
                              <p className="text-xs text-stone-500 dark:text-stone-400">
                                {secondary} · {subtitle}
                              </p>
                            </div>
                            <SpeakButton
                              text={rule.speakText}
                              speechKey={`etiquette-${rule.id}`}
                              compact
                            />
                          </div>

                          <ol className="mt-3.5 space-y-2 border-t border-stone-200/70 pt-3.5 dark:border-stone-800">
                            {steps.map((step, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-2.5 text-sm leading-relaxed text-stone-700 dark:text-stone-300"
                              >
                                <span className="mt-0.5 font-mono-num text-[11px] font-medium text-stone-400 dark:text-stone-500">
                                  {i + 1}.
                                </span>
                                <span>{step}</span>
                              </li>
                            ))}
                          </ol>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Shrine vs Temple Curatorial Note */}
              <div className="rounded-xl border border-stone-200 bg-[#F4F0E8] p-4 text-xs leading-relaxed text-stone-700 dark:border-stone-800 dark:bg-[#1E1C1A] dark:text-stone-300">
                <p className="font-semibold text-stone-900 dark:text-stone-100">
                  {t.etiquette.shrineNoteLabel}
                </p>
                <p className="mt-1">{t.etiquette.shrineVsTempleNote}</p>
              </div>
            </>
          ) : (
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {TRAVEL_PHRASES.map((phrase) => (
                <article
                  key={phrase.id}
                  className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-4 dark:border-stone-800 dark:bg-[#1C1A18]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-medium text-[#9A3412] dark:text-[#F08A7B]">
                        {language === 'ja' ? phrase.category_jp : phrase.category_en}
                      </span>
                      <SpeakButton
                        text={phrase.japanese}
                        speechKey={`phrase-${phrase.id}`}
                        compact
                      />
                    </div>

                    <p className="mt-2.5 font-editorial text-lg font-semibold text-stone-950 dark:text-stone-50">
                      {phrase.japanese}
                    </p>
                    <p className="mt-0.5 font-mono-num text-xs text-stone-500 dark:text-stone-400">
                      {phrase.romaji}
                    </p>
                    <p className="mt-2 text-sm font-medium text-stone-800 dark:text-stone-200">
                      {phrase.english}
                    </p>
                  </div>

                  <p className="mt-3 border-t border-stone-200/70 pt-2.5 text-xs leading-relaxed text-stone-500 dark:border-stone-800 dark:text-stone-400">
                    {language === 'ja' ? phrase.note_jp : phrase.note_en}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
