import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { hasFunctionalConsentStored } from './ConsentContext';

export type Language = 'en' | 'sw' | 'fr' | 'es';

export interface LanguageOption {
  code: Language;
  shortLabel: string;
  nativeName: string;
  englishName: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  {
    code: 'en',
    shortLabel: 'EN',
    nativeName: 'English',
    englishName: 'English',
  },
  {
    code: 'sw',
    shortLabel: 'SW',
    nativeName: 'Kiswahili',
    englishName: 'Swahili',
  },
  {
    code: 'fr',
    shortLabel: 'FR',
    nativeName: 'Français',
    englishName: 'French',
  },
  {
    code: 'es',
    shortLabel: 'ES',
    nativeName: 'Español',
    englishName: 'Spanish',
  },
];

const SUPPORTED_LANGUAGES = new Set<Language>(['en', 'sw', 'fr', 'es']);

function isSupportedLanguage(value: string | null): value is Language {
  return value !== null && SUPPORTED_LANGUAGES.has(value as Language);
}

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  options: LanguageOption[];
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

const STORAGE_KEY = 'mm_portfolio_language';

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window === 'undefined') return 'en';
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return isSupportedLanguage(saved) ? saved : 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      if (hasFunctionalConsentStored()) {
        window.localStorage.setItem(STORAGE_KEY, language);
      }
    } catch {
      // Ignore storage quota or private mode restrictions
    }
  }, [language]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY && isSupportedLanguage(event.newValue)) {
        setLanguageState(event.newValue);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const setLanguage = (lang: Language) => setLanguageState(lang);
  const toggleLanguage = () =>
    setLanguageState((prev) => {
      const idx = LANGUAGE_OPTIONS.findIndex((o) => o.code === prev);
      const next = LANGUAGE_OPTIONS[(idx + 1) % LANGUAGE_OPTIONS.length];
      return next.code;
    });

  return (
    <LanguageContext.Provider
      value={{ language, setLanguage, toggleLanguage, options: LANGUAGE_OPTIONS }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
