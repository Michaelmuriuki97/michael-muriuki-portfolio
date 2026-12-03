import { useEffect, useRef, useState } from 'react';
import { ShieldCheck, SlidersHorizontal, X } from 'lucide-react';
import { useConsent } from '../context/ConsentContext';
import { AppRoute, ROUTE_PATHS } from '../lib/seo';

interface CookieConsentBannerProps {
  onNavigateRoute: (route: AppRoute) => void;
}

export function CookieConsentBanner({ onNavigateRoute }: CookieConsentBannerProps) {
  const {
    analyticsConsent,
    analyticsConfigured,
    bannerVisible,
    preferencesOpen,
    acceptAll,
    rejectOptional,
    savePreferences,
    openPreferences,
    closePreferences,
  } = useConsent();

  const [draftAnalytics, setDraftAnalytics] = useState(analyticsConsent);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (preferencesOpen) {
      setDraftAnalytics(analyticsConsent);
      window.setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 20);
    }
  }, [preferencesOpen, analyticsConsent]);

  useEffect(() => {
    if (!preferencesOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closePreferences();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [preferencesOpen, closePreferences]);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    route: AppRoute,
  ) => {
    event.preventDefault();
    closePreferences();
    onNavigateRoute(route);
  };

  return (
    <>
      {bannerVisible && !preferencesOpen && (
        <aside
          role="region"
          aria-label="Cookie consent and privacy preferences"
          className="pointer-events-none fixed inset-x-3 bottom-3 z-40 sm:inset-x-6 sm:bottom-5"
        >
          <div className="pointer-events-auto mx-auto max-w-5xl rounded-2xl border border-white/18 bg-[#121119]/96 p-3.5 shadow-[0_24px_60px_-14px_rgba(0,0,0,0.94)] backdrop-blur-md sm:p-5">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
              <div className="min-w-0 space-y-1">
                <div className="flex items-center gap-1.5 text-[13px] font-semibold tracking-[0.08em] text-[#B79CED] uppercase">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Privacy &amp; Cookie Preferences</span>
                </div>
                <p className="text-xs leading-relaxed text-[#D9D9E0]/90 sm:text-[15px]">
                  Essential storage keeps language and privacy settings working. Optional
                  analytics (Google Analytics
                  {analyticsConfigured ? '' : ', when configured'}) stays off unless you
                  accept.{' '}
                  <a
                    href={ROUTE_PATHS['privacy-policy']}
                    onClick={(e) => handleLinkClick(e, 'privacy-policy')}
                    className="font-medium text-white underline decoration-[#8063B5]/70 underline-offset-4 hover:text-[#B79CED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8063B5] rounded"
                  >
                    Privacy Policy
                  </a>{' '}
                  and{' '}
                  <a
                    href={ROUTE_PATHS['cookie-policy']}
                    onClick={(e) => handleLinkClick(e, 'cookie-policy')}
                    className="font-medium text-white underline decoration-[#8063B5]/70 underline-offset-4 hover:text-[#B79CED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8063B5] rounded"
                  >
                    Cookie Policy
                  </a>
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:justify-end shrink-0">
                <button
                  type="button"
                  onClick={rejectOptional}
                  className="btn-base min-h-[44px] bg-white/[0.12] px-4 py-2 text-xs text-white hover:bg-white/[0.19] active:scale-[0.985]"
                >
                  Reject Optional
                </button>
                <button
                  type="button"
                  onClick={acceptAll}
                  className="btn-base btn-primary min-h-[44px] px-4 py-2 text-xs"
                >
                  Accept All
                </button>
                <button
                  type="button"
                  onClick={openPreferences}
                  className="btn-base btn-secondary col-span-2 min-h-[44px] px-4 py-2 text-xs font-medium sm:col-span-1 sm:order-first"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Manage Preferences</span>
                </button>
              </div>
            </div>
          </div>
        </aside>
      )}

      {preferencesOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-3 backdrop-blur-sm sm:items-center sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              closePreferences();
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cookie-prefs-title"
            className="spatial-glass-elevated w-full max-w-xl max-h-[90dvh] overflow-y-auto rounded-3xl border border-white/18 bg-[#121119] p-5 shadow-[0_32px_90px_-15px_rgba(0,0,0,0.95)] sm:p-7"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <p className="text-[13px] font-medium tracking-[0.16em] text-[#8063B5] uppercase">
                  Privacy Controls
                </p>
                <h2
                  id="cookie-prefs-title"
                  className="mt-1 font-display text-xl font-bold text-white sm:text-2xl"
                >
                  Cookie &amp; Storage Settings
                </h2>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closePreferences}
                aria-label="Close cookie settings"
                className="btn-base btn-secondary h-11 w-11 p-0"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <div className="rounded-2xl border border-white/12 bg-white/[0.03] p-4">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-sm font-semibold text-white sm:text-base">
                    Essential Storage &amp; Security
                  </h3>
                  <span className="font-mono text-[13px] font-medium text-emerald-300 shrink-0">
                    Always Active
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#D9D9E0]/85 sm:text-sm">
                  Required for core site delivery and network protection (Cloudflare),
                  remembering your selected language, and saving your cookie consent
                  preference in browser local storage.
                </p>
              </div>

              <div className="rounded-2xl border border-white/12 bg-white/[0.03] p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <h3
                      id="analytics-toggle-label"
                      className="font-display text-sm font-semibold text-white sm:text-base"
                    >
                      Optional Analytics (Google Analytics)
                    </h3>
                    <p className="mt-0.5 text-[13px] text-[#B79CED]">
                      {analyticsConfigured
                        ? draftAnalytics
                          ? 'Enabled by your choice'
                          : 'Disabled until you opt in'
                        : 'Prepared in code, not currently configured'}
                    </p>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={draftAnalytics}
                    aria-labelledby="analytics-toggle-label"
                    onClick={() => setDraftAnalytics((prev) => !prev)}
                    className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full transition-colors before:absolute before:-inset-2 before:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B79CED] focus-visible:ring-offset-2 focus-visible:ring-offset-[#121119] ${
                      draftAnalytics
                        ? 'bg-[#4A071F]'
                        : 'bg-white/16 hover:bg-white/24'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`inline-block h-5 w-5 rounded-full bg-white transition-transform ${
                        draftAnalytics ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#D9D9E0]/85 sm:text-sm">
                  Helps understand aggregate page visits and device performance without
                  advertising profiling. Google Analytics never loads before your explicit
                  consent and remains inactive while no measurement ID is configured.
                </p>
              </div>
            </div>

            <p className="mt-4 text-xs text-[#D9D9E0]/75">
              Read full details in our{' '}
              <a
                href={ROUTE_PATHS['privacy-policy']}
                onClick={(e) => handleLinkClick(e, 'privacy-policy')}
                className="text-white underline decoration-[#8063B5]/70 underline-offset-4 hover:text-[#B79CED]"
              >
                Privacy Policy
              </a>{' '}
              and{' '}
              <a
                href={ROUTE_PATHS['cookie-policy']}
                onClick={(e) => handleLinkClick(e, 'cookie-policy')}
                className="text-white underline decoration-[#8063B5]/70 underline-offset-4 hover:text-[#B79CED]"
              >
                Cookie Policy
              </a>
              .
            </p>

            <div className="mt-6 grid grid-cols-1 gap-2.5 border-t border-white/10 pt-5 sm:flex sm:flex-wrap sm:items-center sm:justify-end">
              <button
                type="button"
                onClick={rejectOptional}
                className="btn-base min-h-[44px] bg-white/[0.12] px-4 py-2 text-xs text-white hover:bg-white/[0.19] active:scale-[0.985]"
              >
                Reject Optional
              </button>
              <button
                type="button"
                onClick={() => savePreferences(draftAnalytics)}
                className="btn-base btn-secondary min-h-[44px] bg-[#241E33] px-4 py-2 text-xs text-white hover:bg-[#312945]"
              >
                Save Preferences
              </button>
              <button
                type="button"
                onClick={acceptAll}
                className="btn-base btn-primary min-h-[44px] px-5 py-2 text-xs"
              >
                Accept All
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
