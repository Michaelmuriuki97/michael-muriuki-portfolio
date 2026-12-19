import { lazy, Suspense, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { useConsent } from '../context/ConsentContext';
import { Language, useLanguage } from '../context/LanguageContext';
import { trackAnalyticsEvent } from '../lib/analytics';

const PortfolioChatDialog = lazy(() =>
  import('./PortfolioChatDialog').then((module) => ({
    default: module.PortfolioChatDialog,
  })),
);

const LAUNCHER_COPY: Record<Language, { label: string; aria: string }> = {
  en: {
    label: 'Ask AI',
    aria: 'Open AI portfolio assistant',
  },
  sw: {
    label: 'Uliza AI',
    aria: 'Fungua msaidizi wa AI wa wasifu',
  },
  fr: {
    label: 'Demander à l’IA',
    aria: 'Ouvrir l’assistant IA du portfolio',
  },
  es: {
    label: 'Preguntar a la IA',
    aria: 'Abrir asistente de IA del portafolio',
  },
};

export function PortfolioChatWidget() {
  const { language } = useLanguage();
  const { analyticsConsent, bannerVisible, preferencesOpen } = useConsent();
  const copy = LAUNCHER_COPY[language];

  const [hasOpened, setHasOpened] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const launcherRef = useRef<HTMLButtonElement | null>(null);

  const launcherOffsetClass =
    bannerVisible && !preferencesOpen
      ? 'bottom-44 sm:bottom-28 lg:bottom-24'
      : 'bottom-4 sm:bottom-6';

  return (
    <>
      {!isOpen && !preferencesOpen && (
        <div
          className={`fixed right-3 z-40 transition-[bottom] duration-300 sm:right-6 ${launcherOffsetClass}`}
        >
          <button
            ref={launcherRef}
            type="button"
            onClick={() => {
              trackAnalyticsEvent('ai_assistant_open', { language }, analyticsConsent);
              setHasOpened(true);
              setIsOpen(true);
            }}
            aria-expanded={isOpen}
            aria-controls="portfolio-ai-chatbox"
            className="action-link rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-medium tracking-[0.06em] uppercase text-[var(--fg-primary)] shadow-md whitespace-nowrap hover:border-[var(--border-strong)] hover:bg-[var(--bg-secondary)]"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{copy.label}</span>
            <span className="sr-only"> — {copy.aria}</span>
          </button>
        </div>
      )}

      {hasOpened && (
        <Suspense fallback={null}>
          <PortfolioChatDialog
            isOpen={isOpen}
            onClose={() => setIsOpen(false)}
            launcherRef={launcherRef}
          />
        </Suspense>
      )}
    </>
  );
}
