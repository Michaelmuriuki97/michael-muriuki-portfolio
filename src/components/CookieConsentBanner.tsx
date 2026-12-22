import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ShieldCheck, X } from 'lucide-react';
import { useConsent } from '../context/ConsentContext';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { AppRoute, ROUTE_PATHS } from '../lib/seo';

interface CookieConsentBannerProps {
  onNavigateRoute: (route: AppRoute) => void;
}

interface ToggleSwitchProps {
  id: string;
  labelId: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}

function ToggleSwitch({ id, labelId, checked, onChange }: ToggleSwitchProps) {
  return (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={checked}
      aria-labelledby={labelId}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
        checked ? 'bg-[#B84700]' : 'bg-white/18 hover:bg-white/25'
      }`}
    >
      <span
        aria-hidden="true"
        className={`inline-block h-5 w-5 rounded-full bg-white transition-transform duration-200 ${
          checked ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  );
}

export function CookieConsentBanner({ onNavigateRoute }: CookieConsentBannerProps) {
  const {
    consent,
    analyticsConsent,
    functionalConsent,
    analyticsConfigured,
    bannerVisible,
    preferencesOpen,
    acceptAll,
    rejectOptional,
    savePreferences,
    openPreferences,
    closePreferences,
  } = useConsent();

  const reducedMotion = usePrefersReducedMotion();
  const [draftAnalytics, setDraftAnalytics] = useState(analyticsConsent);
  const [draftFunctional, setDraftFunctional] = useState(functionalConsent);
  const [pausedForPolicy, setPausedForPolicy] = useState(false);

  const modalRef = useRef<HTMLDivElement | null>(null);
  const initialFocusRef = useRef<HTMLButtonElement | null>(null);
  const previousActiveRef = useRef<HTMLElement | null>(null);

  const isModalOpen = preferencesOpen || (bannerVisible && !pausedForPolicy);
  const showingPreferences = preferencesOpen;
  const canDismissWithoutChoice = consent !== null && preferencesOpen;

  useEffect(() => {
    if (preferencesOpen) {
      setDraftAnalytics(analyticsConsent);
      setDraftFunctional(functionalConsent);
    }
  }, [preferencesOpen, analyticsConsent, functionalConsent]);

  useEffect(() => {
    if (!isModalOpen) return;

    previousActiveRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      modalRef.current?.focus({ preventScroll: true });
    }, 30);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      const restoreEl = previousActiveRef.current;
      if (restoreEl && document.contains(restoreEl)) {
        restoreEl.focus();
      }
      previousActiveRef.current = null;
    };
  }, [isModalOpen]);

  useEffect(() => {
    if (!isModalOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && canDismissWithoutChoice) {
        event.preventDefault();
        closePreferences();
        return;
      }

      if (event.key !== 'Tab' || !modalRef.current) return;

      const focusable = Array.from(
        modalRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => el.offsetParent !== null);

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (event.shiftKey) {
        if (!active || active === first || !modalRef.current.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (!active || active === last || !modalRef.current.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isModalOpen, canDismissWithoutChoice, closePreferences]);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    route: AppRoute,
  ) => {
    event.preventDefault();
    if (canDismissWithoutChoice) {
      closePreferences();
    } else {
      closePreferences();
      setPausedForPolicy(true);
    }
    onNavigateRoute(route);
  };

  return (
    <AnimatePresence>
      {isModalOpen && (
        <motion.div
          key="cookie-consent-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="font-system fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget && canDismissWithoutChoice) {
              closePreferences();
            }
          }}
        >
          <motion.div
            ref={modalRef}
            tabIndex={-1}
            key={showingPreferences ? 'cookie-preferences-panel' : 'cookie-intro-panel'}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cookie-modal-title"
            aria-describedby="cookie-modal-description"
            initial={
              reducedMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 14, scale: 0.975 }
            }
            animate={
              reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }
            }
            exit={
              reducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }
            }
            transition={{ duration: reducedMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="flex w-full max-w-[580px] max-h-[92dvh] flex-col overflow-hidden rounded-3xl border border-white/12 bg-[#0A0A0A] text-white focus:outline-none"
          >
            {!showingPreferences ? (
              <div className="overflow-y-auto p-5 sm:p-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#B84700]/15 text-[#B84700]">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2
                    id="cookie-modal-title"
                    className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl"
                  >
                    Your Privacy Matters
                  </h2>
                </div>

                <p
                  id="cookie-modal-description"
                  className="mt-4 text-sm leading-relaxed text-[#B5B5B5] sm:text-[15px]"
                >
                  This website uses cookies to improve your browsing experience, understand
                  website traffic and maintain essential functionality. You can choose which
                  optional cookies to allow.
                </p>

                <p className="mt-3 text-xs leading-relaxed text-[#8A8A8A]">
                  Optional cookies stay inactive until you choose. Read our{' '}
                  <a
                    href={ROUTE_PATHS['privacy-policy']}
                    onClick={(e) => handleLinkClick(e, 'privacy-policy')}
                    className="rounded-sm font-medium text-white underline decoration-white/30 underline-offset-4 transition-colors hover:text-[#CE5306] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    Privacy Policy
                  </a>{' '}
                  and{' '}
                  <a
                    href={ROUTE_PATHS['cookie-policy']}
                    onClick={(e) => handleLinkClick(e, 'cookie-policy')}
                    className="rounded-sm font-medium text-white underline decoration-white/30 underline-offset-4 transition-colors hover:text-[#CE5306] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    Cookie Policy
                  </a>
                  .
                </p>

                <div className="mt-6 flex flex-col gap-2.5">
                  <div className="flex flex-col gap-2.5 sm:flex-row">
                    <button
                      ref={initialFocusRef}
                      type="button"
                      onClick={acceptAll}
                      className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center whitespace-nowrap rounded-2xl bg-[#B84700] px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#CE5306] active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:flex-1"
                    >
                      Accept All
                    </button>
                    <button
                      type="button"
                      onClick={rejectOptional}
                      className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center whitespace-nowrap rounded-2xl border border-white/18 bg-[#141414] px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:border-white/30 hover:bg-[#1C1C1C] active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:flex-1"
                    >
                      Reject Optional Cookies
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={openPreferences}
                    className="inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center rounded-2xl border border-transparent bg-transparent px-4 py-2 text-sm font-medium text-[#A3A3A3] transition-colors duration-200 hover:bg-white/6 hover:text-white active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    Manage Preferences
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex min-h-0 flex-1 flex-col">
                <div className="shrink-0 flex items-start justify-between gap-4 border-b border-white/10 px-5 pt-5 pb-3.5 sm:px-7 sm:pt-6 sm:pb-4">
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold tracking-[0.14em] text-[#B84700] uppercase">
                      Privacy Controls
                    </p>
                    <h2
                      id="cookie-modal-title"
                      className="mt-1 font-display text-xl font-bold tracking-tight text-white sm:text-2xl"
                    >
                      Cookie Preferences
                    </h2>
                  </div>

                  {canDismissWithoutChoice ? (
                    <button
                      ref={initialFocusRef}
                      type="button"
                      onClick={closePreferences}
                      aria-label="Close cookie preferences"
                      className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-2xl border border-white/12 bg-[#141414] text-white transition-colors duration-200 hover:border-white/25 hover:bg-[#1D1D1D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <X className="h-4.5 w-4.5" aria-hidden="true" />
                    </button>
                  ) : (
                    <button
                      ref={initialFocusRef}
                      type="button"
                      onClick={closePreferences}
                      aria-label="Back to privacy notice"
                      className="inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-2xl border border-white/12 bg-[#141414] px-3.5 text-xs font-medium text-white transition-colors duration-200 hover:border-white/25 hover:bg-[#1D1D1D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Back</span>
                    </button>
                  )}
                </div>

                <div className="min-h-0 flex-1 overflow-y-auto px-5 py-3.5 sm:px-7 sm:py-4">
                <p
                  id="cookie-modal-description"
                  className="text-xs leading-relaxed text-[#A3A3A3] sm:text-[13px]"
                >
                  Choose which optional cookies this website may use. You can change or
                  withdraw your consent at any time from Cookie Settings in the footer.
                </p>

                <div className="mt-4 space-y-2.5">
                  <div className="rounded-2xl border border-white/10 bg-[#121212] p-3.5 sm:p-4">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display text-sm font-semibold text-white">
                        Essential cookies
                      </h3>
                      <span className="shrink-0 rounded-xl bg-white/10 px-2.5 py-1 font-mono text-[11px] font-medium text-white">
                        Always active
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A3A3A3]">
                      Required for core website delivery, security and remembering your
                      cookie consent choice.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-[#121212] p-3.5 sm:p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <h3
                          id="cookie-analytics-label"
                          className="font-display text-sm font-semibold text-white"
                        >
                          Analytics cookies
                        </h3>
                        <p className="mt-0.5 text-[11px] text-[#8A8A8A]">
                          {analyticsConfigured
                            ? draftAnalytics
                              ? 'Enabled (Google Analytics)'
                              : 'Optional, disabled'
                            : 'Optional, inactive until configured'}
                        </p>
                      </div>
                      <ToggleSwitch
                        id="cookie-analytics-switch"
                        labelId="cookie-analytics-label"
                        checked={draftAnalytics}
                        onChange={setDraftAnalytics}
                      />
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A3A3A3]">
                      Helps understand website traffic and aggregate performance through
                      Google Analytics only after you opt in.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-[#121212] p-3.5 sm:p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <h3
                          id="cookie-functional-label"
                          className="font-display text-sm font-semibold text-white"
                        >
                          Functional cookies
                        </h3>
                        <p className="mt-0.5 text-[11px] text-[#8A8A8A]">
                          {draftFunctional
                            ? 'Enabled (remembers preferences)'
                            : 'Optional, disabled'}
                        </p>
                      </div>
                      <ToggleSwitch
                        id="cookie-functional-switch"
                        labelId="cookie-functional-label"
                        checked={draftFunctional}
                        onChange={setDraftFunctional}
                      />
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A3A3A3]">
                      Remembers your preferred language and display theme across future
                      visits. Switching still works during your current visit without them.
                    </p>
                  </div>
                </div>

                <p className="mt-3 text-xs text-[#8A8A8A]">
                  Learn more in our{' '}
                  <a
                    href={ROUTE_PATHS['privacy-policy']}
                    onClick={(e) => handleLinkClick(e, 'privacy-policy')}
                    className="rounded-sm font-medium text-white underline decoration-white/30 underline-offset-4 transition-colors hover:text-[#CE5306] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    Privacy Policy
                  </a>{' '}
                  and{' '}
                  <a
                    href={ROUTE_PATHS['cookie-policy']}
                    onClick={(e) => handleLinkClick(e, 'cookie-policy')}
                    className="rounded-sm font-medium text-white underline decoration-white/30 underline-offset-4 transition-colors hover:text-[#CE5306] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    Cookie Policy
                  </a>
                  .
                </p>
                </div>

                <div className="shrink-0 flex flex-col gap-2 border-t border-white/10 bg-[#0A0A0A] px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-7 sm:py-4">
                  <button
                    type="button"
                    onClick={rejectOptional}
                    className="inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center whitespace-nowrap rounded-2xl border border-white/16 bg-[#141414] px-4 py-2 text-xs font-semibold text-white transition-colors duration-200 hover:border-white/30 hover:bg-[#1C1C1C] active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
                  >
                    Reject Optional Cookies
                  </button>
                  <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center">
                    <button
                      type="button"
                      onClick={() => savePreferences(draftAnalytics, draftFunctional)}
                      className="inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center whitespace-nowrap rounded-2xl border border-white/25 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition-colors duration-200 hover:bg-white/16 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto sm:px-4"
                    >
                      Save Preferences
                    </button>
                    <button
                      type="button"
                      onClick={acceptAll}
                      className="inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center whitespace-nowrap rounded-2xl bg-[#B84700] px-4 py-2 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#CE5306] active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto sm:px-5"
                    >
                      Accept All
                    </button>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
