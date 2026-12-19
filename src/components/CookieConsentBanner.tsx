import { useEffect, useRef, useState } from 'react';
import { ShieldCheck, X } from 'lucide-react';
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
          className="font-system pointer-events-none fixed inset-x-3 bottom-3 z-40 sm:inset-x-6 sm:bottom-5"
        >
          <div className="pointer-events-auto mx-auto max-w-5xl rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 shadow-[0_24px_60px_-14px_rgba(0,0,0,0.9)] sm:p-5">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
              <div className="min-w-0 space-y-1">
                <div className="flex items-center gap-1.5 text-[12px] font-semibold tracking-[0.1em] text-[var(--fg-primary)] uppercase">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Privacy &amp; Cookie Preferences</span>
                </div>
                <p className="text-xs leading-relaxed text-[var(--fg-secondary)] sm:text-[14px]">
                  Essential storage keeps language and privacy settings working. Optional
                  analytics (Google Analytics
                  {analyticsConfigured ? '' : ', when configured'}) stays off unless you
                  accept.{' '}
                  <a
                    href={ROUTE_PATHS['privacy-policy']}
                    onClick={(e) => handleLinkClick(e, 'privacy-policy')}
                    className="rounded-sm font-medium text-[var(--fg-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:opacity-75 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--fg-primary)]"
                  >
                    Privacy Policy
                  </a>{' '}
                  and{' '}
                  <a
                    href={ROUTE_PATHS['cookie-policy']}
                    onClick={(e) => handleLinkClick(e, 'cookie-policy')}
                    className="rounded-sm font-medium text-[var(--fg-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:opacity-75 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--fg-primary)]"
                  >
                    Cookie Policy
                  </a>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:justify-end shrink-0">
                <button
                  type="button"
                  onClick={openPreferences}
                  className="action-link action-subtle text-xs font-medium text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
                >
                  <span>Manage Preferences</span>
                </button>
                <button
                  type="button"
                  onClick={rejectOptional}
                  className="action-link action-secondary text-xs font-semibold"
                >
                  Reject Optional
                </button>
                <button
                  type="button"
                  onClick={acceptAll}
                  className="action-link action-primary text-xs tracking-[0.06em] uppercase"
                >
                  Accept All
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
            className="w-full max-w-xl max-h-[90dvh] overflow-y-auto rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 shadow-[0_32px_90px_-15px_rgba(0,0,0,0.95)] sm:p-7"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
              <div>
                <p className="text-[12px] font-medium tracking-[0.16em] text-[var(--fg-muted)] uppercase">
                  Privacy Controls
                </p>
                <h2
                  id="cookie-prefs-title"
                  className="mt-1 font-display text-xl font-bold text-[var(--fg-primary)] sm:text-2xl"
                >
                  Cookie &amp; Storage Settings
                </h2>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closePreferences}
                aria-label="Close cookie settings"
                className="action-icon"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <div className="rounded-md bg-[var(--bg-elevated)] p-4">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-sm font-semibold text-[var(--fg-primary)] sm:text-base">
                    Essential Storage &amp; Security
                  </h3>
                  <span className="font-mono text-[12px] font-medium text-[var(--fg-secondary)] shrink-0">
                    Always Active
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--fg-secondary)] sm:text-sm">
                  Required for core site delivery and network protection (Cloudflare),
                  remembering your selected language and saving your cookie consent
                  preference in browser local storage.
                </p>
              </div>

              <div className="rounded-md bg-[var(--bg-elevated)] p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <h3
                      id="analytics-toggle-label"
                      className="font-display text-sm font-semibold text-[var(--fg-primary)] sm:text-base"
                    >
                      Optional Analytics (Google Analytics)
                    </h3>
                    <p className="mt-0.5 text-[12px] text-[var(--fg-secondary)]">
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
                    className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full transition-colors before:absolute before:-inset-2 before:content-[''] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--fg-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-elevated)] ${
                      draftAnalytics
                        ? 'bg-[var(--fg-primary)]'
                        : 'bg-[var(--border-strong)] hover:bg-[var(--border-strong)]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`inline-block h-5 w-5 rounded-full transition-transform ${
                        draftAnalytics
                          ? 'translate-x-6 bg-[var(--bg-primary)]'
                          : 'translate-x-1 bg-[var(--fg-primary)]'
                      }`}
                    />
                  </button>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[var(--fg-secondary)] sm:text-sm">
                  Helps understand aggregate page visits and device performance without
                  advertising profiling. Google Analytics never loads before your explicit
                  consent and remains inactive while no measurement ID is configured.
                </p>
              </div>
            </div>

            <p className="mt-4 text-xs text-[var(--fg-muted)]">
              Read full details in our{' '}
              <a
                href={ROUTE_PATHS['privacy-policy']}
                onClick={(e) => handleLinkClick(e, 'privacy-policy')}
                className="text-[var(--fg-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:opacity-75"
              >
                Privacy Policy
              </a>{' '}
              and{' '}
              <a
                href={ROUTE_PATHS['cookie-policy']}
                onClick={(e) => handleLinkClick(e, 'cookie-policy')}
                className="text-[var(--fg-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:opacity-75"
              >
                Cookie Policy
              </a>
              .
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-x-6 gap-y-2 border-t border-[var(--border-subtle)] pt-5">
              <button
                type="button"
                onClick={rejectOptional}
                className="action-link action-secondary text-xs font-semibold"
              >
                Reject Optional
              </button>
              <button
                type="button"
                onClick={() => savePreferences(draftAnalytics)}
                className="action-link action-secondary text-xs font-semibold text-[var(--fg-primary)]"
              >
                Save Preferences
              </button>
              <button
                type="button"
                onClick={acceptAll}
                className="action-link action-primary text-xs tracking-[0.06em] uppercase"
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
