import { useEffect, useRef, useState } from 'react';
import { usePortfolioContent } from '../hooks/usePortfolioContent';
import { useSpatialMotion } from '../hooks/useSpatialMotion';
import { useTheme } from '../context/ThemeContext';
import { TiltCard } from './TiltCard';

function JourneyMilestoneMotif({ milestoneId }: { milestoneId: string }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const fgPrimary = isDark ? '#FFFFFF' : '#000000';
  const fgMid = isDark ? '#D4D4D4' : '#404040';
  const fgMuted = isDark ? '#A3A3A3' : '#525252';
  const nodeBg = isDark ? '#111111' : '#F1F1F1';
  const strokeMid = isDark ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.32)';
  const strokeSoft = isDark ? 'rgba(255,255,255,0.22)' : 'rgba(0,0,0,0.2)';
  const fillSoft = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)';
  const fillMid = isDark ? 'rgba(255,255,255,0.14)' : 'rgba(0,0,0,0.09)';

  if (milestoneId === 'foundation') {
    return (
      <svg viewBox="0 0 64 36" className="h-9 w-16 shrink-0 opacity-85" aria-hidden="true">
        <polygon points="18,6 28,12 28,24 18,30 8,24 8,12" fill={fillSoft} stroke={fgPrimary} strokeWidth="1.2" />
        <line x1="28" y1="18" x2="48" y2="18" stroke={strokeMid} strokeWidth="1.2" />
        <circle cx="48" cy="18" r="5" fill={fillMid} stroke={fgMuted} strokeWidth="1.2" />
      </svg>
    );
  }
  if (milestoneId === 'software') {
    return (
      <svg viewBox="0 0 64 36" className="h-9 w-16 shrink-0 opacity-85" aria-hidden="true">
        <rect x="6" y="6" width="22" height="10" rx="2" fill={fillSoft} stroke={fgMuted} strokeWidth="1" />
        <rect x="36" y="6" width="22" height="10" rx="2" fill={fillMid} stroke={fgMid} strokeWidth="1" />
        <rect x="20" y="22" width="24" height="10" rx="2" fill={fillMid} stroke={fgPrimary} strokeWidth="1" />
        <path d="M17 16V20H32M47 16V20H32" fill="none" stroke={strokeMid} strokeWidth="1" />
      </svg>
    );
  }
  if (milestoneId === 'ai-automation') {
    return (
      <svg viewBox="0 0 64 36" className="h-9 w-16 shrink-0 opacity-85" aria-hidden="true">
        <line x1="12" y1="10" x2="32" y2="18" stroke={strokeMid} strokeWidth="1" />
        <line x1="12" y1="26" x2="32" y2="18" stroke={strokeMid} strokeWidth="1" />
        <line x1="32" y1="18" x2="52" y2="10" stroke={strokeMid} strokeWidth="1" />
        <line x1="32" y1="18" x2="52" y2="26" stroke={strokeMid} strokeWidth="1" />
        <circle cx="12" cy="10" r="3" fill={fgMuted} />
        <circle cx="12" cy="26" r="3" fill={fgMuted} />
        <circle cx="32" cy="18" r="4.5" fill={nodeBg} stroke={fgPrimary} strokeWidth="1.2" />
        <circle cx="52" cy="10" r="3" fill={fgMid} />
        <circle cx="52" cy="26" r="3" fill={fgMid} />
      </svg>
    );
  }
  if (milestoneId === 'healthtech') {
    return (
      <svg viewBox="0 0 64 36" className="h-9 w-16 shrink-0 opacity-85" aria-hidden="true">
        <path d="M6 20H18L24 10L32 28L38 16L44 20H58" fill="none" stroke={fgPrimary} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="32" cy="18" r="14" fill="none" stroke={strokeSoft} strokeWidth="1" strokeDasharray="3 2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 36" className="h-9 w-16 shrink-0 opacity-85" aria-hidden="true">
      <ellipse cx="32" cy="18" rx="22" ry="9" transform="rotate(-14 32 18)" fill="none" stroke={fgMid} strokeWidth="1.1" />
      <ellipse cx="32" cy="18" rx="22" ry="9" transform="rotate(16 32 18)" fill="none" stroke={strokeMid} strokeWidth="1" />
      <circle cx="32" cy="18" r="4.5" fill={nodeBg} stroke={fgPrimary} strokeWidth="1.2" />
    </svg>
  );
}

export function JourneySection() {
  const journey = usePortfolioContent().journey;
  const [activeIndex, setActiveIndex] = useState(0);
  const { reducedMotion, enableScrollReveal } = useSpatialMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const progressRailRef = useRef<HTMLDivElement | null>(null);
  const detailPanelRef = useRef<HTMLDivElement | null>(null);
  const hasSelectedRef = useRef(false);
  const activeMilestone = journey.milestones[activeIndex];
  const progressRatio = (activeIndex + 1) / journey.milestones.length;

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
          animateScrollReveal('.journey-header', profile, {
            y: Math.round(profile.yOffset * 0.8),
          });

          animateScrollReveal('.journey-milestone-item', profile, {
            trigger: '.journey-timeline-list',
            x: -14,
            y: Math.round(profile.yOffset * 0.45),
            stagger: profile.stagger,
          });

          animateScrollReveal('.journey-detail-reveal', profile, {
            trigger: '.journey-detail-reveal',
            y: profile.yOffset,
            scale: profile.scaleFrom,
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
    if (!enableScrollReveal || !hasSelectedRef.current || !detailPanelRef.current) {
      return;
    }

    let cancelled = false;
    let revertCtx: (() => void) | undefined;

    import('../lib/gsap').then(({ ensureGsapRegistered, gsap }) => {
      if (cancelled || !detailPanelRef.current) return;
      ensureGsapRegistered();

      const ctx = gsap.context(() => {
        gsap.fromTo(
          detailPanelRef.current,
          { opacity: 0.85, x: 8 },
          {
            opacity: 1,
            x: 0,
            duration: 0.24,
            ease: 'power2.out',
            force3D: true,
            clearProps: 'transform,opacity',
          },
        );
      }, sectionRef);

      revertCtx = () => ctx.revert();
    });

    return () => {
      cancelled = true;
      revertCtx?.();
    };
  }, [activeIndex, enableScrollReveal]);

  return (
    <section
      ref={sectionRef}
      id="journey"
      className="relative z-20 scroll-mt-24 px-4 py-12 sm:px-6 sm:py-20 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="journey-header flex flex-col gap-4 border-b border-[var(--border-subtle)] pb-6 sm:flex-row sm:items-end sm:justify-between sm:pb-8">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-[var(--fg-secondary)] uppercase">
              {journey.sectionLabel}
            </p>
            <h2 className="mt-2 max-w-2xl font-display text-3xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-4xl [text-wrap:balance]">
              {journey.heading}
            </h2>
          </div>

          <div className="hidden items-center shrink-0 sm:flex">
            <div className="h-px w-24 overflow-hidden bg-[var(--border-subtle)]" aria-hidden="true">
              <div
                className="h-full bg-[var(--fg-primary)] transition-all duration-300"
                style={{ width: `${progressRatio * 100}%` }}
              />
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 sm:mt-12 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          {/* Interactive Vertical Timeline Selector */}
          <div className="relative lg:col-span-5">
            <div
              className="absolute bottom-5 left-[25px] top-5 w-px bg-[var(--border-subtle)]"
              aria-hidden="true"
            />
            <div
              ref={progressRailRef}
              aria-hidden="true"
              style={{ transform: `scaleY(${progressRatio})` }}
              className="absolute bottom-5 left-[25px] top-5 w-px origin-top bg-[var(--fg-primary)] transition-transform duration-300 ease-out"
            />

            <div className="journey-timeline-list space-y-2" role="tablist" aria-label="Journey stages">
              {journey.milestones.map((milestone, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={milestone.id}
                    id={`journey-tab-${milestone.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls="journey-tabpanel"
                    onClick={() => {
                      hasSelectedRef.current = true;
                      setActiveIndex(idx);
                    }}
                    className={`journey-milestone-item group relative flex min-h-[64px] w-full items-start gap-4 rounded-md p-4 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--fg-primary)] ${
                      isActive
                        ? 'bg-[var(--bg-elevated)]'
                        : 'bg-transparent hover:bg-[var(--bg-secondary)]'
                    }`}
                  >
                    <span
                      className={`relative z-10 mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                        isActive
                          ? 'scale-105 border-[var(--fg-primary)] bg-[var(--fg-primary)]'
                          : 'border-[var(--border-strong)] bg-[var(--bg-primary)] group-hover:border-[var(--fg-primary)]'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isActive ? 'bg-[var(--bg-primary)]' : 'bg-[var(--border-strong)]'
                        }`}
                      />
                    </span>

                    <div className="min-w-0 flex-1">
                      <p className={`text-xs font-medium ${isActive ? 'text-[var(--fg-primary)]' : 'text-[var(--fg-muted)]'}`}>
                        {milestone.discipline}
                      </p>
                      <p
                        className={`mt-1 font-display text-base font-semibold transition-colors ${
                          isActive ? 'text-[var(--fg-primary)]' : 'text-[var(--fg-secondary)] group-hover:text-[var(--fg-primary)]'
                        }`}
                      >
                        {milestone.title}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            id="journey-tabpanel"
            role="tabpanel"
            aria-labelledby={`journey-tab-${activeMilestone.id}`}
            className="journey-detail-reveal lg:col-span-7"
          >
            <TiltCard maxTiltDeg={2} className="h-full">
              <div
                ref={detailPanelRef}
                className="flex h-full flex-col justify-between rounded-lg bg-[var(--bg-secondary)] p-7 sm:p-10"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-5">
                    <span className="text-xs font-medium tracking-[0.14em] text-[var(--fg-secondary)] uppercase">
                      {activeMilestone.discipline}
                    </span>
                    <JourneyMilestoneMotif milestoneId={activeMilestone.id} />
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-bold text-[var(--fg-primary)] sm:mt-8 sm:text-3xl [text-wrap:balance]">
                    {activeMilestone.title}
                  </h3>

                  <p className="mt-4 text-base leading-relaxed text-[var(--fg-secondary)] sm:text-[18px]">
                    {activeMilestone.summary}
                  </p>
                </div>

                <div className="mt-8 border-t border-[var(--border-subtle)] pt-6 sm:mt-10">
                  <p className="text-xs font-medium tracking-[0.15em] text-[var(--fg-muted)] uppercase">
                    {journey.focusAreasLabel}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-[var(--fg-primary)]">
                    {activeMilestone.focusPoints.map((point) => (
                      <span key={point}>{point}</span>
                    ))}
                  </div>
                </div>
              </div>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
}
