import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { PORTFOLIO_CONTENT } from '../data/portfolio';
import { useSpatialMotion } from '../hooks/useSpatialMotion';
import {
  animateScrollReveal,
  ensureGsapRegistered,
  getGsapMotionProfile,
  gsap,
} from '../lib/gsap';
import { TiltCard } from './TiltCard';

function JourneyMilestoneMotif({ milestoneId }: { milestoneId: string }) {
  if (milestoneId === 'foundation') {
    return (
      <svg viewBox="0 0 64 36" className="h-9 w-16 shrink-0 opacity-85" aria-hidden="true">
        <polygon points="18,6 28,12 28,24 18,30 8,24 8,12" fill="rgba(74,7,31,0.38)" stroke="#E7A2B8" strokeWidth="1.2" />
        <line x1="28" y1="18" x2="48" y2="18" stroke="rgba(217,217,224,0.5)" strokeWidth="1.2" />
        <circle cx="48" cy="18" r="5" fill="rgba(128,99,181,0.28)" stroke="#D9D9E0" strokeWidth="1.2" />
      </svg>
    );
  }
  if (milestoneId === 'software') {
    return (
      <svg viewBox="0 0 64 36" className="h-9 w-16 shrink-0 opacity-85" aria-hidden="true">
        <rect x="6" y="6" width="22" height="10" rx="3" fill="rgba(255,255,255,0.08)" stroke="#D9D9E0" strokeWidth="1" />
        <rect x="36" y="6" width="22" height="10" rx="3" fill="rgba(128,99,181,0.2)" stroke="#B79CED" strokeWidth="1" />
        <rect x="20" y="22" width="24" height="10" rx="3" fill="rgba(74,7,31,0.42)" stroke="#E7A2B8" strokeWidth="1" />
        <path d="M17 16V20H32M47 16V20H32" fill="none" stroke="rgba(217,217,224,0.45)" strokeWidth="1" />
      </svg>
    );
  }
  if (milestoneId === 'ai-automation') {
    return (
      <svg viewBox="0 0 64 36" className="h-9 w-16 shrink-0 opacity-85" aria-hidden="true">
        <line x1="12" y1="10" x2="32" y2="18" stroke="rgba(183,156,237,0.45)" strokeWidth="1" />
        <line x1="12" y1="26" x2="32" y2="18" stroke="rgba(183,156,237,0.45)" strokeWidth="1" />
        <line x1="32" y1="18" x2="52" y2="10" stroke="rgba(217,217,224,0.45)" strokeWidth="1" />
        <line x1="32" y1="18" x2="52" y2="26" stroke="rgba(217,217,224,0.45)" strokeWidth="1" />
        <circle cx="12" cy="10" r="3" fill="#B79CED" />
        <circle cx="12" cy="26" r="3" fill="#B79CED" />
        <circle cx="32" cy="18" r="4.5" fill="#4A071F" stroke="#FFFFFF" strokeWidth="1.2" />
        <circle cx="52" cy="10" r="3" fill="#D9D9E0" />
        <circle cx="52" cy="26" r="3" fill="#D9D9E0" />
      </svg>
    );
  }
  if (milestoneId === 'healthtech') {
    return (
      <svg viewBox="0 0 64 36" className="h-9 w-16 shrink-0 opacity-85" aria-hidden="true">
        <path d="M6 20H18L24 10L32 28L38 16L44 20H58" fill="none" stroke="#E7A2B8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="32" cy="18" r="14" fill="none" stroke="rgba(217,217,224,0.22)" strokeWidth="1" strokeDasharray="3 2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 36" className="h-9 w-16 shrink-0 opacity-85" aria-hidden="true">
      <ellipse cx="32" cy="18" rx="22" ry="9" transform="rotate(-14 32 18)" fill="none" stroke="#B79CED" strokeWidth="1.1" />
      <ellipse cx="32" cy="18" rx="22" ry="9" transform="rotate(16 32 18)" fill="none" stroke="rgba(217,217,224,0.45)" strokeWidth="1" />
      <circle cx="32" cy="18" r="4.5" fill="#4A071F" stroke="#FFFFFF" strokeWidth="1.2" />
    </svg>
  );
}

export function JourneySection() {
  const { language } = useLanguage();
  const journey = PORTFOLIO_CONTENT[language].journey;
  const [activeIndex, setActiveIndex] = useState(0);
  const { reducedMotion } = useSpatialMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const progressRailRef = useRef<HTMLDivElement | null>(null);
  const detailPanelRef = useRef<HTMLDivElement | null>(null);
  const hasSelectedRef = useRef(false);
  const activeMilestone = journey.milestones[activeIndex];
  const progressRatio = (activeIndex + 1) / journey.milestones.length;

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    ensureGsapRegistered();
    const profile = getGsapMotionProfile(reducedMotion);

    const ctx = gsap.context(() => {
      animateScrollReveal('.journey-header', profile, {
        y: Math.round(profile.yOffset * 0.8),
      });

      animateScrollReveal('.journey-milestone-item', profile, {
        trigger: '.journey-timeline-list',
        x: profile.isLowPower ? -8 : -14,
        y: Math.round(profile.yOffset * 0.45),
        stagger: profile.stagger,
      });

      animateScrollReveal('.journey-detail-reveal', profile, {
        trigger: '.journey-detail-reveal',
        y: profile.yOffset,
        scale: profile.scaleFrom,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  useEffect(() => {
    if (!progressRailRef.current) return;
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.set(progressRailRef.current, { scaleY: progressRatio });
      } else {
        gsap.to(progressRailRef.current, {
          scaleY: progressRatio,
          duration: 0.35,
          ease: 'power3.out',
          force3D: true,
        });
      }

      if (hasSelectedRef.current && !reducedMotion && detailPanelRef.current) {
        gsap.fromTo(
          detailPanelRef.current,
          { opacity: 0.85, x: 8 },
          {
            opacity: 1,
            x: 0,
            duration: 0.24,
            ease: 'power2.out',
            force3D: true,
            clearProps: 'transform,opacity,willChange',
          },
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [activeIndex, progressRatio, reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="journey"
      className="relative z-20 scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="journey-header flex flex-col gap-4 border-b border-white/10 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-[#8063B5] uppercase">
              {journey.sectionLabel}
            </p>
            <h2 className="mt-2 max-w-2xl font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              {journey.heading}
            </h2>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden h-1 w-24 overflow-hidden rounded-full bg-white/10 sm:block" aria-hidden="true">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#8063B5] to-[#D9D9E0] transition-all duration-300"
                style={{ width: `${progressRatio * 100}%` }}
              />
            </div>
            <p className="font-mono text-xs text-[#D9D9E0]/75 tabular-nums">
              0{activeIndex + 1} / 0{journey.milestones.length}
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:mt-12 lg:grid-cols-12 lg:gap-10">
          {/* Interactive Vertical Timeline Selector with GSAP-Animated Rail */}
          <div className="relative lg:col-span-5">
            <div
              className="absolute bottom-5 left-[25px] top-5 w-px bg-white/10"
              aria-hidden="true"
            />
            <div
              ref={progressRailRef}
              aria-hidden="true"
              style={{ transform: `scaleY(${progressRatio})` }}
              className="absolute bottom-5 left-[25px] top-5 w-px origin-top bg-gradient-to-b from-[#4A071F] via-[#8063B5] to-[#D9D9E0]"
            />

            <div className="journey-timeline-list space-y-2.5" role="tablist" aria-label="Journey stages">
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
                    className={`journey-milestone-item group relative flex min-h-[64px] w-full items-start gap-4 rounded-2xl border p-4 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8063B5] ${
                      isActive
                        ? 'spatial-glass-elevated border-white/25'
                        : 'border-transparent hover:border-white/10 hover:bg-white/[0.03]'
                    }`}
                  >
                    <span
                      className={`relative z-10 mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                        isActive
                          ? 'scale-110 border-[#8063B5] bg-[#4A071F] shadow-[0_0_16px_rgba(128,99,181,0.55)]'
                          : 'border-white/25 bg-[#09090D] group-hover:border-white/50'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isActive ? 'bg-white' : 'bg-white/40'
                        }`}
                      />
                    </span>

                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-[#D9D9E0]/75">
                        <span className="font-mono tabular-nums">{milestone.phase}</span>
                        <span aria-hidden="true"> · </span>
                        <span className={isActive ? 'text-[#B79CED]' : ''}>
                          {milestone.discipline}
                        </span>
                      </p>
                      <p
                        className={`mt-1 font-display text-base font-semibold transition-colors ${
                          isActive ? 'text-white' : 'text-[#D9D9E0]/85 group-hover:text-white'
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
            <TiltCard maxTiltDeg={3} className="h-full">
              <div
                ref={detailPanelRef}
                className="spatial-glass-elevated flex h-full flex-col justify-between rounded-3xl p-6 sm:p-10"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
                    <div>
                      <span className="font-mono text-xs text-[#D9D9E0]/80 tabular-nums">
                        {activeMilestone.phase}
                      </span>
                      <span className="mx-2 text-[#D9D9E0]/40" aria-hidden="true">·</span>
                      <span className="text-xs font-medium text-[#B79CED]">
                        {activeMilestone.discipline}
                      </span>
                    </div>
                    <JourneyMilestoneMotif milestoneId={activeMilestone.id} />
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-bold text-white sm:mt-7 sm:text-3xl [text-wrap:balance]">
                    {activeMilestone.title}
                  </h3>

                  <p className="mt-4 text-base leading-relaxed text-[#D9D9E0]/85 sm:text-[17px]">
                    {activeMilestone.summary}
                  </p>
                </div>

                <div className="mt-8 border-t border-white/10 pt-6 sm:mt-10">
                  <p className="text-xs font-medium tracking-[0.15em] text-[#D9D9E0]/75 uppercase">
                    {journey.focusAreasLabel}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-medium text-white">
                    {activeMilestone.focusPoints.map((point, idx) => (
                      <span key={point} className="inline-flex items-center gap-3">
                        {idx > 0 && (
                          <span className="text-[#8063B5]" aria-hidden="true">
                            ·
                          </span>
                        )}
                        <span>{point}</span>
                      </span>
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
