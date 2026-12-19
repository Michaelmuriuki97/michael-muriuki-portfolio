import { AppRoute, ROUTE_PATHS } from '../lib/seo';
import { LegalPageLayout } from './LegalPageLayout';

interface TermsPageProps {
  onNavigateRoute: (route: AppRoute, sectionId?: string) => void;
}

export function TermsPage({ onNavigateRoute }: TermsPageProps) {
  return (
    <LegalPageLayout
      activeRoute="terms-and-conditions"
      eyebrow="Legal & Usage Terms"
      title="Terms and Conditions"
      lastUpdated="December 2, 2026"
      summary="These Terms and Conditions govern your access to and use of Michael Muriuki’s personal portfolio website at https://michael-muriuki-portfolio.pages.dev/."
      onNavigateRoute={onNavigateRoute}
    >
      <section className="space-y-3 border-b border-[var(--border-subtle)] pb-8">
        <h2 className="font-display text-lg font-bold text-[var(--fg-primary)] sm:text-xl">
          Acceptance of Terms
        </h2>
        <p className="text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
          By accessing or browsing{' '}
          <span className="font-mono text-xs sm:text-sm text-[var(--fg-primary)]">https://michael-muriuki-portfolio.pages.dev/</span>,
          you agree to comply with these Terms and Conditions and applicable laws. If
          you do not agree with these terms, please discontinue use of the website.
        </p>
      </section>

      <section className="space-y-3 border-b border-[var(--border-subtle)] pb-8">
        <h2 className="font-display text-lg font-bold text-[var(--fg-primary)] sm:text-xl">
          Website Purpose &amp; Permitted Use
        </h2>
        <p className="text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
          This website is an informational personal portfolio showcasing Michael Muriuki’s
          work across software engineering, artificial intelligence and pharmaceutical
          sciences. You may view, browse and share public links to pages for personal,
          educational, recruitment, or prospective collaboration purposes.
        </p>
      </section>

      <section className="space-y-3 border-b border-[var(--border-subtle)] pb-8">
        <h2 className="font-display text-lg font-bold text-[var(--fg-primary)] sm:text-xl">
          Intellectual Property Rights
        </h2>
        <p className="text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
          Unless expressly stated otherwise, original copy, visual design, brand marks,
          photography, video presentations, custom SVG marks and original code samples
          displayed on this website belong to Michael Muriuki or are used with proper
          attribution and licensing. Third-party trademarks, framework names and logos
          remain the property of their respective owners.
        </p>
      </section>

      <section className="space-y-3 border-b border-[var(--border-subtle)] pb-8">
        <h2 className="font-display text-lg font-bold text-[var(--fg-primary)] sm:text-xl">
          Restrictions on Misuse &amp; Redistribution
        </h2>
        <ul className="list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
          <li>
            You may not copy, republish, sell, or claim authorship of original
            portfolio media, personal photography, branding, or text without prior
            written consent.
          </li>
          <li>
            You may not attempt unauthorized access, automated scraping that degrades
            service stability, denial-of-service attacks, or interference with website
            security controls.
          </li>
          <li>
            You may not misrepresent an endorsement, partnership, or clinical authority
            in Michael Muriuki’s name.
          </li>
        </ul>
      </section>

      <section className="space-y-3 border-b border-[var(--border-subtle)] pb-8">
        <h2 className="font-display text-lg font-bold text-[var(--fg-primary)] sm:text-xl">
          External Websites &amp; Third-Party Services
        </h2>
        <p className="text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
          Links to external projects (such as OpportunityBridge and Polypharm ADE) and
          third-party platforms (such as GitHub, Instagram, WhatsApp and media hosts)
          are provided for convenience and portfolio context. Michael Muriuki is not
          responsible for the ongoing availability, terms, or privacy practices of
          third-party platforms outside this domain.
        </p>
      </section>

      <section className="space-y-3 border-b border-[var(--border-subtle)] pb-8">
        <h2 className="font-display text-lg font-bold text-[var(--fg-primary)] sm:text-xl">
          Accuracy, Project Demonstrations &amp; Clinical Context
        </h2>
        <p className="text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
          Reasonable care is taken to keep portfolio summaries, project descriptions and
          technical write-ups accurate and current. However, software prototypes,
          architectural diagrams and clinical decision-support demonstrations (including
          Polypharm ADE) are presented solely as software and research showcases. They do
          not constitute licensed medical advice, clinical diagnosis, or prescribing
          guidance and must never replace qualified healthcare professional judgment.
        </p>
      </section>

      <section className="space-y-3 border-b border-[var(--border-subtle)] pb-8">
        <h2 className="font-display text-lg font-bold text-[var(--fg-primary)] sm:text-xl">
          Website Availability
        </h2>
        <p className="text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
          The website is provided on an “as available” basis. Uninterrupted, error-free
          uptime is not guaranteed. Pages or linked demonstrations may be updated,
          temporarily suspended, or retired without prior notice.
        </p>
      </section>

      <section className="space-y-3 border-b border-[var(--border-subtle)] pb-8">
        <h2 className="font-display text-lg font-bold text-[var(--fg-primary)] sm:text-xl">
          Limitation of Liability
        </h2>
        <p className="text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
          To the maximum extent permitted by applicable law, Michael Muriuki shall not
          be liable for indirect, incidental, or consequential losses arising out of
          your use of, or inability to access, this informational website or external
          links referenced herein. Nothing in these Terms excludes or limits any
          statutory rights, consumer protections, or liability that cannot lawfully be
          excluded under the laws of Kenya.
        </p>
      </section>

      <section className="space-y-3 border-b border-[var(--border-subtle)] pb-8">
        <h2 className="font-display text-lg font-bold text-[var(--fg-primary)] sm:text-xl">
          Changes to the Website &amp; These Terms
        </h2>
        <p className="text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
          Portfolio content and these Terms and Conditions may be revised from time to
          time. Continued use of the website after changes are published constitutes
          acceptance of the updated Terms. Related privacy practices are detailed in our{' '}
          <a
            href={ROUTE_PATHS['privacy-policy']}
            onClick={(e) => {
              e.preventDefault();
              onNavigateRoute('privacy-policy');
            }}
            className="font-medium text-[var(--fg-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:opacity-75"
          >
            Privacy Policy
          </a>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold text-[var(--fg-primary)] sm:text-xl">
          Governing Law &amp; Contact
        </h2>
        <p className="text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
          These Terms and Conditions are governed by and construed in accordance with
          the laws of the <strong>Republic of Kenya</strong>. Any disputes arising
          in connection with this website shall be subject to the jurisdiction of the
          competent courts of Kenya.
        </p>
        <p className="text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
          Questions regarding these Terms may be directed to{' '}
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
