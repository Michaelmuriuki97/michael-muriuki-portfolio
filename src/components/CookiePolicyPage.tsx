import { SlidersHorizontal } from 'lucide-react';
import { useConsent } from '../context/ConsentContext';
import { AppRoute, ROUTE_PATHS } from '../lib/seo';
import { LegalPageLayout } from './LegalPageLayout';

interface CookiePolicyPageProps {
  onNavigateRoute: (route: AppRoute, sectionId?: string) => void;
}

export function CookiePolicyPage({ onNavigateRoute }: CookiePolicyPageProps) {
  const { consent, analyticsConsent, analyticsConfigured, openPreferences } = useConsent();

  const currentAnalyticsStatus = !analyticsConfigured
    ? 'Not yet active (Google Analytics measurement ID has not been configured)'
    : analyticsConsent
      ? 'Enabled (you consented to optional analytics)'
      : consent
        ? 'Disabled (you rejected optional analytics)'
        : 'Disabled by default (no consent granted)';

  return (
    <LegalPageLayout
      activeRoute="cookie-policy"
      eyebrow="Cookies & Browser Storage"
      title="Cookie Policy"
      lastUpdated="December 2, 2026"
      summary="This Cookie Policy explains what essential browser storage technologies this website uses today, how optional Google Analytics is prepared behind explicit consent, and how you can manage or withdraw preferences at any time."
      onNavigateRoute={onNavigateRoute}
    >
      <section className="spatial-glass-elevated rounded-2xl p-5 sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p className="text-xs font-medium tracking-[0.14em] text-[#8063B5] uppercase">
              Your Current Preference
            </p>
            <p className="text-sm font-semibold text-white sm:text-base">
              Optional Analytics: {currentAnalyticsStatus}
            </p>
          </div>
          <button
            type="button"
            onClick={openPreferences}
            className="inline-flex min-h-[44px] w-fit items-center gap-2 rounded-xl border border-[#8063B5]/55 bg-[#4A071F] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#660c2c] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8063B5]"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Manage Cookie Settings</span>
          </button>
        </div>
      </section>

      <section className="space-y-4 border-b border-white/10 pb-8">
        <h2 className="font-display text-lg font-bold text-white sm:text-xl">
          01. Essential Technologies Used for Operation &amp; Security
        </h2>
        <p className="text-sm leading-relaxed text-[#D9D9E0]/90 sm:text-base">
          Essential browser storage and network security technologies remain active so
          the website operates reliably and respects your chosen preferences:
        </p>

        <div className="overflow-x-auto rounded-2xl border border-white/12 bg-white/[0.02]">
          <table className="w-full min-w-[460px] text-left text-xs sm:text-sm">
            <thead className="border-b border-white/10 bg-white/[0.03] text-[#D9D9E0]/75">
              <tr>
                <th className="px-4 py-3 font-semibold">Storage / Mechanism</th>
                <th className="px-4 py-3 font-semibold">Category</th>
                <th className="px-4 py-3 font-semibold">Purpose</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.08] text-[#D9D9E0]/90">
              <tr>
                <td className="px-4 py-3 font-mono text-xs text-white">
                  mm_portfolio_language
                </td>
                <td className="px-4 py-3">Essential (Local Storage)</td>
                <td className="px-4 py-3">
                  Remembers your chosen interface language (EN, SW, FR, or ES).
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-mono text-xs text-white">
                  mm_portfolio_cookie_consent_v1
                </td>
                <td className="px-4 py-3">Essential (Local Storage)</td>
                <td className="px-4 py-3">
                  Records whether you accepted, rejected, or customized optional
                  analytics so your preference is respected across visits.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-mono text-xs text-white">
                  Cloudflare Network Delivery
                </td>
                <td className="px-4 py-3">Essential Security</td>
                <td className="px-4 py-3">
                  Provides static asset delivery, DDoS mitigation, and edge security
                  for <span className="font-mono text-xs">michael-muriuki-portfolio.pages.dev</span>.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4 border-b border-white/10 pb-8">
        <h2 className="font-display text-lg font-bold text-white sm:text-xl">
          02. Optional Analytics Cookies &amp; Google Analytics 4
        </h2>
        {analyticsConfigured ? (
          <p className="text-sm leading-relaxed text-[#D9D9E0]/90 sm:text-base">
            Google Analytics 4 is configured on this website strictly behind explicit
            visitor consent. Optional analytics cookies remain{' '}
            <strong>disabled by default</strong> and are not loaded unless you select{' '}
            <strong>Accept All</strong> or switch on <strong>Optional Analytics</strong>{' '}
            in Cookie Settings.
          </p>
        ) : (
          <p className="text-sm leading-relaxed text-[#D9D9E0]/90 sm:text-base">
            <strong>Important status notice:</strong> Google Analytics is{' '}
            <strong>not active</strong> in this build because the measurement identifier
            (<span className="font-mono text-xs">VITE_GA_MEASUREMENT_ID</span>) is not
            set here. No optional analytics cookies are set before configuration and
            explicit visitor consent.
          </p>
        )}
        <p className="text-sm leading-relaxed text-[#D9D9E0]/90 sm:text-base">
          When Google Analytics 4 is active and you grant consent, it uses identifiers
          such as <span className="font-mono text-xs">_ga</span> and{' '}
          <span className="font-mono text-xs">_ga_*</span> solely to measure aggregate
          page visits and device performance without advertising profiling.
        </p>
      </section>

      <section className="space-y-4 border-b border-white/10 pb-8">
        <h2 className="font-display text-lg font-bold text-white sm:text-xl">
          03. Managing Preferences &amp; Withdrawing Consent
        </h2>
        <ul className="list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-[#D9D9E0]/90 sm:text-base">
          <li>
            <strong>On-site controls:</strong> Click <strong>Manage Cookie Settings</strong>{' '}
            above or <strong>Cookie Settings</strong> in the website footer at any time
            to switch optional analytics on or off, or select <strong>Reject Optional</strong>.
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
        <h2 className="font-display text-lg font-bold text-white sm:text-xl">
          04. Third-Party Services &amp; Further Information
        </h2>
        <p className="text-sm leading-relaxed text-[#D9D9E0]/90 sm:text-base">
          Loading fonts from Google Fonts or streaming video from Cloudinary involves
          standard HTTP requests to those services. If you follow external links to
          OpportunityBridge, Polypharm ADE, Instagram, WhatsApp, or GitHub, those
          third-party destinations govern their own cookies independently.
        </p>
        <p className="text-sm leading-relaxed text-[#D9D9E0]/90 sm:text-base">
          See our{' '}
          <a
            href={ROUTE_PATHS['privacy-policy']}
            onClick={(e) => {
              e.preventDefault();
              onNavigateRoute('privacy-policy');
            }}
            className="font-medium text-white underline decoration-[#8063B5]/70 underline-offset-4 hover:text-[#B79CED]"
          >
            Privacy Policy
          </a>{' '}
          for full details on personal data handling, or email{' '}
          <a
            href="mailto:michaelmuriuki707@gmail.com"
            className="font-medium text-white underline decoration-[#8063B5]/70 underline-offset-4 hover:text-[#B79CED]"
          >
            michaelmuriuki707@gmail.com
          </a>
          .
        </p>
      </section>
    </LegalPageLayout>
  );
}
