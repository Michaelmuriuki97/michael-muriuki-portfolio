import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { useConsent } from '../context/ConsentContext';
import { Language, useLanguage } from '../context/LanguageContext';
import { trackAnalyticsEvent } from '../lib/analytics';

let dialogModulePromise: Promise<typeof import('./PortfolioChatDialog')> | null = null;
let endpointWarmed = false;

function preloadChatDialog() {
  if (!dialogModulePromise) {
    dialogModulePromise = import('./PortfolioChatDialog').catch((err) => {
      dialogModulePromise = null;
      throw err;
    });
  }
  return dialogModulePromise;
}

function warmChatEndpointOnce() {
  if (endpointWarmed || (typeof navigator !== 'undefined' && !navigator.onLine)) return;
  endpointWarmed = true;
  void fetch('/api/chat', { method: 'GET', cache: 'no-store' }).catch(() => {
    endpointWarmed = false;
  });
}

const PortfolioChatDialog = lazy(() =>
  preloadChatDialog().then((module) => ({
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

  // Quietly warm the lightweight dialog chunk once during browser idle time
  // without sending any API requests or blocking initial page rendering.
  useEffect(() => {
    type WindowWithIdle = Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const win = window as WindowWithIdle;
    let idleId = 0;
    let timerId = 0;

    const warm = () => {
      void preloadChatDialog().catch(() => {
        // Ignore transient prefetch errors; user click will retry naturally.
      });
    };

    if (win.requestIdleCallback) {
      idleId = win.requestIdleCallback(warm, { timeout: 1800 });
    } else {
      timerId = window.setTimeout(warm, 1200);
    }

    return () => {
      window.clearTimeout(timerId);
      if (idleId && win.cancelIdleCallback) {
        win.cancelIdleCallback(idleId);
      }
    };
  }, []);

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
            onPointerEnter={() => {
              void preloadChatDialog().catch(() => {});
              warmChatEndpointOnce();
            }}
            onFocus={() => {
              void preloadChatDialog().catch(() => {});
              warmChatEndpointOnce();
            }}
            onClick={() => {
              trackAnalyticsEvent('ai_assistant_open', { language }, analyticsConsent);
              warmChatEndpointOnce();
              setHasOpened(true);
              setIsOpen(true);
            }}
            aria-expanded={isOpen}
            aria-controls="portfolio-ai-chatbox"
            className="action-link action-secondary rounded-2xl px-4 py-2 text-xs font-medium tracking-[0.04em] text-[var(--fg-primary)] whitespace-nowrap"
          >
            <span className="spatial-orb-badge" aria-hidden="true">
              <span className="spatial-orb-badge-core" />
            </span>
            <span>{copy.label}</span>
            <span className="sr-only"> {copy.aria}</span>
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

