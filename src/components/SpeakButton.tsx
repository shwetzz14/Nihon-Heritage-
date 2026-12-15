import React, { useEffect, useState } from 'react';
import { Volume2, Square } from 'lucide-react';
import { isSpeechSupported, speakJapanese, subscribeSpeech } from '../utils/speech';
import { useLanguage } from '../i18n/LanguageContext';

interface SpeakButtonProps {
  text: string;
  speechKey: string;
  compact?: boolean;
  className?: string;
}

export function SpeakButton({ text, speechKey, compact = false, className = '' }: SpeakButtonProps) {
  const { t } = useLanguage();
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const supported = isSpeechSupported();

  useEffect(() => {
    return subscribeSpeech(setActiveKey);
  }, []);

  if (!supported) return null;

  const isSpeaking = activeKey === speechKey;
  const label = isSpeaking ? t.audio.stop : t.audio.listen;

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    speakJapanese(text, speechKey);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={`${label}: ${text}`}
      title={`${label} (${text})`}
      aria-pressed={isSpeaking}
      className={`inline-flex items-center justify-center gap-1 rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B43423] ${
        compact ? 'h-7 px-2 text-[11px]' : 'h-8 px-2.5 text-xs'
      } ${
        isSpeaking
          ? 'border-[#B43423] bg-[#B43423] text-white dark:border-[#E06D5D] dark:bg-[#C84331]'
          : 'border-stone-200/90 bg-stone-50 text-stone-600 hover:border-[#B43423]/40 hover:bg-[#B43423]/8 hover:text-[#B43423] dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300 dark:hover:border-[#F08A7B]/40 dark:hover:text-[#F08A7B]'
      } ${className}`}
    >
      {isSpeaking ? (
        <Square className="h-3 w-3 fill-current" aria-hidden="true" />
      ) : (
        <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
      )}
      <span>{label}</span>
    </button>
  );
}
