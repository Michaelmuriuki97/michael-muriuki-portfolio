import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Download, Info, PlusSquare, Share, X } from 'lucide-react';
import { useConsent } from '../context/ConsentContext';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { usePWAInstall } from '../hooks/usePWAInstall';

const SCROLL_THRESHOLD_PX = 400;

interface PWAInstallButtonProps {
  hidden?: boolean;
}

export function PWAInstallButton({ hidden = false }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const { bannerVisible, preferencesOpen } = useConsent();
  const reducedMotion = usePrefersReducedMotion();

  const [scrolledPastThreshold, setScrolledPastThreshold] = useState(false);
  const [guideMode, setGuideMode] = useState<'ios' | 'fallback' | null>(null);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);

  useEffect(() => {
    const updateScroll = () => {
      setScrolledPastThreshold(window.scrollY >= SCROLL_THRESHOLD_PX);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  useEffect(() => {
    if (!guideMode) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setGuideMode(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [guideMode]);

  useEffect(() => {
    if (!feedbackMessage) return;
    const timer = window.setTimeout(() => setFeedbackMessage(null), 4000);
    return () => window.clearTimeout(timer);
  }, [feedbackMessage]);

  // Android visitors need the native APK CTA even if a PWA is already installed.
  const isAndroid = /Android/i.test(window.navigator.userAgent);
  if ((isInstalled && !isAndroid) || hidden) {
    return null;
  }

  // Keep the Android download action immediately accessible; retain the existing
  // scroll-triggered behaviour for other platforms.
  const shouldShowButton = (isAndroid || scrolledPastThreshold) && !preferencesOpen;

  const handleInstallClick = async () => {
    setFeedbackMessage(null);

    // Android visitors receive the signed native APK, not the PWA install flow.
    if (isAndroid) {
      window.location.href = 'https://github.com/Michaelmuriuki97/Michael-Android-App/releases/download/android-latest/app-release.apk';
      return;
    }

    if (isInstallable) {
      const outcome = await install();
      if (outcome === 'dismissed') {
        setFeedbackMessage('Installation canceled. You can install anytime from here.');
      } else if (outcome === 'unavailable') {
        setGuideMode(isIOS ? 'ios' : 'fallback');
      }
      return;
    }

    if (isIOS) {
      setGuideMode('ios');
      return;
    }

    setGuideMode('fallback');
  };

  return (
    <>
      <AnimatePresence>
        {shouldShowButton && (
          <motion.div
            key="pwa-install-cta"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: reducedMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            className={`fixed left-3 z-40 transition-[bottom] duration-300 sm:left-6 ${
              bannerVisible
                ? 'bottom-[calc(var(--cookie-banner-offset,0px)+0.75rem)]'
                : 'bottom-[max(1rem,env(safe-area-inset-bottom))]'
            }`}
          >
            <button
              type="button"
              onClick={() => void handleInstallClick()}
              aria-label="Get the App — Install Michael Muriuki portfolio"
              className="action-link action-primary px-4 py-2 text-xs font-semibold tracking-[0.04em] whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Get the App</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {feedbackMessage && shouldShowButton && (
          <motion.div
            key="pwa-install-feedback"
            role="status"
            aria-live="polite"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: reducedMotion ? 0 : 0.2 }}
            className={`fixed left-3 z-40 max-w-[260px] rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs text-[var(--fg-primary)] sm:left-6 ${
              bannerVisible
                ? 'bottom-[calc(var(--cookie-banner-offset,0px)+4rem)]'
                : 'bottom-[calc(max(1rem,env(safe-area-inset-bottom))+3.25rem)]'
            }`}
          >
            {feedbackMessage}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {guideMode && (
          <motion.div
            key="pwa-install-guide-overlay"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={reducedMotion ? { opacity: 1 } : { opacity: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.18 }}
            onClick={() => setGuideMode(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/65 p-4"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="pwa-install-guide-title"
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.98 }}
              animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: reducedMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-md rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-primary)] p-6 text-[var(--fg-primary)]"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-[#B84700] uppercase">
                    Install App
                  </p>
                  <h2
                    id="pwa-install-guide-title"
                    className="mt-1 font-display text-lg font-bold tracking-tight"
                  >
                    {guideMode === 'ios'
                      ? 'Add to Home Screen on iPhone & iPad'
                      : 'Install from Your Browser'}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setGuideMode(null)}
                  aria-label="Close installation instructions"
                  className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-transparent text-[var(--fg-primary)] transition-colors hover:bg-[var(--btn-icon-hover-bg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fg-primary)]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {guideMode === 'ios' ? (
                <ol className="mt-5 space-y-3 text-sm leading-relaxed text-[var(--fg-secondary)]">
                  <li className="flex items-start gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5">
                    <Share
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#B84700]"
                      aria-hidden="true"
                    />
                    <span>
                      Open this site in <strong className="text-[var(--fg-primary)]">Safari</strong>{' '}
                      and tap the <strong className="text-[var(--fg-primary)]">Share</strong> button
                      in the toolbar.
                    </span>
                  </li>
                  <li className="flex items-start gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5">
                    <PlusSquare
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#B84700]"
                      aria-hidden="true"
                    />
                    <span>
                      Scroll down and tap{' '}
                      <strong className="text-[var(--fg-primary)]">Add to Home Screen</strong>, then
                      confirm <strong className="text-[var(--fg-primary)]">Add</strong>.
                    </span>
                  </li>
                </ol>
              ) : (
                <div className="mt-5 space-y-3 text-sm leading-relaxed text-[var(--fg-secondary)]">
                  <div className="flex items-start gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5">
                    <Info
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#B84700]"
                      aria-hidden="true"
                    />
                    <p>
                      Direct installation isn’t currently available in this browser view. Open your
                      browser menu (or address bar install icon) and choose{' '}
                      <strong className="text-[var(--fg-primary)]">Install app</strong> or{' '}
                      <strong className="text-[var(--fg-primary)]">Add to Home Screen</strong>.
                    </p>
                  </div>
                  <p className="text-xs text-[var(--fg-muted)]">
                    Tip: Chrome, Edge and Safari on iOS/macOS support standalone installation
                    without an account or external download.
                  </p>
                </div>
              )}

              <button
                type="button"
                onClick={() => setGuideMode(null)}
                className="action-link action-primary mt-5 w-full justify-center text-xs font-semibold tracking-[0.04em]"
              >
                Got it
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
