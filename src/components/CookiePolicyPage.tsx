import { useConsent } from '../context/ConsentContext';
import { AppRoute, ROUTE_PATHS } from '../lib/seo';
import { LegalPageLayout } from './LegalPageLayout';

interface CookiePolicyPageProps {
  onNavigateRoute: (route: AppRoute, sectionId?: string) => void;
}

export function CookiePolicyPage({ onNavigateRoute }: CookiePolicyPageProps) {
  const {
    consent,
    analyticsConsent,
    functionalConsent,
    analyticsConfigured,
    openPreferences,
  } = useConsent();

  const currentAnalyticsStatus = !analyticsConfigured
    ? 'Not yet active (Google Analytics measurement ID has not been configured)'
    : analyticsConsent
      ? 'Enabled (you consented to optional analytics)'
      : consent
        ? 'Disabled (you rejected optional analytics)'
        : 'Disabled by default (no consent granted)';

  const currentFunctionalStatus = functionalConsent
    ? 'Enabled (language and theme preferences are remembered)'
    : consent
      ? 'Disabled (preferences apply only during this session)'
      : 'Disabled by default (no consent granted)';

  return (
    <LegalPageLayout
      activeRoute="cookie-policy"
      eyebrow="Cookies & Browser Storage"
      title="Cookie Policy"
      lastUpdated="December 7, 2026"
      summary="This Cookie Policy explains what essential browser storage technologies this website uses today, how optional Google Analytics is prepared behind explicit consent and how you can manage or withdraw preferences at any time."
      onNavigateRoute={onNavigateRoute}
    >
      <section className="rounded-md bg-[var(--bg-secondary)] p-5 sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p className="text-xs font-medium tracking-[0.14em] text-[var(--fg-secondary)] uppercase">
              Your Current Preference
            </p>
            <p className="text-sm font-semibold text-[var(--fg-primary)] sm:text-base">
              Optional Analytics: {currentAnalyticsStatus}
            </p>
            <p className="text-xs text-[var(--fg-secondary)] sm:text-sm">
              Functional Preferences: {currentFunctionalStatus}
            </p>
          </div>
          <button
            type="button"
            onClick={openPreferences}
            className="action-link action-primary w-fit text-xs tracking-[0.08em] uppercase whitespace-nowrap"
          >
            <span>Manage Cookie Settings</span>
          </button>
        </div>
      </section>

      <section className="space-y-4 border-b border-[var(--border-subtle)] pb-8">
        <h2 className="font-display text-lg font-bold text-[var(--fg-primary)] sm:text-xl">
          Essential Technologies Used for Operation &amp; Security
        </h2>
        <p className="text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
          Essential browser storage and network security technologies remain active so
          the website operates reliably and respects your chosen preferences:
        </p>

        <div className="overflow-x-auto border-y border-[var(--border-subtle)]">
          <table className="w-full min-w-[460px] text-left text-xs sm:text-sm">
            <thead className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--fg-secondary)]">
              <tr>
                <th className="px-4 py-3 font-semibold">Storage / Mechanism</th>
                <th className="px-4 py-3 font-semibold">Category</th>
                <th className="px-4 py-3 font-semibold">Purpose</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)] text-[var(--fg-secondary)]">
              <tr>
                <td className="px-4 py-3 font-mono text-xs text-[var(--fg-primary)]">
                  mm_portfolio_language
                </td>
                <td className="px-4 py-3">Essential (Local Storage)</td>
                <td className="px-4 py-3">
                  Remembers your chosen interface language (EN, SW, FR, or ES).
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-mono text-xs text-[var(--fg-primary)]">
                  mm_portfolio_cookie_consent_v1
                </td>
                <td className="px-4 py-3">Essential (Local Storage)</td>
                <td className="px-4 py-3">
                  Records whether you accepted, rejected, or customized optional
                  analytics so your preference is respected across visits.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-mono text-xs text-[var(--fg-primary)]">
                  Cloudflare Network Delivery
                </td>
                <td className="px-4 py-3">Essential Security</td>
                <td className="px-4 py-3">
                  Provides static asset delivery, DDoS mitigation and edge security
                  for <span className="font-mono text-xs">michael-muriuki-portfolio.pages.dev</span>.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4 border-b border-[var(--border-subtle)] pb-8">
        <h2 className="font-display text-lg font-bold text-[var(--fg-primary)] sm:text-xl">
          Optional Analytics Cookies &amp; Google Analytics 4
        </h2>
        {analyticsConfigured ? (
          <p className="text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
            Google Analytics 4 is configured on this website strictly behind explicit
            visitor consent. Optional analytics cookies remain{' '}
            <strong>disabled by default</strong> and are not loaded unless you select{' '}
            <strong>Accept All</strong> or switch on <strong>Optional Analytics</strong>{' '}
            in Cookie Settings.
          </p>
        ) : (
          <p className="text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
            <strong>Important status notice:</strong> Google Analytics is{' '}
            <strong>not active</strong> in this build because the measurement identifier
            (<span className="font-mono text-xs">VITE_GA_MEASUREMENT_ID</span>) is not
            set here. No optional analytics cookies are set before configuration and
            explicit visitor consent.
          </p>
        )}
        <p className="text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
          When Google Analytics 4 is active and you grant consent, it uses identifiers
          such as <span className="font-mono text-xs">_ga</span> and{' '}
          <span className="font-mono text-xs">_ga_*</span> solely to measure aggregate
          page visits and device performance without advertising profiling.
        </p>
      </section>

      <section className="space-y-4 border-b border-[var(--border-subtle)] pb-8">
        <h2 className="font-display text-lg font-bold text-[var(--fg-primary)] sm:text-xl">
          Managing Preferences &amp; Withdrawing Consent
        </h2>
        <ul className="list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
          <li>
            <strong>On-site controls:</strong> Select <strong>Manage Cookie Settings</strong>{' '}
            above or <strong>Cookie Settings</strong> in the website footer at any time
            to switch optional analytics on or off, or choose <strong>Reject Optional</strong>.
          </li>
          <li>
            <strong>Immediate withdrawal effect:</strong> Switching off or rejecting
            optional analytics immediately disables Google Analytics measurement signals
            for this site and clears any analytics cookies (<span className="font-mono text-xs">_ga</span>,{' '}
            <span className="font-mono text-xs">_gid</span>, <span className="font-mono text-xs">_gat</span>)
            on the domain.
          </li>
          <li>
            <strong>Browser controls:</strong> You can also clear or block site storage
            and cookies directly through your browser’s privacy settings.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold text-[var(--fg-primary)] sm:text-xl">
          Third-Party Services &amp; Further Information
        </h2>
        <p className="text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
          Loading fonts from Google Fonts or streaming video from Cloudinary involves
          standard HTTP requests to those services. If you follow external links to
          OpportunityBridge, Polypharm ADE, Instagram, WhatsApp, or GitHub, those
          third-party destinations govern their own cookies independently.
        </p>
        <p className="text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
          See our{' '}
          <a
            href={ROUTE_PATHS['privacy-policy']}
            onClick={(e) => {
              e.preventDefault();
              onNavigateRoute('privacy-policy');
            }}
            className="font-medium text-[var(--fg-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:opacity-75"
          >
            Privacy Policy
          </a>{' '}
          for full details on personal data handling, or email{' '}
          <a
            href="mailto:michaelmuriuki707@gmail.com"
            className="font-medium text-[var(--fg-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:opacity-75"
          >
            michaelmuriuki707@gmail.com
          </a>
          .
        </p>
      </section>
    </LegalPageLayout>
  );
}
