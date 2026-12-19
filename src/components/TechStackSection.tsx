import { useEffect, useRef, useState } from 'react';
import { TechStackItem } from '../data/portfolio';
import { usePortfolioContent } from '../hooks/usePortfolioContent';
import { useSpatialMotion } from '../hooks/useSpatialMotion';
import { TiltCard } from './TiltCard';

type StackCategory = 'All' | TechStackItem['category'];

function TechGlyph({ id }: { id: string }) {
  switch (id) {
    case 'html5':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <path
            d="M4 3L5.6 19.2L12 21L18.4 19.2L20 3H4Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M8 8H16L15.6 12H9.2L9.5 15.2L12 16L14.5 15.2L14.7 13.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'css3':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <path
            d="M4 3L5.6 19.2L12 21L18.4 19.2L20 3H4Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M8 8H16L12 12H15.5L14.8 15.6L12 16.5L9.2 15.6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <rect
            x="3.5"
            y="3.5"
            width="17"
            height="17"
            rx="3"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M10.5 11V16C10.5 17 9.8 17.5 8.8 17.5C8 17.5 7.5 17 7.2 16.4M16.5 12C16.2 11.4 15.6 11 14.8 11C13.8 11 13.2 11.6 13.2 12.4C13.2 14 16.8 13.6 16.8 15.7C16.8 16.8 15.9 17.5 14.7 17.5C13.6 17.5 12.9 16.9 12.6 16.2"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'typescript':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <rect
            x="3.5"
            y="3.5"
            width="17"
            height="17"
            rx="3"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M7.5 11H12.5M10 11V17.5M16.8 12C16.4 11.4 15.8 11 15 11C14 11 13.4 11.6 13.4 12.4C13.4 14 17 13.6 17 15.7C17 16.8 16.1 17.5 14.9 17.5C13.8 17.5 13.1 16.9 12.8 16.2"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="currentColor" strokeWidth="1.3" />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            transform="rotate(60 12 12)"
            stroke="currentColor"
            strokeWidth="1.3"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            transform="rotate(120 12 12)"
            stroke="currentColor"
            strokeWidth="1.3"
          />
        </svg>
      );
    case 'nextjs':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M9 15.5V8.5L16.5 18M15 8.5V12.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <path
            d="M12 4C8.8 4 8.5 5.4 8.5 7V9H12.5V10H7C5.2 10 4 11.2 4 13.5C4 15.8 5.2 17 7 17H8.5V15C8.5 13.4 9.6 12.2 11.3 12.2H14.5C15.9 12.2 16.5 11.5 16.5 10V7C16.5 5.2 15 4 12 4Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M12 20C15.2 20 15.5 18.6 15.5 17V15H11.5V14H17C18.8 14 20 12.8 20 10.5C20 8.2 18.8 7 17 7H15.5V9C15.5 10.6 14.4 11.8 12.7 11.8H9.5C8.1 11.8 7.5 12.5 7.5 14V17C7.5 18.8 9 20 12 20Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>
      );
    case 'fastapi':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M13 6.5L8.5 13H12L11 17.5L15.5 11H12L13 6.5Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'postgresql':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="6.5" ry="2.8" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M5.5 6.5V17.5C5.5 19 8.4 20.3 12 20.3C15.6 20.3 18.5 19 18.5 17.5V6.5"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M5.5 12C5.5 13.5 8.4 14.8 12 14.8C15.6 14.8 18.5 13.5 18.5 12"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <path
            d="M9 19C4.5 20.4 4.5 16.5 3 16M15 21V17.5C15 16.5 15.1 16.1 14.5 15.5C17.3 15.2 20 14.1 20 9.5C20 8.2 19.5 7 18.7 6.1C19 5.3 19 4.1 18.5 3.3C18.5 3.3 17.5 3 15.2 4.5C13.2 4 10.8 4 8.8 4.5C6.5 3 5.5 3.3 5.5 3.3C5 4.1 5 5.3 5.3 6.1C4.5 7 4 8.2 4 9.5C4 14.1 6.7 15.2 9.5 15.5C8.9 16.1 8.9 16.7 9 17.5V21"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'vercel':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <path
            d="M12 4.5L20.5 19H3.5L12 4.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M12 3V6M12 18V21M3 12H6M18 12H21M5.6 5.6L7.8 7.8M16.2 16.2L18.4 18.4M18.4 5.6L16.2 7.8M7.8 16.2L5.6 18.4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

export function TechStackSection() {
  const stack = usePortfolioContent().stack;
  const { reducedMotion, enableScrollReveal } = useSpatialMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const hasInteractedRef = useRef(false);
  const [filter, setFilter] = useState<StackCategory>('All');

  const items =
    filter === 'All'
      ? stack.items
      : stack.items.filter((item) => item.category === filter);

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
          animateScrollReveal('.stack-header', profile, {
            y: Math.round(profile.yOffset * 0.8),
          });

          animateScrollReveal('.tech-stack-card', profile, {
            trigger: '.tech-stack-grid',
            y: Math.round(profile.yOffset * 0.7),
            scale: profile.scaleFrom,
            stagger: 0.04,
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
          const cards = gsap.utils.toArray<HTMLElement>('.tech-stack-card');
          if (cards.length === 0) return;
          gsap.fromTo(
            cards,
            { opacity: 0.88, y: 8, scale: 0.992 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.28,
              stagger: 0.04,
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
  }, [filter, enableScrollReveal]);

  return (
    <section
      ref={sectionRef}
      id="stack"
      className="relative z-20 scroll-mt-24 px-4 py-12 sm:px-6 sm:py-20 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="stack-header flex flex-col gap-5 border-b border-[var(--border-subtle)] pb-6 lg:flex-row lg:items-end lg:justify-between lg:gap-6 lg:pb-8">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-[var(--fg-secondary)] uppercase">
              {stack.sectionLabel}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-4xl [text-wrap:balance]">
              {stack.heading}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter technology stack"
            className="flex flex-wrap items-center gap-x-6 gap-y-1"
          >
            {stack.filters.map((cat) => {
              const active = filter === cat.id;
              const safeId = cat.id.toLowerCase().replace(/[^a-z0-9]+/g, '-');
              return (
                <button
                  key={cat.id}
                  id={`stack-tab-${safeId}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls="stack-tabpanel"
                  onClick={() => {
                    hasInteractedRef.current = true;
                    setFilter(cat.id);
                  }}
                  className="action-link action-subtle text-xs font-medium"
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          ref={gridRef}
          id="stack-tabpanel"
          role="tabpanel"
          aria-labelledby={`stack-tab-${filter.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
          className="tech-stack-grid mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
        >
          {items.map((tech) => (
            <div key={tech.id} className="tech-stack-card">
              <TiltCard maxTiltDeg={4} className="h-full">
                <div className="group flex h-full flex-col justify-between rounded-md bg-[var(--bg-secondary)] p-5 transition-colors duration-200 hover:bg-[var(--bg-elevated)]">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center text-[var(--fg-secondary)] transition-colors group-hover:text-[var(--fg-primary)]">
                      <TechGlyph id={tech.id} />
                    </div>
                    <span className="text-right text-[12px] text-[var(--fg-muted)]">
                      {tech.category}
                    </span>
                  </div>

                  <div className="mt-5">
                    <h3 className="font-display text-base font-semibold text-[var(--fg-primary)]">
                      {tech.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--fg-secondary)]">
                      {tech.role}
                    </p>
                  </div>
                </div>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
