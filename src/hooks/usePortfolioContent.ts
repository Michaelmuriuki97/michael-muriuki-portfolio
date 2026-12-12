import { useEffect, useState } from 'react';
import { Language, useLanguage } from '../context/LanguageContext';
import { EN_PORTFOLIO_CONTENT } from '../data/locales/en';
import { LocalizedPortfolioContent } from '../data/portfolioTypes';

const localeCache: Partial<Record<Language, LocalizedPortfolioContent>> = {
  en: EN_PORTFOLIO_CONTENT,
};

async function loadPortfolioLocale(
  language: Language,
): Promise<LocalizedPortfolioContent> {
  const cached = localeCache[language];
  if (cached) return cached;

  let loaded: LocalizedPortfolioContent;
  switch (language) {
    case 'sw': {
      const mod = await import('../data/locales/sw');
      loaded = mod.SW_PORTFOLIO_CONTENT;
      break;
    }
    case 'fr': {
      const mod = await import('../data/locales/fr');
      loaded = mod.FR_PORTFOLIO_CONTENT;
      break;
    }
    case 'es': {
      const mod = await import('../data/locales/es');
      loaded = mod.ES_PORTFOLIO_CONTENT;
      break;
    }
    default:
      loaded = EN_PORTFOLIO_CONTENT;
  }

  localeCache[language] = loaded;
  return loaded;
}

export function usePortfolioContent(): LocalizedPortfolioContent {
  const { language } = useLanguage();
  const [content, setContent] = useState<LocalizedPortfolioContent>(
    () => localeCache[language] ?? EN_PORTFOLIO_CONTENT,
  );

  useEffect(() => {
    const cached = localeCache[language];
    if (cached) {
      setContent(cached);
      return;
    }

    let cancelled = false;
    loadPortfolioLocale(language).then((loaded) => {
      if (!cancelled) {
        setContent(loaded);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [language]);

  return content;
}
