import { useEffect, useRef, useState } from 'react';
import {
  CandlestickChart,
  Check,
  Globe2,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { TradingFocusPillar } from '../data/portfolio';
import { usePortfolioContent } from '../hooks/usePortfolioContent';
import { useSpatialMotion } from '../hooks/useSpatialMotion';
import { TiltCard } from './TiltCard';
import { TradingJournalCard } from './TradingJournalCard';

type PillarFilterId = 'all' | TradingFocusPillar['id'];

const PILLAR_ICONS: Record<TradingFocusPillar['id'], typeof CandlestickChart> = {
  analysis: CandlestickChart,
  markets: Globe2,
  risk: ShieldCheck,
  technology: Terminal,
};

export function TradingSection() {
  const trading = usePortfolioContent().trading;
  const { reducedMotion, enableScrollReveal } = useSpatialMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const hasInteractedRef = useRef(false);
  const [selectedFilter, setSelectedFilter] = useState<PillarFilterId>('all');

  const filterOptions: { id: PillarFilterId; label: string }[] = [
    { id: 'all', label: trading.allFilterLabel },
    ...trading.pillars.map((pillar) => ({
      id: pillar.id as PillarFilterId,
      label: pillar.title,
    })),
  ];

  const visiblePillars =
    selectedFilter === 'all'
      ? trading.pillars
      : trading.pillars.filter((p) => p.id === selectedFilter);

  useEffect(() => {
    if (!enableScrollReveal || !sectionRef.current) return;

    let cancelled = false;
    let revertCtx: (() => void) | undefined;

    import('../lib/gsap').then(
      ({ animateScrollReveal, ensureGsapRegistered, getGsapMotionProfile, gsap }) => {
        if (cancelled || !sectionRef.current) return;
        ensureGsapRegistered();
        const profile = getGsapMotionProfile(reducedMotion);

        const ctx = gsap.context(() => {
          animateScrollReveal('.trading-header', profile, {
            y: Math.round(profile.yOffset * 0.8),
          });

          animateScrollReveal('.trading-chart-reveal', profile, {
            y: profile.yOffset,
            scale: profile.scaleFrom,
          });

          animateScrollReveal('.trading-journal-reveal', profile, {
            y: profile.yOffset,
            scale: profile.scaleFrom,
          });

          animateScrollReveal('.trading-pillar-card', profile, {
            trigger: '.trading-pillars-grid',
            y: profile.yOffset,
            scale: profile.scaleFrom,
            stagger: profile.stagger,
          });
        }, sectionRef);

        revertCtx = () => ctx.revert();
      },
    );

    return () => {
      cancelled = true;
      revertCtx?.();
    };
  }, [enableScrollReveal, reducedMotion]);

  useEffect(() => {
    if (!hasInteractedRef.current) return;
    if (!enableScrollReveal || !gridRef.current) return;

    let cancelled = false;
    let revertCtx: (() => void) | undefined;

    import('../lib/gsap').then(
      ({ ensureGsapRegistered, gsap, scheduleScrollTriggerRefresh }) => {
        if (cancelled || !gridRef.current) return;
        scheduleScrollTriggerRefresh(80);
        ensureGsapRegistered();

        const ctx = gsap.context(() => {
          const cards = gsap.utils.toArray<HTMLElement>('.trading-pillar-card');
          if (cards.length === 0) return;
          gsap.fromTo(
            cards,
            { opacity: 0.88, y: 10, scale: 0.992 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.28,
              stagger: 0.05,
              ease: 'power2.out',
              force3D: true,
              clearProps: 'transform,opacity',
            },
          );
        }, gridRef);

        revertCtx = () => ctx.revert();
      },
    );

    return () => {
      cancelled = true;
      revertCtx?.();
    };
  }, [selectedFilter, enableScrollReveal]);

  return (
    <section
      ref={sectionRef}
      id="trading"
      className="relative z-20 scroll-mt-24 px-4 py-12 sm:px-6 sm:py-20 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="trading-header border-b border-[var(--border-subtle)] pb-6 sm:pb-8">
          <p className="text-xs font-medium tracking-[0.18em] text-[var(--fg-secondary)] uppercase">
            {trading.sectionLabel}
          </p>
          <h2 className="mt-2 max-w-4xl font-display text-3xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-4xl [text-wrap:balance]">
            {trading.subtitle}
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--fg-secondary)]">
            {trading.intro}
          </p>
        </div>

        {/* Compact Authentic Historical Gold Candlestick Chart */}
        <figure className="trading-chart-reveal mx-auto mt-8 w-full max-w-[600px] sm:mt-10">
          <img
            src="/assets/photos/gold-gcf-historical-chart.png"
            alt="Historical daily candlestick chart of COMEX Gold Futures (GC=F) in USD per troy ounce from September 21 to December 18, 2026, with volume bars and 20-day moving average. Source: Yahoo Finance."
            width={1200}
            height={720}
            loading="lazy"
            decoding="async"
            className="block h-auto w-full rounded-md object-contain"
          />
          <figcaption className="mt-2.5 text-center text-xs leading-relaxed text-[var(--fg-muted)]">
            Historical COMEX Gold Futures (GC=F) · Daily OHLC · Sep 21 – Dec 18, 2026 · Source: Yahoo Finance · Not live pricing.
          </figcaption>
        </figure>

        {/* Featured Trading Technology Project: Michael's Trading Journal */}
        <TradingJournalCard journal={trading.featuredJournal} />

        {/* Minimalist Unboxed Focus Area Filter Tabs */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
          <div
            role="tablist"
            aria-label="Filter trading focus areas"
            className="flex flex-wrap items-center gap-x-6 gap-y-1"
          >
            {filterOptions.map((tab) => {
              const active = selectedFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`trading-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls="trading-tabpanel"
                  onClick={() => {
                    hasInteractedRef.current = true;
                    setSelectedFilter(tab.id);
                  }}
                  className="action-link action-subtle text-xs font-medium"
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Four Focus Pillars */}
        <div
          ref={gridRef}
          id="trading-tabpanel"
          role="tabpanel"
          aria-labelledby={`trading-tab-${selectedFilter}`}
          className={`trading-pillars-grid mt-8 grid grid-cols-1 gap-6 ${
            visiblePillars.length === 1 ? 'md:grid-cols-1 max-w-3xl' : 'md:grid-cols-2'
          }`}
        >
          {visiblePillars.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.id];
            return (
              <div key={pillar.id} className="trading-pillar-card">
                <TiltCard maxTiltDeg={2} className="h-full">
                  <article className="relative flex h-full flex-col justify-between rounded-md bg-[var(--bg-secondary)] p-6 transition-colors duration-200 hover:bg-[var(--bg-elevated)] sm:p-8">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center text-[var(--fg-primary)]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>

                        <span className="text-xs font-medium text-right text-[var(--fg-muted)]">
                          {pillar.focusArea}
                        </span>
                      </div>

                      <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-[var(--fg-primary)]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--fg-secondary)]">
                        {pillar.subtitle}
                      </p>
                    </div>

                    <ul className="mt-7 divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)]">
                      {pillar.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start justify-between gap-4 py-3 text-sm text-[var(--fg-primary)]"
                        >
                          <span className="font-medium leading-relaxed text-[var(--fg-primary)]">
                            {point}
                          </span>
                          <Check
                            className="mt-1 h-4 w-4 shrink-0 text-[var(--fg-secondary)]"
                            aria-hidden="true"
                          />
                        </li>
                      ))}
                    </ul>
                  </article>
                </TiltCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
