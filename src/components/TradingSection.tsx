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
import { TradingChartTerminal } from './TradingChartTerminal';
import { TradingJournalCard } from './TradingJournalCard';

type PillarFilterId = 'all' | TradingFocusPillar['id'];

const PILLAR_ICONS: Record<TradingFocusPillar['id'], typeof CandlestickChart> = {
  analysis: CandlestickChart,
  markets: Globe2,
  risk: ShieldCheck,
  technology: Terminal,
};

const PILLAR_STYLES: Record<
  TradingFocusPillar['id'],
  {
    topRule: string;
    iconHousing: string;
    checkTint: string;
    focusTint: string;
  }
> = {
  analysis: {
    topRule: 'from-[#8063B5]/75 via-[#B79CED]/30 to-transparent',
    iconHousing: 'border-[#8063B5]/45 bg-[#8063B5]/18 text-[#E5D5FA]',
    checkTint: 'text-[#B79CED]',
    focusTint: 'text-[#B79CED]',
  },
  markets: {
    topRule: 'from-white/35 via-[#D9D9E0]/20 to-transparent',
    iconHousing: 'border-[#D9D9E0]/25 bg-white/[0.06] text-white',
    checkTint: 'text-[#D9D9E0]/85',
    focusTint: 'text-[#D9D9E0]/80',
  },
  risk: {
    topRule: 'from-[#9E1946]/80 via-[#4A071F]/40 to-transparent',
    iconHousing: 'border-[#9E1946]/45 bg-[#4A071F]/65 text-[#FCE7EE]',
    checkTint: 'text-[#D66A8E]',
    focusTint: 'text-[#E7A2B8]',
  },
  technology: {
    topRule: 'from-[#D9D9E0]/30 via-[#8063B5]/25 to-transparent',
    iconHousing: 'border-white/20 bg-[#1B1926] text-[#D9D9E0]',
    checkTint: 'text-[#8063B5]',
    focusTint: 'text-[#D9D9E0]/80',
  },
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
        <div className="trading-header border-b border-white/10 pb-6 sm:pb-8">
          <p className="text-xs font-medium tracking-[0.18em] text-[#9F83D5] uppercase">
            {trading.sectionLabel}
          </p>
          <h2 className="mt-2 max-w-4xl font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
            {trading.subtitle}
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#D9D9E0]/85">
            {trading.intro}
          </p>
        </div>

        {/* Centerpiece Interactive XAUUSD Chart Visual */}
        <div className="trading-chart-reveal mt-8 sm:mt-10">
          <TradingChartTerminal chartCopy={trading.chart} />
        </div>

        {/* Featured Trading Technology Project: Michael's Trading Journal */}
        <TradingJournalCard journal={trading.featuredJournal} />

        {/* Minimalist Unboxed Focus Area Filter Tabs */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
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
            const style = PILLAR_STYLES[pillar.id];
            return (
              <div key={pillar.id} className="trading-pillar-card">
                <TiltCard maxTiltDeg={3} className="h-full">
                  <article className="spatial-glass-elevated relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-6 transition-colors duration-200 hover:border-white/25 sm:p-8">
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${style.topRule}`}
                    />

                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${style.iconHousing}`}
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>

                        <span className={`text-xs font-medium text-right ${style.focusTint}`}>
                          {pillar.focusArea}
                        </span>
                      </div>

                      <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#D9D9E0]/80">
                        {pillar.subtitle}
                      </p>
                    </div>

                    <ul className="mt-7 divide-y divide-white/[0.07] border-t border-white/[0.08]">
                      {pillar.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start justify-between gap-4 py-3 text-sm text-[#D9D9E0] transition-colors hover:text-white"
                        >
                          <span className="font-medium leading-relaxed text-white">
                            {point}
                          </span>
                          <Check
                            className={`mt-1 h-4 w-4 shrink-0 ${style.checkTint}`}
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
