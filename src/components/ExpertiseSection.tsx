import { useEffect, useRef, useState } from 'react';
import { Code2, Cpu, HeartPulse, Compass, Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ExpertiseCategory, PORTFOLIO_CONTENT } from '../data/portfolio';
import { useSpatialMotion } from '../hooks/useSpatialMotion';
import {
  animateScrollReveal,
  ensureGsapRegistered,
  getGsapMotionProfile,
  gsap,
  scheduleScrollTriggerRefresh,
} from '../lib/gsap';
import { TiltCard } from './TiltCard';

type FilterId = 'all' | ExpertiseCategory['id'];

const CATEGORY_ICONS: Record<ExpertiseCategory['id'], typeof Code2> = {
  technology: Code2,
  ai: Cpu,
  healthcare: HeartPulse,
  professional: Compass,
};

const CATEGORY_STYLES: Record<
  ExpertiseCategory['id'],
  {
    topRule: string;
    iconHousing: string;
    checkTint: string;
    focusTint: string;
  }
> = {
  technology: {
    topRule: 'from-white/35 via-[#D9D9E0]/20 to-transparent',
    iconHousing: 'border-[#D9D9E0]/25 bg-white/[0.06] text-white',
    checkTint: 'text-[#D9D9E0]/85',
    focusTint: 'text-[#D9D9E0]/80',
  },
  ai: {
    topRule: 'from-[#8063B5]/70 via-[#8063B5]/25 to-transparent',
    iconHousing: 'border-[#8063B5]/45 bg-[#8063B5]/18 text-[#E5D5FA]',
    checkTint: 'text-[#8063B5]',
    focusTint: 'text-[#B79CED]',
  },
  healthcare: {
    topRule: 'from-[#9E1946]/80 via-[#4A071F]/40 to-transparent',
    iconHousing: 'border-[#9E1946]/45 bg-[#4A071F]/65 text-[#FCE7EE]',
    checkTint: 'text-[#D66A8E]',
    focusTint: 'text-[#E7A2B8]',
  },
  professional: {
    topRule: 'from-[#D9D9E0]/30 via-[#8063B5]/25 to-transparent',
    iconHousing: 'border-white/20 bg-[#1B1926] text-[#D9D9E0]',
    checkTint: 'text-[#8063B5]',
    focusTint: 'text-[#D9D9E0]/80',
  },
};

function ExpertiseVisual({ categoryId }: { categoryId: ExpertiseCategory['id'] }) {
  if (categoryId === 'technology') {
    return (
      <svg
        viewBox="0 0 112 56"
        className="h-14 w-28 shrink-0 opacity-85"
        aria-hidden="true"
      >
        <rect x="6" y="10" width="28" height="14" rx="4" fill="rgba(255,255,255,0.06)" stroke="rgba(217,217,224,0.45)" strokeWidth="1" />
        <rect x="42" y="6" width="28" height="14" rx="4" fill="rgba(128,99,181,0.16)" stroke="rgba(183,156,237,0.55)" strokeWidth="1" />
        <rect x="78" y="10" width="28" height="14" rx="4" fill="rgba(255,255,255,0.06)" stroke="rgba(217,217,224,0.45)" strokeWidth="1" />
        <rect x="26" y="34" width="60" height="14" rx="4" fill="rgba(74,7,31,0.35)" stroke="rgba(217,217,224,0.35)" strokeWidth="1" />
        <path d="M20 24V29H56M56 20V34M92 24V29H56" fill="none" stroke="rgba(217,217,224,0.4)" strokeWidth="1" />
        <circle cx="56" cy="29" r="2" fill="#D9D9E0" />
      </svg>
    );
  }

  if (categoryId === 'ai') {
    return (
      <svg
        viewBox="0 0 112 56"
        className="h-14 w-28 shrink-0 opacity-85"
        aria-hidden="true"
      >
        <g stroke="rgba(183,156,237,0.35)" strokeWidth="1">
          <line x1="16" y1="14" x2="54" y2="10" />
          <line x1="16" y1="14" x2="54" y2="28" />
          <line x1="16" y1="42" x2="54" y2="28" />
          <line x1="16" y1="42" x2="54" y2="46" />
          <line x1="54" y1="10" x2="94" y2="28" />
          <line x1="54" y1="28" x2="94" y2="28" />
          <line x1="54" y1="46" x2="94" y2="28" />
        </g>
        <circle cx="16" cy="14" r="3.5" fill="#1B1626" stroke="#B79CED" strokeWidth="1.2" />
        <circle cx="16" cy="42" r="3.5" fill="#1B1626" stroke="#B79CED" strokeWidth="1.2" />
        <circle cx="54" cy="10" r="3.5" fill="#1B1626" stroke="#D9D9E0" strokeWidth="1.2" />
        <circle cx="54" cy="28" r="4.5" fill="#4A071F" stroke="#E5D5FA" strokeWidth="1.3" />
        <circle cx="54" cy="46" r="3.5" fill="#1B1626" stroke="#D9D9E0" strokeWidth="1.2" />
        <circle cx="94" cy="28" r="5" fill="#8063B5" fillOpacity="0.35" stroke="#FFFFFF" strokeWidth="1.3" />
      </svg>
    );
  }

  if (categoryId === 'healthcare') {
    return (
      <svg
        viewBox="0 0 112 56"
        className="h-14 w-28 shrink-0 opacity-85"
        aria-hidden="true"
      >
        {/* Benzene-style clinical molecular ring & covalent bonds */}
        <polygon
          points="36,12 50,20 50,36 36,44 22,36 22,20"
          fill="rgba(74,7,31,0.32)"
          stroke="rgba(231,162,184,0.65)"
          strokeWidth="1.2"
        />
        <polygon
          points="36,17 45.5,22.5 45.5,33.5 36,39 26.5,33.5 26.5,22.5"
          fill="none"
          stroke="rgba(231,162,184,0.28)"
          strokeWidth="0.9"
          strokeDasharray="2 2"
        />
        <line x1="50" y1="20" x2="68" y2="14" stroke="rgba(217,217,224,0.55)" strokeWidth="1.2" />
        <line x1="68" y1="14" x2="84" y2="24" stroke="rgba(217,217,224,0.55)" strokeWidth="1.2" />
        <line x1="84" y1="24" x2="96" y2="16" stroke="rgba(231,162,184,0.55)" strokeWidth="1.2" />
        <line x1="84" y1="24" x2="88" y2="41" stroke="rgba(217,217,224,0.55)" strokeWidth="1.2" />
        <circle cx="68" cy="14" r="3.5" fill="#290813" stroke="#E7A2B8" strokeWidth="1.2" />
        <circle cx="84" cy="24" r="4" fill="#4A071F" stroke="#FFFFFF" strokeWidth="1.2" />
        <circle cx="96" cy="16" r="2.8" fill="#8063B5" />
        <circle cx="88" cy="41" r="3" fill="#D9D9E0" fillOpacity="0.8" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 112 56"
      className="h-14 w-28 shrink-0 opacity-85"
      aria-hidden="true"
    >
      <ellipse
        cx="56"
        cy="28"
        rx="40"
        ry="15"
        transform="rotate(-14 56 28)"
        fill="none"
        stroke="rgba(183,156,237,0.45)"
        strokeWidth="1.1"
      />
      <ellipse
        cx="56"
        cy="28"
        rx="40"
        ry="15"
        transform="rotate(18 56 28)"
        fill="none"
        stroke="rgba(217,217,224,0.35)"
        strokeWidth="1"
      />
      <circle cx="56" cy="28" r="8" fill="rgba(74,7,31,0.55)" stroke="rgba(255,255,255,0.65)" strokeWidth="1.2" />
      <circle cx="24" cy="22" r="2.8" fill="#D9D9E0" />
      <circle cx="88" cy="34" r="3.2" fill="#B79CED" />
      <circle cx="72" cy="13" r="2.5" fill="#E7A2B8" />
    </svg>
  );
}

export function ExpertiseSection() {
  const { language } = useLanguage();
  const expertise = PORTFOLIO_CONTENT[language].expertise;
  const { reducedMotion } = useSpatialMotion();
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
    if (reducedMotion || !sectionRef.current) return;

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

    return () => ctx.revert();
  }, [reducedMotion]);

  useEffect(() => {
    if (!hasInteractedRef.current) return;
    scheduleScrollTriggerRefresh(80);
    if (reducedMotion || !gridRef.current) return;

    ensureGsapRegistered();
    const profile = getGsapMotionProfile(reducedMotion);

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.expertise-card');
      if (cards.length === 0) return;
      gsap.fromTo(
        cards,
        { opacity: 0.85, y: 10, scale: 0.992 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: profile.isLowPower ? 0.22 : 0.28,
          stagger: profile.isLowPower ? 0.035 : 0.055,
          ease: 'power2.out',
          force3D: true,
          clearProps: 'transform,opacity,willChange',
        },
      );
    }, gridRef);

    return () => ctx.revert();
  }, [selectedFilter, reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="expertise"
      className="relative z-20 scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="expertise-header flex flex-col gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-[#8063B5] uppercase">
              {expertise.sectionLabel}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              {expertise.heading}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter expertise categories"
            className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-white/12 bg-[#15151B]/95 p-1.5"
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
                  className={`min-h-[42px] rounded-xl px-3.5 py-2 text-xs font-medium transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8063B5] ${
                    active
                      ? 'bg-[#4A071F] text-white shadow-sm'
                      : 'text-[#D9D9E0]/80 hover:bg-white/[0.06] hover:text-white'
                  }`}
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
          {visibleCategories.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.id];
            const style = CATEGORY_STYLES[category.id];
            return (
              <div key={category.id} className="expertise-card">
                <TiltCard maxTiltDeg={3.5} className="h-full">
                  <article className="spatial-glass-elevated relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-6 transition-colors duration-200 hover:border-white/25 sm:p-8">
                    {/* Subtle category-specific top edge highlight */}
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

                        <div className="flex items-center gap-4">
                          <ExpertiseVisual categoryId={category.id} />
                          <div className="text-right">
                            <span className={`block text-xs font-medium ${style.focusTint}`}>
                              {category.focusArea}
                            </span>
                            <span className="font-mono text-[11px] text-[#D9D9E0]/55 tabular-nums">
                              0{index + 1}
                            </span>
                          </div>
                        </div>
                      </div>

                      <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-white">
                        {category.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#D9D9E0]/80">
                        {category.subtitle}
                      </p>
                    </div>

                    <ul className="mt-7 divide-y divide-white/[0.07] border-t border-white/[0.08]">
                      {category.skills.map((skill) => (
                        <li
                          key={skill}
                          className="flex items-center justify-between py-3 text-sm text-[#D9D9E0] transition-colors hover:text-white"
                        >
                          <span className="font-medium text-white">{skill}</span>
                          <Check
                            className={`h-4 w-4 shrink-0 ${style.checkTint}`}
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
