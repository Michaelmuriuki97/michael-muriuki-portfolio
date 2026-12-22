import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ShieldCheck, SlidersHorizontal, X } from 'lucide-react';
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
      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
        checked ? 'bg-[#B84700]' : 'bg-white/20 hover:bg-white/30'
      }`}
    >
      <span
        aria-hidden="true"
        className={`inline-block h-4.5 w-4.5 rounded-full bg-white transition-transform duration-200 ${
          checked ? 'translate-x-5.5' : 'translate-x-1'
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

  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const isVisible = bannerVisible || preferencesOpen;

  useEffect(() => {
    if (preferencesOpen) {
      setDraftAnalytics(analyticsConsent);
      setDraftFunctional(functionalConsent);
    }
  }, [preferencesOpen, analyticsConsent, functionalConsent]);

  useEffect(() => {
    if (!preferencesOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closePreferences();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [preferencesOpen, closePreferences]);

  // Publish the live bottom banner height so floating controls (such as the AI launcher)
  // sit cleanly above it across all screen sizes without overlapping.
  useEffect(() => {
    const root = document.documentElement;
    if (!isVisible) {
      root.style.setProperty('--cookie-banner-offset', '0px');
      return;
    }

    const updateOffset = () => {
      const el = wrapperRef.current;
      if (!el) return;
      root.style.setProperty('--cookie-banner-offset', `${Math.ceil(el.offsetHeight)}px`);
    };

    updateOffset();
    const rafId = window.requestAnimationFrame(updateOffset);

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && wrapperRef.current) {
      observer = new ResizeObserver(updateOffset);
      observer.observe(wrapperRef.current);
    }
    window.addEventListener('resize', updateOffset);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer?.disconnect();
      window.removeEventListener('resize', updateOffset);
      root.style.setProperty('--cookie-banner-offset', '0px');
    };
  }, [isVisible, preferencesOpen]);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    route: AppRoute,
  ) => {
    event.preventDefault();
    if (preferencesOpen) {
      closePreferences();
    }
    onNavigateRoute(route);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.aside
          ref={wrapperRef}
          key="bottom-cookie-banner"
          role="region"
          aria-label="Cookie notice and privacy settings"
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 36 }}
          animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 28 }}
          transition={{ duration: reducedMotion ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="font-system pointer-events-none fixed inset-x-0 bottom-0 z-50 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-5 sm:pb-5"
        >
          <div className="pointer-events-auto mx-auto w-full max-w-6xl overflow-hidden rounded-2xl border border-white/18 bg-[#000000] text-white sm:rounded-3xl">
            <div aria-hidden="true" className="h-[3px] w-full bg-[#B84700]" />

            {!preferencesOpen ? (
              <div className="flex flex-col gap-3 p-3.5 sm:gap-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:px-7 lg:py-5">
                <div className="flex min-w-0 items-start gap-3 sm:gap-3.5">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#B84700]/18 text-[#B84700] sm:h-10 sm:w-10 sm:rounded-2xl">
                    <ShieldCheck className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 space-y-1">
                    <h2 className="font-display text-[15px] font-bold tracking-tight text-white sm:text-lg">
                      Your Privacy Matters
                    </h2>
                    <p className="max-w-2xl text-xs leading-snug text-[#D4D4D4] sm:text-sm sm:leading-relaxed">
                      We use cookies to improve your browsing experience, understand
                      website traffic and maintain essential website functionality.
                    </p>
                    <p className="text-[11px] leading-snug text-[#8A8A8A] sm:text-xs">
                      <a
                        href={ROUTE_PATHS['privacy-policy']}
                        onClick={(e) => handleLinkClick(e, 'privacy-policy')}
                        className="rounded-sm font-medium text-[#D4D4D4] underline decoration-white/30 underline-offset-4 transition-colors hover:text-[#CE5306] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                      >
                        Privacy Policy
                      </a>{' '}
                      and{' '}
                      <a
                        href={ROUTE_PATHS['cookie-policy']}
                        onClick={(e) => handleLinkClick(e, 'cookie-policy')}
                        className="rounded-sm font-medium text-[#D4D4D4] underline decoration-white/30 underline-offset-4 transition-colors hover:text-[#CE5306] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                      >
                        Cookie Policy
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-2 lg:gap-2.5">
                  <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center sm:gap-2">
                    <button
                      type="button"
                      onClick={acceptAll}
                      className="inline-flex min-h-[38px] w-full cursor-pointer items-center justify-center whitespace-nowrap rounded-2xl bg-[#B84700] px-4 py-2 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#CE5306] active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:min-h-[42px] sm:w-auto sm:px-5 sm:py-2.5 sm:text-sm"
                    >
                      Accept All
                    </button>
                    <button
                      type="button"
                      onClick={rejectOptional}
                      className="inline-flex min-h-[38px] w-full cursor-pointer items-center justify-center whitespace-nowrap rounded-2xl border border-white/22 bg-[#141414] px-4 py-2 text-xs font-semibold text-white transition-colors duration-200 hover:border-white/38 hover:bg-[#1E1E1E] active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:min-h-[42px] sm:w-auto sm:px-5 sm:py-2.5 sm:text-sm"
                    >
                      Reject Optional
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={openPreferences}
                    className="inline-flex min-h-[36px] w-full cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-2xl border border-white/12 bg-transparent px-4 py-1.5 text-xs font-medium text-[#D4D4D4] transition-colors duration-200 hover:border-white/25 hover:bg-white/8 hover:text-white active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:min-h-[42px] sm:w-auto sm:py-2 sm:text-sm"
                  >
                    <SlidersHorizontal className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Cookie Settings</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex max-h-[75dvh] flex-col">
                <div className="flex shrink-0 items-center justify-between gap-4 border-b border-white/12 px-4 py-3.5 sm:px-6 sm:py-4">
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold tracking-[0.14em] text-[#B84700] uppercase">
                      Cookie Settings
                    </p>
                    <h2 className="mt-0.5 font-display text-base font-bold tracking-tight text-white sm:text-lg">
                      Manage Your Privacy Preferences
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={closePreferences}
                    aria-label="Close cookie settings"
                    className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-[#141414] text-white transition-colors duration-200 hover:border-white/30 hover:bg-[#1E1E1E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="min-h-0 flex-1 overflow-y-auto px-4 py-3.5 sm:px-6 sm:py-4">
                  <div className="grid grid-cols-1 gap-2.5 lg:grid-cols-3 lg:gap-3">
                    <div className="rounded-2xl border border-white/12 bg-[#0D0D0D] p-3.5">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="font-display text-sm font-semibold text-white">
                          Essential cookies
                        </h3>
                        <span className="shrink-0 rounded-lg bg-white/12 px-2 py-0.5 font-mono text-[10px] font-medium text-white uppercase">
                          Always active
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#A3A3A3]">
                        Required for core website delivery, security and remembering your
                        cookie preferences.
                      </p>
                    </div>

                    <div className="rounded-2xl border border-white/12 bg-[#0D0D0D] p-3.5">
                      <div className="flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <h3
                            id="banner-analytics-label"
                            className="font-display text-sm font-semibold text-white"
                          >
                            Analytics cookies
                          </h3>
                          <p className="text-[11px] text-[#8A8A8A]">
                            {analyticsConfigured
                              ? draftAnalytics
                                ? 'Enabled (Google Analytics)'
                                : 'Optional, disabled'
                              : 'Optional, inactive until configured'}
                          </p>
                        </div>
                        <ToggleSwitch
                          id="banner-analytics-switch"
                          labelId="banner-analytics-label"
                          checked={draftAnalytics}
                          onChange={setDraftAnalytics}
                        />
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#A3A3A3]">
                        Helps understand website traffic through Google Analytics only
                        after you opt in.
                      </p>
                    </div>

                    <div className="rounded-2xl border border-white/12 bg-[#0D0D0D] p-3.5">
                      <div className="flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <h3
                            id="banner-functional-label"
                            className="font-display text-sm font-semibold text-white"
                          >
                            Functional cookies
                          </h3>
                          <p className="text-[11px] text-[#8A8A8A]">
                            {draftFunctional
                              ? 'Enabled (remembers choices)'
                              : 'Optional, disabled'}
                          </p>
                        </div>
                        <ToggleSwitch
                          id="banner-functional-switch"
                          labelId="banner-functional-label"
                          checked={draftFunctional}
                          onChange={setDraftFunctional}
                        />
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#A3A3A3]">
                        Remembers your language and display theme across future visits.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex shrink-0 flex-col gap-2.5 border-t border-white/12 bg-[#000000] px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-3.5">
                  <p className="text-[11px] text-[#8A8A8A] sm:text-xs">
                    {consent
                      ? 'Your previous preference remains active until you save a change.'
                      : 'Optional cookies stay disabled until you choose.'}{' '}
                    <a
                      href={ROUTE_PATHS['cookie-policy']}
                      onClick={(e) => handleLinkClick(e, 'cookie-policy')}
                      className="font-medium text-[#D4D4D4] underline decoration-white/30 underline-offset-4 hover:text-[#CE5306] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      Cookie Policy
                    </a>
                  </p>

                  <div className="grid grid-cols-3 gap-2 sm:flex sm:items-center sm:gap-2">
                    <button
                      type="button"
                      onClick={rejectOptional}
                      className="inline-flex min-h-[40px] cursor-pointer items-center justify-center whitespace-nowrap rounded-2xl border border-white/20 bg-[#141414] px-2.5 py-2 text-[11px] font-semibold text-white transition-colors duration-200 hover:border-white/35 hover:bg-[#1E1E1E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-4 sm:text-xs"
                    >
                      Reject Optional
                    </button>
                    <button
                      type="button"
                      onClick={() => savePreferences(draftAnalytics, draftFunctional)}
                      className="inline-flex min-h-[40px] cursor-pointer items-center justify-center whitespace-nowrap rounded-2xl border border-white/28 bg-white/12 px-2.5 py-2 text-[11px] font-semibold text-white transition-colors duration-200 hover:bg-white/18 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-4 sm:text-xs"
                    >
                      Save Choices
                    </button>
                    <button
                      type="button"
                      onClick={acceptAll}
                      className="inline-flex min-h-[40px] cursor-pointer items-center justify-center whitespace-nowrap rounded-2xl bg-[#B84700] px-2.5 py-2 text-[11px] font-semibold text-white transition-colors duration-200 hover:bg-[#CE5306] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-5 sm:text-xs"
                    >
                      Accept All
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
