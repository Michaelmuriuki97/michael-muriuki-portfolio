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
          <div className="spatial-glass-elevated spatial-glass-blur rounded-2xl px-4 py-0.5 shadow-[0_20px_50px_-14px_rgba(0,0,0,0.9)]">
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
              className="action-link action-primary text-xs tracking-[0.08em] uppercase whitespace-nowrap"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#B79CED]" aria-hidden="true" />
              <span>{copy.label}</span>
              <span className="sr-only"> — {copy.aria}</span>
            </button>
          </div>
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
