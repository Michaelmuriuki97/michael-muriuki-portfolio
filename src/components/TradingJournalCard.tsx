import { ArrowUpRight, Check, Lock } from 'lucide-react';
import { useConsent } from '../context/ConsentContext';
import { TradingJournalShowcaseContent } from '../data/portfolio';
import { trackAnalyticsEvent } from '../lib/analytics';
import { TiltCard } from './TiltCard';

interface TradingJournalCardProps {
  journal: TradingJournalShowcaseContent;
}

export function TradingJournalCard({ journal }: TradingJournalCardProps) {
  const { analyticsConsent } = useConsent();
  const trackJournalClick = (surface: string) => {
    trackAnalyticsEvent(
      'project_outbound_click',
      { project_id: 'trading-financial-markets', surface },
      analyticsConsent,
    );
  };
  return (
    <TiltCard maxTiltDeg={2} className="trading-journal-reveal mt-10">
      <article className="spatial-glass-elevated relative overflow-hidden rounded-3xl p-6 sm:p-8 lg:p-10">
        {/* Top Burgundy-to-Violet Hairline Highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#9E1946]/85 via-[#8063B5]/55 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_18%,rgba(128,99,181,0.12)_0%,transparent_45%),radial-gradient(circle_at_12%_88%,rgba(74,7,31,0.22)_0%,transparent_48%)]"
        />

        <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Left Column: Editorial Details, Workflow Connection & Link */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <p className="text-xs font-medium tracking-[0.18em] text-[#8063B5] uppercase">
                {journal.eyebrow}
              </p>
              <span className="text-xs font-medium text-[#E7A2B8]">
                {journal.category}
              </span>
            </div>

            <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {journal.title}
            </h3>

            <p className="mt-3 text-base leading-relaxed text-[#D9D9E0]/90">
              {journal.description}
            </p>

            <p className="mt-3 text-sm leading-relaxed text-[#D9D9E0]/74">
              {journal.connectionNote}
            </p>

            {/* Technology Focus List (clean hairline rhythm, zero pill spam) */}
            <div className="mt-6">
              <p className="text-xs font-medium tracking-[0.16em] text-[#D9D9E0]/60 uppercase">
                {journal.focusLabel}
              </p>
              <ul className="mt-2.5 grid grid-cols-1 gap-x-6 border-t border-white/[0.08] sm:grid-cols-2">
                {journal.focusItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-center justify-between gap-3 border-b border-white/[0.07] py-2.5 text-sm text-white"
                  >
                    <span className="font-medium">{item}</span>
                    <Check
                      className="h-4 w-4 shrink-0 text-[#B79CED]"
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
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Clickable Faithful Visual Preview Inspired by PIP MINIMALIST */}
          <div className="lg:col-span-6">
            <a
              href={journal.previewUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackJournalClick('trading_preview_card')}
              aria-label={`${journal.title} — ${journal.ctaLabel} (${journal.previewBadge})`}
              className="group block rounded-2xl border border-white/14 bg-[#070711] p-3 transition-colors duration-200 hover:border-[#B79CED]/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B79CED] sm:p-4"
            >
              {/* Browser Frame Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="font-mono text-xs text-[#D9D9E0]/70 truncate">
                    trading-journal-kappa-six.vercel.app
                  </span>
                </div>
                <span className="text-xs text-[#B79CED]">
                  {journal.previewBadge}
                </span>
              </div>

              {/* Liquid Glass Preview Body Inspired by the Live App */}
              <div className="relative mt-3 overflow-hidden rounded-xl border border-white/10 bg-[#070711] p-4 sm:p-6">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-10 -top-10 h-44 w-44 rounded-full bg-[#7c3aed]/20 blur-2xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-12 right-0 h-40 w-40 rounded-full bg-[#4A071F]/28 blur-2xl"
                />

                {/* Top Portal Emblem & Title (Faithful to PIP MINIMALIST landing) */}
                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7c3aed] to-[#4f46e5] font-display text-base font-extrabold tracking-tight text-white shadow-[0_14px_34px_rgba(124,58,237,0.35)]">
                    PM
                  </div>

                  <p className="mt-3 font-mono text-[11px] tracking-[0.22em] text-[#a78bfa] uppercase">
                    {journal.previewPortalLabel}
                  </p>

                  <p className="mt-1.5 font-display text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                    {journal.previewHeadline}
                  </p>

                  <p className="mt-1 text-xs text-[#D9D9E0]/75">
                    {journal.previewTagline}
                  </p>
                </div>

                {/* Authentic Protected MT5 Workspace Schematic (Zero fabricated stats/balances) */}
                <div className="relative z-10 mt-5 grid grid-cols-1 gap-3 border-t border-white/10 pt-4 sm:grid-cols-5">
                  <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 sm:col-span-2">
                    <div className="flex items-center justify-between gap-2 border-b border-white/[0.07] pb-2">
                      <span className="font-mono text-[11px] text-[#D9D9E0]/70 uppercase">
                        MT5 Workspace
                      </span>
                      <Lock className="h-3.5 w-3.5 text-[#a78bfa]" aria-hidden="true" />
                    </div>
                    <ul className="mt-2 space-y-1.5">
                      {journal.previewModules.map((mod, idx) => (
                        <li
                          key={mod}
                          className={`flex items-center justify-between rounded-lg px-2 py-1 text-xs ${
                            idx === 0
                              ? 'bg-[#7c3aed]/20 text-white'
                              : 'text-[#D9D9E0]/72'
                          }`}
                        >
                          <span>{mod}</span>
                          <span className="font-mono text-[11px] text-[#a78bfa]/75">
                            —
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Schematic Equity/Journal Review Layout without invented numbers */}
                  <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.03] p-3 sm:col-span-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-white">
                        {journal.previewAccessNote}
                      </span>
                      <span className="font-mono text-[11px] text-[#D9D9E0]/55">
                        XAUUSD · FX
                      </span>
                    </div>

                    <svg
                      viewBox="0 0 260 66"
                      aria-hidden="true"
                      className="my-2.5 h-16 w-full"
                    >
                      <line x1="0" y1="16" x2="260" y2="16" stroke="rgba(255,255,255,0.06)" />
                      <line x1="0" y1="34" x2="260" y2="34" stroke="rgba(255,255,255,0.06)" />
                      <line x1="0" y1="52" x2="260" y2="52" stroke="rgba(255,255,255,0.06)" />
                      <path
                        d="M6 52 L42 46 L76 49 L114 35 L148 39 L188 22 L222 25 L254 12"
                        fill="none"
                        stroke="#a78bfa"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>

                    <div className="flex items-center justify-between border-t border-white/[0.07] pt-2 text-xs text-[#D9D9E0]/70">
                      <span>{journal.previewActionLabel}</span>
                      <span className="inline-flex items-center gap-1 font-medium text-white transition-transform duration-200 group-hover:translate-x-0.5">
                        {journal.ctaLabel}
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#a78bfa]" aria-hidden="true" />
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
