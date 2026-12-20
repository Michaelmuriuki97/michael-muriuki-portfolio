import { KeyboardEvent, useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { SERVICE_ITEMS } from '../data/services';
import { usePortfolioContent } from '../hooks/usePortfolioContent';
import { useSpatialMotion } from '../hooks/useSpatialMotion';
import { TiltCard } from './TiltCard';

export function ServicesSection() {
  const { language } = useLanguage();
  const copy = usePortfolioContent().services;
  const [activeIndex, setActiveIndex] = useState(0);
  const { reducedMotion, enableScrollReveal } = useSpatialMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const progressRailRef = useRef<HTMLDivElement | null>(null);
  const detailPanelRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const hasSelectedRef = useRef(false);

  const activeService = SERVICE_ITEMS[activeIndex] ?? SERVICE_ITEMS[0];
  const activeLocalized = activeService.localized[language] ?? activeService.localized.en;
  const totalLabel = String(SERVICE_ITEMS.length).padStart(2, '0');
  const progressRatio = (activeIndex + 1) / SERVICE_ITEMS.length;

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
          animateScrollReveal('.services-header', profile, {
            y: Math.round(profile.yOffset * 0.8),
          });

          animateScrollReveal('.services-list-item', profile, {
            trigger: '.services-timeline-list',
            x: -14,
            y: Math.round(profile.yOffset * 0.45),
            stagger: profile.stagger,
          });

          animateScrollReveal('.services-detail-reveal', profile, {
            trigger: '.services-detail-reveal',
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

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      nextIdx = (idx + 1) % SERVICE_ITEMS.length;
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      nextIdx = (idx - 1 + SERVICE_ITEMS.length) % SERVICE_ITEMS.length;
    } else if (event.key === 'Home') {
      nextIdx = 0;
    } else if (event.key === 'End') {
      nextIdx = SERVICE_ITEMS.length - 1;
    }
    if (nextIdx !== null) {
      event.preventDefault();
      hasSelectedRef.current = true;
      setActiveIndex(nextIdx);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      aria-labelledby="services-heading"
      className="relative z-20 scroll-mt-24 px-4 py-12 sm:px-6 sm:py-20 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="services-header flex flex-col gap-4 border-b border-[var(--border-subtle)] pb-6 sm:flex-row sm:items-end sm:justify-between sm:pb-8">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-[var(--fg-secondary)] uppercase">
              {copy.sectionLabel}
            </p>
            <h2
              id="services-heading"
              className="mt-2 max-w-2xl font-display text-3xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-4xl [text-wrap:balance]"
            >
              {copy.heading}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
              {copy.subtitle}
            </p>
          </div>

          <div className="hidden items-center shrink-0 sm:flex">
            <div className="h-px w-24 overflow-hidden bg-[var(--border-subtle)]" aria-hidden="true">
              <div
                className="h-full bg-[#B84700] transition-all duration-300"
                style={{ width: `${progressRatio * 100}%` }}
              />
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 sm:mt-12 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          {/* Interactive Vertical Listing Selector mirroring JourneySection */}
          <div className="relative lg:col-span-5">
            <div
              className="absolute bottom-5 left-[25px] top-5 w-px bg-[var(--border-subtle)]"
              aria-hidden="true"
            />
            <div
              ref={progressRailRef}
              aria-hidden="true"
              style={{ transform: `scaleY(${progressRatio})` }}
              className="absolute bottom-5 left-[25px] top-5 w-px origin-top bg-[#B84700] transition-transform duration-300 ease-out"
            />

            <div className="services-timeline-list space-y-2" role="tablist" aria-label={copy.tablistLabel}>
              {SERVICE_ITEMS.map((service, idx) => {
                const localized = service.localized[language] ?? service.localized.en;
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={service.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    id={`services-tab-${service.id}`}
                    type="button"
                    role="tab"
                    tabIndex={isActive ? 0 : -1}
                    aria-selected={isActive}
                    aria-controls="services-tabpanel"
                    onClick={() => {
                      hasSelectedRef.current = true;
                      setActiveIndex(idx);
                    }}
                    onKeyDown={(event) => handleTabKeyDown(event, idx)}
                    className={`services-list-item group relative flex min-h-[64px] w-full items-start gap-4 rounded-md p-4 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--fg-primary)] ${
                      isActive
                        ? 'bg-[var(--bg-elevated)]'
                        : 'bg-transparent hover:bg-[var(--bg-secondary)]'
                    }`}
                  >
                    <span
                      className={`relative z-10 mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                        isActive
                          ? 'scale-105 border-[#B84700] bg-[#B84700]'
                          : 'border-[var(--border-strong)] bg-[var(--bg-primary)] group-hover:border-[var(--fg-primary)]'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isActive ? 'bg-[#FFFFFF]' : 'bg-[var(--border-strong)]'
                        }`}
                      />
                    </span>

                    <div className="min-w-0 flex-1">
                      <p
                        className={`font-mono text-xs font-medium ${
                          isActive ? 'text-[#B84700] dark:text-[#FF8A4C]' : 'text-[var(--fg-muted)]'
                        }`}
                      >
                        {service.index}
                      </p>
                      <p
                        className={`mt-1 font-display text-base font-semibold transition-colors ${
                          isActive
                            ? 'text-[var(--fg-primary)]'
                            : 'text-[var(--fg-secondary)] group-hover:text-[var(--fg-primary)]'
                        }`}
                      >
                        {localized.title}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            id="services-tabpanel"
            role="tabpanel"
            aria-labelledby={`services-tab-${activeService.id}`}
            className="services-detail-reveal lg:col-span-7"
          >
            <TiltCard maxTiltDeg={2} className="h-full">
              <div
                ref={detailPanelRef}
                className="flex h-full flex-col justify-between rounded-lg bg-[var(--bg-secondary)] p-7 sm:p-10"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-5">
                    <span className="font-mono text-xs font-medium tracking-[0.14em] text-[#B84700] uppercase dark:text-[#FF8A4C]">
                      {activeService.index} / {totalLabel}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-bold text-[var(--fg-primary)] sm:mt-8 sm:text-3xl [text-wrap:balance]">
                    {activeLocalized.title}
                  </h3>

                  <p className="mt-4 text-base leading-relaxed text-[var(--fg-secondary)] sm:text-[18px]">
                    {activeLocalized.description}
                  </p>
                </div>

                <div className="mt-8 border-t border-[var(--border-subtle)] pt-6 sm:mt-10">
                  <p className="text-xs font-medium tracking-[0.15em] text-[var(--fg-muted)] uppercase">
                    {copy.focusAreasLabel}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-[var(--fg-primary)]">
                    {activeLocalized.focusPoints.map((point) => (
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
