import { Check, Lock } from 'lucide-react';
import { useConsent } from '../context/ConsentContext';
import { useTheme } from '../context/ThemeContext';
import { TradingJournalShowcaseContent } from '../data/portfolio';
import { trackAnalyticsEvent } from '../lib/analytics';
import { TiltCard } from './TiltCard';

interface TradingJournalCardProps {
  journal: TradingJournalShowcaseContent;
}

export function TradingJournalCard({ journal }: TradingJournalCardProps) {
  const { analyticsConsent } = useConsent();
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const gridStroke = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)';
  const curveStroke = isDark ? '#FFFFFF' : '#000000';
  const trackJournalClick = (surface: string) => {
    trackAnalyticsEvent(
      'project_outbound_click',
      { project_id: 'trading-financial-markets', surface },
      analyticsConsent,
    );
  };
  return (
    <TiltCard maxTiltDeg={2} className="trading-journal-reveal mt-10">
      <article className="relative overflow-hidden rounded-lg bg-[var(--bg-secondary)] p-6 sm:p-8 lg:p-10">
        <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Left Column: Editorial Details, Workflow Connection & Link */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <p className="text-xs font-medium tracking-[0.18em] text-[var(--fg-secondary)] uppercase">
                {journal.eyebrow}
              </p>
              <span className="text-xs font-medium text-[var(--fg-muted)]">
                {journal.category}
              </span>
            </div>

            <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-3xl">
              {journal.title}
            </h3>

            <p className="mt-3 text-base leading-relaxed text-[var(--fg-secondary)]">
              {journal.description}
            </p>

            <p className="mt-3 text-sm leading-relaxed text-[var(--fg-muted)]">
              {journal.connectionNote}
            </p>

            {/* Technology Focus List */}
            <div className="mt-6">
              <p className="text-xs font-medium tracking-[0.16em] text-[var(--fg-muted)] uppercase">
                {journal.focusLabel}
              </p>
              <ul className="mt-2.5 grid grid-cols-1 gap-x-6 border-t border-[var(--border-subtle)] sm:grid-cols-2">
                {journal.focusItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] py-2.5 text-sm text-[var(--fg-primary)]"
                  >
                    <span className="font-medium">{item}</span>
                    <Check
                      className="h-4 w-4 shrink-0 text-[var(--fg-secondary)]"
                      aria-hidden="true"
                    />
                  </li>
                ))}
              </ul>
            </div>

            {/* Minimalist Primary Link */}
            <div className="mt-7 flex flex-wrap items-center gap-6">
              <a
                href={journal.previewUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackJournalClick('trading_cta')}
                className="action-link action-primary text-xs tracking-[0.08em] uppercase"
              >
                <span>{journal.ctaLabel}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Monochrome Visual Preview Inspired by PIP MINIMALIST */}
          <div className="lg:col-span-6">
            <a
              href={journal.previewUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackJournalClick('trading_preview_card')}
              className="group block rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4 transition-colors duration-200 hover:border-[var(--border-strong)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--fg-primary)] sm:p-5"
            >
              {/* Browser Frame Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2.5">
                <span className="font-mono text-xs text-[var(--fg-muted)] truncate">
                  trading-journal-kappa-six.vercel.app
                </span>
                <span className="text-xs text-[var(--fg-secondary)]">
                  {journal.previewBadge}
                </span>
              </div>

              {/* Monochrome Preview Body */}
              <div className="relative mt-4 overflow-hidden rounded-md bg-[var(--bg-secondary)] p-4 sm:p-6">
                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-md bg-[var(--fg-primary)] font-display text-base font-extrabold tracking-tight text-[var(--bg-primary)]">
                    PM
                  </div>

                  <p className="mt-3 font-mono text-[11px] tracking-[0.22em] text-[var(--fg-secondary)] uppercase">
                    {journal.previewPortalLabel}
                  </p>

                  <p className="mt-1.5 font-display text-xl font-extrabold tracking-tight text-[var(--fg-primary)] sm:text-2xl">
                    {journal.previewHeadline}
                  </p>

                  <p className="mt-1 text-xs text-[var(--fg-muted)]">
                    {journal.previewTagline}
                  </p>
                </div>

                {/* Protected MT5 Workspace Schematic */}
                <div className="relative z-10 mt-5 grid grid-cols-1 gap-3 border-t border-[var(--border-subtle)] pt-4 sm:grid-cols-5">
                  <div className="rounded-sm bg-[var(--bg-elevated)] p-3 sm:col-span-2">
                    <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2">
                      <span className="font-mono text-[11px] text-[var(--fg-muted)] uppercase">
                        MT5 Workspace
                      </span>
                      <Lock className="h-3.5 w-3.5 text-[var(--fg-secondary)]" aria-hidden="true" />
                    </div>
                    <ul className="mt-2 space-y-1.5">
                      {journal.previewModules.map((mod, idx) => (
                        <li
                          key={mod}
                          className={`flex items-center justify-between rounded-sm px-2 py-1 text-xs ${
                            idx === 0
                              ? 'bg-[var(--border-subtle)] text-[var(--fg-primary)]'
                              : 'text-[var(--fg-muted)]'
                          }`}
                        >
                          <span>{mod}</span>
                          <span className="font-mono text-[11px] text-[var(--fg-muted)]">
                            —
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col justify-between rounded-sm bg-[var(--bg-elevated)] p-3 sm:col-span-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-[var(--fg-primary)]">
                        {journal.previewAccessNote}
                      </span>
                      <span className="font-mono text-[11px] text-[var(--fg-muted)]">
                        XAUUSD · FX
                      </span>
                    </div>

                    <svg
                      viewBox="0 0 260 66"
                      aria-hidden="true"
                      className="my-2.5 h-16 w-full"
                    >
                      <line x1="0" y1="16" x2="260" y2="16" stroke={gridStroke} />
                      <line x1="0" y1="34" x2="260" y2="34" stroke={gridStroke} />
                      <line x1="0" y1="52" x2="260" y2="52" stroke={gridStroke} />
                      <path
                        d="M6 52 L42 46 L76 49 L114 35 L148 39 L188 22 L222 25 L254 12"
                        fill="none"
                        stroke={curveStroke}
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>

                    <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-2 text-xs text-[var(--fg-muted)]">
                      <span>{journal.previewActionLabel}</span>
                      <span className="font-medium text-[var(--fg-primary)] transition-opacity group-hover:opacity-75">
                        {journal.ctaLabel}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </a>
          </div>
        </div>
      </article>
    </TiltCard>
  );
}
