import { useConsent } from '../context/ConsentContext';
import { AppRoute, ROUTE_PATHS } from '../lib/seo';
import { LegalPageLayout } from './LegalPageLayout';

interface PrivacyPolicyPageProps {
  onNavigateRoute: (route: AppRoute, sectionId?: string) => void;
}

export function PrivacyPolicyPage({ onNavigateRoute }: PrivacyPolicyPageProps) {
  const { analyticsConfigured } = useConsent();

  return (
    <LegalPageLayout
      activeRoute="privacy-policy"
      eyebrow="Legal & Data Protection"
      title="Privacy Policy"
      lastUpdated="December 7, 2026"
      summary="This Privacy Policy explains how personal information is handled on Michael Muriuki’s personal portfolio website in accordance with the Kenya Data Protection Act, 2019 and applicable regulations."
      onNavigateRoute={onNavigateRoute}
    >
      <section className="rounded-md bg-[var(--bg-secondary)] p-5 sm:p-7 space-y-3">
        <h2 className="font-display text-lg font-bold text-[var(--fg-primary)] sm:text-xl">
          Identity of Website Operator &amp; Privacy Contact
        </h2>
        <p className="text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
          This website (<span className="font-mono text-xs sm:text-sm text-[var(--fg-primary)]">https://michael-muriuki-portfolio.pages.dev/</span>)
          is a personal portfolio operated by <strong>Michael Muriuki</strong>, based in
          Nairobi, Kenya. It is an individual professional showcase and is not operated
          as an incorporated corporate entity.
        </p>
        <p className="text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
          For any privacy question, data access request, or complaint, contact:{' '}
          <a
            href="mailto:michaelmuriuki707@gmail.com"
            className="font-medium text-[var(--fg-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:opacity-75 break-all"
          >
            michaelmuriuki707@gmail.com
          </a>{' '}
          or via the direct telephone and WhatsApp contact details published on the
          portfolio (<span className="font-mono tabular-nums">+254 797 746 839</span>).
        </p>
      </section>

      <section className="space-y-4 border-b border-[var(--border-subtle)] pb-8">
        <h2 className="font-display text-lg font-bold text-[var(--fg-primary)] sm:text-xl">
          Types of Information Collected
        </h2>
        <p className="text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
          This portfolio is designed to keep personal data collection minimal.
          Depending on how you interact with the website, information falls into three
          categories:
        </p>
        <ul className="list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
          <li>
            <strong>Information you voluntarily provide:</strong> If you contact Michael
            Muriuki directly by email, phone, WhatsApp, or social platforms linked on the
            site, you provide your name, contact address or number and message content.
          </li>
          <li>
            <strong>Essential technical &amp; browser preference data:</strong> Core web
            delivery data processed transiently by the hosting provider (such as IP
            address, browser headers and requested URLs), plus two local preferences
            stored strictly in your own browser (<span className="font-mono text-xs text-[var(--fg-primary)]">mm_portfolio_language</span>{' '}
            and <span className="font-mono text-xs text-[var(--fg-primary)]">mm_portfolio_cookie_consent_v1</span>).
          </li>
          <li>
            <strong>
              Optional usage analytics (
              {analyticsConfigured ? 'consent-gated, off by default' : 'currently inactive'}
              ):
            </strong>{' '}
            Aggregate page-view and device interaction metrics via Google Analytics 4,
            which remain disabled by default and load only if{' '}
            {analyticsConfigured
              ? 'you grant explicit consent.'
              : 'configured and consented to.'}
          </li>
        </ul>
      </section>

      <section className="space-y-4 border-b border-[var(--border-subtle)] pb-8">
        <h2 className="font-display text-lg font-bold text-[var(--fg-primary)] sm:text-xl">
          Purpose &amp; Lawful Basis of Processing
        </h2>
        <p className="text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
          Under the <strong>Kenya Data Protection Act, 2019</strong> (including Section
          30 lawful bases for processing), any personal data is processed only where a
          valid basis applies:
        </p>
        <ul className="list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
          <li>
            <strong>Legitimate Interests:</strong> Delivering pages securely, defending
            against abuse or automated attacks, maintaining user-selected interface
            preferences and responding to professional inquiries you initiate.
          </li>
          <li>
            <strong>Consent:</strong> Loading optional analytics (Google Analytics 4)
            strictly after you affirmatively choose “Accept All” or enable optional
            analytics in Cookie Settings.
          </li>
          <li>
            <strong>Steps Prior to Entering a Contract or Collaboration:</strong>{' '}
            Evaluating or discussing software engineering, AI workflow, or research
            collaborations when you reach out directly.
          </li>
        </ul>
      </section>

      <section className="space-y-4 border-b border-[var(--border-subtle)] pb-8">
        <h2 className="font-display text-lg font-bold text-[var(--fg-primary)] sm:text-xl">
          Active Services vs. Optional &amp; Inactive Services
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-md bg-[var(--bg-secondary)] p-5 space-y-2">
            <p className="font-mono text-xs font-semibold text-[var(--fg-primary)] uppercase tracking-wider">
              Currently Active
            </p>
            <h3 className="font-display text-base font-bold text-[var(--fg-primary)]">
              Cloudflare Pages Hosting &amp; Edge Security
            </h3>
            <p className="text-xs leading-relaxed text-[var(--fg-secondary)] sm:text-sm">
              The static website is hosted on Cloudflare Pages. Cloudflare processes
              standard HTTP connection metadata (including IP address and security
              signals) at its edge network to serve content reliably and mitigate threats.
            </p>
          </div>

          <div className="rounded-md bg-[var(--bg-secondary)] p-5 space-y-2">
            <p className="font-mono text-xs font-semibold text-[var(--fg-primary)] uppercase tracking-wider">
              Currently Active
            </p>
            <h3 className="font-display text-base font-bold text-[var(--fg-primary)]">
              Media &amp; Font Delivery
            </h3>
            <p className="text-xs leading-relaxed text-[var(--fg-secondary)] sm:text-sm">
              Typography stylesheets load from Google Fonts (<span className="font-mono text-xs">fonts.googleapis.com</span>{' '}
              / <span className="font-mono text-xs">fonts.gstatic.com</span>) and the
              cinematic portfolio film is streamed from Cloudinary (<span className="font-mono text-xs">res.cloudinary.com</span>)
              when played or previewed.
            </p>
          </div>

          <div className="rounded-md bg-[var(--bg-secondary)] p-5 space-y-2">
            <p className="font-mono text-xs font-semibold text-[var(--fg-secondary)] uppercase tracking-wider">
              {analyticsConfigured
                ? 'Configured, Consent-Gated'
                : 'Prepared, Not Currently Active'}
            </p>
            <h3 className="font-display text-base font-bold text-[var(--fg-primary)]">
              Google Analytics 4
            </h3>
            <p className="text-xs leading-relaxed text-[var(--fg-secondary)] sm:text-sm">
              {analyticsConfigured
                ? 'Google Analytics 4 (G-33CWW8PTL0) is configured behind explicit visitor consent. It remains off by default and loads only after you select “Accept All” or enable Optional Analytics in Cookie Settings.'
                : 'Consent-gated integration is built using VITE_GA_MEASUREMENT_ID, which is not configured in this build. No Google Analytics script or tracking runs unless configured and consented to.'}
            </p>
          </div>

          <div className="rounded-md bg-[var(--bg-secondary)] p-5 space-y-2">
            <p className="font-mono text-xs font-semibold text-[var(--fg-primary)] uppercase tracking-wider">
              Active When Used
            </p>
            <h3 className="font-display text-base font-bold text-[var(--fg-primary)]">
              Portfolio AI Assistant (/api/chat)
            </h3>
            <p className="text-xs leading-relaxed text-[var(--fg-secondary)] sm:text-sm">
              If you open the optional “Ask AI” chat widget and send a question, your
              prompt text is transmitted through the server-side{' '}
              <span className="font-mono text-xs">/api/chat</span> endpoint to the Google
              Gemini API to generate a reply. Chat messages are kept in browser session
              memory only; avoid entering private, medical, or confidential records.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-4 border-b border-[var(--border-subtle)] pb-8">
        <h2 className="font-display text-lg font-bold text-[var(--fg-primary)] sm:text-xl">
          Third-Party Websites &amp; External Links
        </h2>
        <p className="text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
          This portfolio contains outbound links to external applications and platforms,
          including OpportunityBridge (<span className="font-mono text-xs sm:text-sm">theopportunitybridge.vercel.app</span>),
          Polypharm ADE (<span className="font-mono text-xs sm:text-sm">polypharm-ade.vercel.app</span>),
          Instagram, WhatsApp and GitHub. Once you navigate away from{' '}
          <span className="font-mono text-xs sm:text-sm">https://michael-muriuki-portfolio.pages.dev/</span>,
          those independent websites and services apply their own privacy policies and
          data practices.
        </p>
      </section>

      <section className="space-y-4 border-b border-[var(--border-subtle)] pb-8">
        <h2 className="font-display text-lg font-bold text-[var(--fg-primary)] sm:text-xl">
          Cookies &amp; Browser Storage
        </h2>
        <p className="text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
          Essential browser storage is used to remember your selected language and cookie
          consent preference. Optional analytics cookies remain off by default. For full
          technical details and preference controls, see our{' '}
          <a
            href={ROUTE_PATHS['cookie-policy']}
            onClick={(e) => {
              e.preventDefault();
              onNavigateRoute('cookie-policy');
            }}
            className="font-medium text-[var(--fg-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:opacity-75"
          >
            Cookie Policy
          </a>
          .
        </p>
      </section>

      <section className="space-y-4 border-b border-[var(--border-subtle)] pb-8">
        <h2 className="font-display text-lg font-bold text-[var(--fg-primary)] sm:text-xl">
          International Data Transfers
        </h2>
        <p className="text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
          Because Cloudflare’s global edge network, Cloudinary media hosting, Google
          Fonts and any consented Google Analytics infrastructure operate across data
          centres outside Kenya, technical connection metadata may be processed outside
          Kenya. Where applicable, such transfers are relied upon only for necessary
          website delivery or with your consent, subject to safeguards recognized under
          the Kenya Data Protection Act, 2019.
        </p>
      </section>

      <section className="space-y-4 border-b border-[var(--border-subtle)] pb-8">
        <h2 className="font-display text-lg font-bold text-[var(--fg-primary)] sm:text-xl">
          Data Retention &amp; Security Safeguards
        </h2>
        <p className="text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
          <strong>Data retention:</strong> Local browser preferences remain stored on
          your device until you change your settings or clear browser storage. Direct
          emails or WhatsApp messages you send are kept only for as long as reasonably
          necessary to respond to your inquiry or maintain ongoing professional
          communication, unless a longer period is required by law. Infrastructure edge
          logs are managed according to Cloudflare’s operational retention policies.
        </p>
        <p className="text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
          <strong>Security safeguards:</strong> The website enforces HTTPS/TLS encryption
          in transit, applies protective HTTP response headers (<span className="font-mono text-xs">X-Content-Type-Options</span>,{' '}
          <span className="font-mono text-xs">Referrer-Policy</span>) and isolates
          optional analytics behind explicit consent checks. No internet transmission can
          be guaranteed 100% immune to risk, so avoid sending sensitive clinical or
          confidential patient records through public contact channels.
        </p>
      </section>

      <section className="space-y-4 border-b border-[var(--border-subtle)] pb-8">
        <h2 className="font-display text-lg font-bold text-[var(--fg-primary)] sm:text-xl">
          Your Data Protection Rights &amp; How to Exercise Them
        </h2>
        <p className="text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
          Under Section 26 of the Kenya Data Protection Act, 2019, you have rights
          including the right to be informed of how your personal data is used, to access
          personal data held about you, to request correction of inaccurate data, to
          request deletion or erasure where applicable and to object to or restrict
          certain processing.
        </p>
        <ul className="list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
          <li>
            <strong>Access, correction, deletion, or objection:</strong> Send an email to{' '}
            <a
              href="mailto:michaelmuriuki707@gmail.com?subject=Privacy%20Request"
              className="font-medium text-[var(--fg-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:opacity-75"
            >
              michaelmuriuki707@gmail.com
            </a>{' '}
            describing your request so it can be verified and actioned promptly.
          </li>
          <li>
            <strong>Withdrawing analytics consent:</strong> You may withdraw optional
            analytics consent at any time using the <strong>Cookie Settings</strong>{' '}
            control in the website footer or on the{' '}
            <a
              href={ROUTE_PATHS['cookie-policy']}
              onClick={(e) => {
                e.preventDefault();
                onNavigateRoute('cookie-policy');
              }}
              className="font-medium text-[var(--fg-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:opacity-75"
            >
              Cookie Policy
            </a>{' '}
            page. Withdrawing consent does not affect the lawfulness of prior
            processing.
          </li>
          <li>
            <strong>Submitting a complaint:</strong> Please contact Michael Muriuki
            first at <span className="font-mono text-xs sm:text-sm">michaelmuriuki707@gmail.com</span>{' '}
            so any concern can be addressed directly. If you remain dissatisfied, you
            have the right to lodge a complaint with the{' '}
            <strong>Office of the Data Protection Commissioner (ODPC)</strong> in Kenya.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold text-[var(--fg-primary)] sm:text-xl">
          Updates to This Privacy Policy
        </h2>
        <p className="text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
          This Privacy Policy may be updated when new technical services, such as Google
          Analytics, are activated or when legal requirements change. Updates take effect
          when published on this page with a revised “Last updated” date.
        </p>
      </section>
    </LegalPageLayout>
  );
}
