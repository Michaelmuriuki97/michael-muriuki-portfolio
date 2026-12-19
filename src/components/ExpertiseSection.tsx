import { useEffect, useRef, useState } from 'react';
import { Code2, Cpu, HeartPulse, Compass, Check } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { ExpertiseCategory } from '../data/portfolio';
import { usePortfolioContent } from '../hooks/usePortfolioContent';
import { useSpatialMotion } from '../hooks/useSpatialMotion';
import { TiltCard } from './TiltCard';

type FilterId = 'all' | ExpertiseCategory['id'];

const CATEGORY_ICONS: Record<ExpertiseCategory['id'], typeof Code2> = {
  technology: Code2,
  ai: Cpu,
  healthcare: HeartPulse,
  professional: Compass,
};

function ExpertiseVisual({ categoryId }: { categoryId: ExpertiseCategory['id'] }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const strokeStrong = isDark ? 'rgba(255,255,255,0.55)' : 'rgba(0,0,0,0.55)';
  const strokeMid = isDark ? 'rgba(255,255,255,0.38)' : 'rgba(0,0,0,0.34)';
  const strokeSoft = isDark ? 'rgba(255,255,255,0.24)' : 'rgba(0,0,0,0.2)';
  const fillSoft = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)';
  const fillMid = isDark ? 'rgba(255,255,255,0.09)' : 'rgba(0,0,0,0.07)';
  const nodeBg = isDark ? '#111111' : '#F1F1F1';
  const nodeBgAlt = isDark ? '#262626' : '#E5E5E5';
  const fgPrimary = isDark ? '#FFFFFF' : '#000000';
  const fgMid = isDark ? '#D4D4D4' : '#404040';
  const fgMuted = isDark ? '#A3A3A3' : '#525252';
  const fgSubtle = isDark ? '#737373' : '#737373';

  if (categoryId === 'technology') {
    return (
      <svg
        viewBox="0 0 112 56"
        className="h-14 w-28 shrink-0 opacity-80"
        aria-hidden="true"
      >
        <rect x="6" y="10" width="28" height="14" rx="2" fill={fillSoft} stroke={strokeMid} strokeWidth="1" />
        <rect x="42" y="6" width="28" height="14" rx="2" fill={fillMid} stroke={strokeStrong} strokeWidth="1" />
        <rect x="78" y="10" width="28" height="14" rx="2" fill={fillSoft} stroke={strokeMid} strokeWidth="1" />
        <rect x="26" y="34" width="60" height="14" rx="2" fill={fillSoft} stroke={strokeMid} strokeWidth="1" />
        <path d="M20 24V29H56M56 20V34M92 24V29H56" fill="none" stroke={strokeSoft} strokeWidth="1" />
        <circle cx="56" cy="29" r="2" fill={fgPrimary} />
      </svg>
    );
  }

  if (categoryId === 'ai') {
    return (
      <svg
        viewBox="0 0 112 56"
        className="h-14 w-28 shrink-0 opacity-80"
        aria-hidden="true"
      >
        <g stroke={strokeSoft} strokeWidth="1">
          <line x1="16" y1="14" x2="54" y2="10" />
          <line x1="16" y1="14" x2="54" y2="28" />
          <line x1="16" y1="42" x2="54" y2="28" />
          <line x1="16" y1="42" x2="54" y2="46" />
          <line x1="54" y1="10" x2="94" y2="28" />
          <line x1="54" y1="28" x2="94" y2="28" />
          <line x1="54" y1="46" x2="94" y2="28" />
        </g>
        <circle cx="16" cy="14" r="3.5" fill={nodeBg} stroke={fgMuted} strokeWidth="1.2" />
        <circle cx="16" cy="42" r="3.5" fill={nodeBg} stroke={fgMuted} strokeWidth="1.2" />
        <circle cx="54" cy="10" r="3.5" fill={nodeBg} stroke={fgMid} strokeWidth="1.2" />
        <circle cx="54" cy="28" r="4.5" fill={nodeBgAlt} stroke={fgPrimary} strokeWidth="1.3" />
        <circle cx="54" cy="46" r="3.5" fill={nodeBg} stroke={fgMid} strokeWidth="1.2" />
        <circle cx="94" cy="28" r="5" fill={fgPrimary} fillOpacity="0.16" stroke={fgPrimary} strokeWidth="1.3" />
      </svg>
    );
  }

  if (categoryId === 'healthcare') {
    return (
      <svg
        viewBox="0 0 112 56"
        className="h-14 w-28 shrink-0 opacity-80"
        aria-hidden="true"
      >
        <polygon
          points="36,12 50,20 50,36 36,44 22,36 22,20"
          fill={fillSoft}
          stroke={strokeStrong}
          strokeWidth="1.2"
        />
        <polygon
          points="36,17 45.5,22.5 45.5,33.5 36,39 26.5,33.5 26.5,22.5"
          fill="none"
          stroke={strokeSoft}
          strokeWidth="0.9"
          strokeDasharray="2 2"
        />
        <line x1="50" y1="20" x2="68" y2="14" stroke={strokeMid} strokeWidth="1.2" />
        <line x1="68" y1="14" x2="84" y2="24" stroke={strokeMid} strokeWidth="1.2" />
        <line x1="84" y1="24" x2="96" y2="16" stroke={strokeMid} strokeWidth="1.2" />
        <line x1="84" y1="24" x2="88" y2="41" stroke={strokeMid} strokeWidth="1.2" />
        <circle cx="68" cy="14" r="3.5" fill={nodeBg} stroke={fgMid} strokeWidth="1.2" />
        <circle cx="84" cy="24" r="4" fill={nodeBgAlt} stroke={fgPrimary} strokeWidth="1.2" />
        <circle cx="96" cy="16" r="2.8" fill={fgMuted} />
        <circle cx="88" cy="41" r="3" fill={fgSubtle} />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 112 56"
      className="h-14 w-28 shrink-0 opacity-80"
      aria-hidden="true"
    >
      <ellipse
        cx="56"
        cy="28"
        rx="40"
        ry="15"
        transform="rotate(-14 56 28)"
        fill="none"
        stroke={strokeMid}
        strokeWidth="1.1"
      />
      <ellipse
        cx="56"
        cy="28"
        rx="40"
        ry="15"
        transform="rotate(18 56 28)"
        fill="none"
        stroke={strokeSoft}
        strokeWidth="1"
      />
      <circle cx="56" cy="28" r="8" fill={nodeBg} stroke={strokeStrong} strokeWidth="1.2" />
      <circle cx="24" cy="22" r="2.8" fill={fgMid} />
      <circle cx="88" cy="34" r="3.2" fill={fgPrimary} />
      <circle cx="72" cy="13" r="2.5" fill={fgSubtle} />
    </svg>
  );
}

export function ExpertiseSection() {
  const expertise = usePortfolioContent().expertise;
  const { reducedMotion, enableScrollReveal } = useSpatialMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const hasInteractedRef = useRef(false);
  const [selectedFilter, setSelectedFilter] = useState<FilterId>('all');

  const filterOptions: { id: FilterId; label: string }[] = [
    { id: 'all', label: expertise.allLabel },
    ...expertise.categories.map((cat) => ({
      id: cat.id as FilterId,
      label: cat.title,
    })),
  ];

  const visibleCategories =
    selectedFilter === 'all'
      ? expertise.categories
      : expertise.categories.filter((c) => c.id === selectedFilter);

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
          animateScrollReveal('.expertise-header', profile, {
            y: Math.round(profile.yOffset * 0.8),
          });

          animateScrollReveal('.expertise-card', profile, {
            trigger: '.expertise-grid',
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
          const cards = gsap.utils.toArray<HTMLElement>('.expertise-card');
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
      id="expertise"
      className="relative z-20 scroll-mt-24 px-4 py-12 sm:px-6 sm:py-20 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="expertise-header flex flex-col gap-5 border-b border-[var(--border-subtle)] pb-6 lg:flex-row lg:items-end lg:justify-between lg:gap-6 lg:pb-8">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-[var(--fg-muted)] uppercase">
              {expertise.sectionLabel}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-4xl [text-wrap:balance]">
              {expertise.heading}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter expertise categories"
            className="flex flex-wrap items-center gap-x-6 gap-y-1"
          >
            {filterOptions.map((tab) => {
              const active = selectedFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`expertise-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls="expertise-tabpanel"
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

        <div
          ref={gridRef}
          id="expertise-tabpanel"
          role="tabpanel"
          aria-labelledby={`expertise-tab-${selectedFilter}`}
          className={`expertise-grid mt-10 grid grid-cols-1 gap-6 ${
            visibleCategories.length === 1 ? 'md:grid-cols-1 max-w-3xl' : 'md:grid-cols-2'
          }`}
        >
          {visibleCategories.map((category) => {
            const Icon = CATEGORY_ICONS[category.id];
            return (
              <div key={category.id} className="expertise-card">
                <TiltCard maxTiltDeg={2.5} className="h-full">
                  <article className="relative flex h-full flex-col justify-between overflow-hidden rounded-md bg-[var(--bg-secondary)] p-6 transition-colors duration-200 hover:bg-[var(--bg-elevated)] sm:p-8">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-[var(--bg-elevated)] text-[var(--fg-primary)]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>

                        <div className="flex items-center gap-4">
                          <ExpertiseVisual categoryId={category.id} />
                          <div className="text-right">
                            <span className="block text-xs font-medium text-[var(--fg-secondary)]">
                              {category.focusArea}
                            </span>
                          </div>
                        </div>
                      </div>

                      <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-[var(--fg-primary)]">
                        {category.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--fg-secondary)]">
                        {category.subtitle}
                      </p>
                    </div>

                    <ul className="mt-7 divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)]">
                      {category.skills.map((skill) => (
                        <li
                          key={skill}
                          className="flex items-center justify-between py-3 text-sm text-[var(--fg-secondary)] transition-colors hover:text-[var(--fg-primary)]"
                        >
                          <span className="font-medium text-[var(--fg-primary)]">{skill}</span>
                          <Check
                            className="h-4 w-4 shrink-0 text-[var(--fg-muted)]"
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
