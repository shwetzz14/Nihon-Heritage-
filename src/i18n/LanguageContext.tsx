import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { Currency, Language, Theme } from '../types/heritage';
import { translations, type TranslationDictionary } from './translations';

const STORAGE_KEYS = {
  language: 'japan_heritage_lang',
  currency: 'japan_heritage_currency',
  theme: 'japan_heritage_theme',
} as const;

const CURRENCY_RATES: Record<Currency, number> = {
  JPY: 1,
  INR: 1 / 1.8,
  USD: 1 / 152,
};

export interface NightTransitionEvent {
  id: number;
  x: number;
  y: number;
}

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: TranslationDictionary;
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  formatFee: (jpyAmount: number, options?: { showFreeLabel?: boolean }) => string;
  theme: Theme;
  toggleTheme: (origin?: { x: number; y: number }) => void;
  nightTransition: NightTransitionEvent | null;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

function readInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEYS.language);
    if (saved === 'en' || saved === 'ja') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted iframes
  }
  return 'en';
}

function readInitialCurrency(): Currency {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEYS.currency);
    if (saved === 'JPY' || saved === 'INR' || saved === 'USD') {
      return saved;
    }
  } catch {
    // Ignore
  }
  return 'JPY';
}

function readInitialTheme(): Theme {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEYS.theme);
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
  } catch {
    // Ignore
  }
  return 'light';
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(readInitialLanguage);
  const [currency, setCurrencyState] = useState<Currency>(readInitialCurrency);
  const [theme, setThemeState] = useState<Theme>(readInitialTheme);
  const [nightTransition, setNightTransition] = useState<NightTransitionEvent | null>(null);

  useEffect(() => {
    document.documentElement.lang = language === 'ja' ? 'ja' : 'en';
    try {
      window.localStorage.setItem(STORAGE_KEYS.language, language);
    } catch {
      // Ignore
    }
  }, [language]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.currency, currency);
    } catch {
      // Ignore
    }
  }, [currency]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch {
      // Ignore
    }
  }, [theme]);

  const value = useMemo<LanguageContextValue>(() => {
    const t = translations[language];

    const formatFee = (jpyAmount: number, options?: { showFreeLabel?: boolean }) => {
      if (jpyAmount === 0 && options?.showFreeLabel) {
        return t.card.freeEntry;
      }
      const converted = jpyAmount * CURRENCY_RATES[currency];
      if (currency === 'JPY') {
        return `¥${Math.round(converted).toLocaleString('en-US')}`;
      }
      if (currency === 'INR') {
        return `₹${Math.round(converted).toLocaleString('en-IN')}`;
      }
      return `$${converted.toFixed(converted >= 100 ? 0 : 2)}`;
    };

    const toggleTheme = (origin?: { x: number; y: number }) => {
      setThemeState((prev) => {
        const next: Theme = prev === 'light' ? 'dark' : 'light';
        if (next === 'dark') {
          const fallbackX = typeof window !== 'undefined' ? window.innerWidth - 140 : 800;
          const fallbackY = 32;
          setNightTransition({
            id: Date.now(),
            x: origin?.x ?? fallbackX,
            y: origin?.y ?? fallbackY,
          });
        } else {
          setNightTransition(null);
        }
        return next;
      });
    };

    return {
      language,
      setLanguage: setLanguageState,
      toggleLanguage: () => setLanguageState((prev) => (prev === 'en' ? 'ja' : 'en')),
      t,
      currency,
      setCurrency: setCurrencyState,
      formatFee,
      theme,
      toggleTheme,
      nightTransition,
    };
  }, [language, currency, theme, nightTransition]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}
