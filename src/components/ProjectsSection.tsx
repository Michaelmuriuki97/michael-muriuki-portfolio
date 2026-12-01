import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Layers,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { Language, useLanguage } from '../context/LanguageContext';
import { PORTFOLIO_CONTENT } from '../data/portfolio';
import { useSpatialMotion } from '../hooks/useSpatialMotion';
import {
  animateScrollReveal,
  ensureGsapRegistered,
  getGsapMotionProfile,
  gsap,
  scheduleScrollTriggerRefresh,
} from '../lib/gsap';
import { MagneticButton } from './MagneticButton';
import { TiltCard } from './TiltCard';

const ProjectModal = lazy(() =>
  import('./ProjectModal').then((mod) => ({ default: mod.ProjectModal })),
);

const PROJECT_ACCENT_GRADIENT: Record<string, string> = {
  'opportunity-bridge':
    'from-[#290813]/52 via-[#15151B]/96 to-[#09090D]',
  'polypharm-ade':
    'from-[#4A071F]/58 via-[#17121C]/96 to-[#09090D]',
  'ai-automation-systems':
    'from-[#8063B5]/28 via-[#15151B]/96 to-[#09090D]',
};

const CLINICAL_DECISION_BADGE: Record<Language, string> = {
  en: 'Clinical Decision Support',
  sw: 'Usaidizi wa Maamuzi ya Kitabibu',
  fr: 'Aide à la Décision Clinique',
  es: 'Soporte a la Decisión Clínica',
};

const OPPORTUNITY_BADGE: Record<Language, string> = {
  en: 'Scholarships · Careers · Grants',
  sw: 'Masomo · Ajira · Ruzuku',
  fr: 'Bourses · Carrières · Subventions',
  es: 'Becas · Carreras · Subvenciones',
};

const APPLIED_AI_BADGE: Record<Language, string> = {
  en: 'Applied AI Systems',
  sw: 'Mifumo ya AI',
  fr: "Systèmes d'IA Appliquée",
  es: 'Sistemas de IA Aplicada',
};

const CLINICAL_FOUNDATIONS_HEADING: Record<Language, string> = {
  en: 'Clinical Foundations',
  sw: 'Misingi ya Kliniki',
  fr: 'Fondements Cliniques',
  es: 'Fundamentos Clínicos',
};

export function ProjectsSection() {
  const { language } = useLanguage();
  const projectsCopy = PORTFOLIO_CONTENT[language].projects;
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [previewMode, setPreviewMode] = useState<'app' | 'concept'>('app');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [failedScreenshots, setFailedScreenshots] = useState<Record<string, boolean>>({});
  const sectionRef = useRef<HTMLElement | null>(null);
  const spotlightRef = useRef<HTMLDivElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const hasSwitchedRef = useRef(false);
  const slideDirRef = useRef(1);
  const { reducedMotion, enableScrollReveal } = useSpatialMotion();

  const modalProject =
    projectsCopy.items.find((item) => item.id === selectedProjectId) ?? null;

  const spotlightProject =
    projectsCopy.items[activeIndex] ?? projectsCopy.items[0];
  const hasScreenshot =
    Boolean(spotlightProject.screenshot) && !failedScreenshots[spotlightProject.id];
  const showAppPreview = hasScreenshot && previewMode === 'app';
  const isPolypharm = spotlightProject.id === 'polypharm-ade';
  const isOpportunityBridge = spotlightProject.id === 'opportunity-bridge';

  useEffect(() => {
    if (!enableScrollReveal || !sectionRef.current) return;

    ensureGsapRegistered();
    const profile = getGsapMotionProfile(reducedMotion);

    const ctx = gsap.context(() => {
      animateScrollReveal('.projects-header', profile, {
        y: Math.round(profile.yOffset * 0.8),
      });

      animateScrollReveal('.projects-spotlight', profile, {
        y: Math.round(profile.yOffset * 0.85),
        scale: profile.scaleFrom,
      });

      animateScrollReveal('.project-rail-card', profile, {
        trigger: '.projects-rail-grid',
        y: Math.round(profile.yOffset * 0.75),
        scale: profile.scaleFrom,
        stagger: profile.stagger,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [enableScrollReveal, reducedMotion]);

  useEffect(() => {
    if (!hasSwitchedRef.current || !enableScrollReveal || !spotlightRef.current) return;

    ensureGsapRegistered();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        spotlightRef.current,
        { opacity: 0.72, x: slideDirRef.current * 14, scale: 0.992 },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 0.28,
          ease: 'power2.out',
          force3D: true,
          clearProps: 'transform,opacity',
        },
      );
    }, spotlightRef);

    return () => ctx.revert();
  }, [activeIndex, enableScrollReveal]);

  const selectSlide = (index: number) => {
    const clamped = Math.max(0, Math.min(index, projectsCopy.items.length - 1));
    if (clamped !== activeIndex) {
      hasSwitchedRef.current = true;
      slideDirRef.current = clamped > activeIndex ? 1 : -1;
    }
    setActiveIndex(clamped);
    if (enableScrollReveal) {
      scheduleScrollTriggerRefresh(120);
    }
    const container = railRef.current;
    if (!container) return;
    const card = container.children[clamped] as HTMLElement | undefined;
    if (card) {
      card.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'nearest',
        inline: 'start',
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative z-20 scroll-mt-24 px-4 py-12 sm:px-6 sm:py-20 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="projects-header flex flex-col gap-5 border-b border-white/10 pb-6 sm:flex-row sm:items-end sm:justify-between sm:pb-8">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-[#8063B5] uppercase">
              {projectsCopy.sectionLabel}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              {projectsCopy.heading}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => selectSlide(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous project"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-white transition-colors hover:bg-white/[0.1] disabled:opacity-35 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8063B5]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="px-2 font-mono text-xs text-[#D9D9E0]/80 tabular-nums">
              0{activeIndex + 1} / 0{projectsCopy.items.length}
            </span>
            <button
              type="button"
              onClick={() => selectSlide(activeIndex + 1)}
              disabled={activeIndex === projectsCopy.items.length - 1}
              aria-label="Next project"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-white transition-colors hover:bg-white/[0.1] disabled:opacity-35 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8063B5]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Active Project Spotlight Stage */}
        <div className="projects-spotlight mt-7 overflow-hidden rounded-3xl sm:mt-10">
          <div
            ref={spotlightRef}
            className={`spatial-glass-elevated relative overflow-hidden rounded-3xl bg-gradient-to-br ${
              PROJECT_ACCENT_GRADIENT[spotlightProject.id] ?? ''
            }`}
          >
            {/* Subtle top hairline identifying project domain */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] bg-gradient-to-r ${
                isPolypharm
                  ? 'from-[#C81D4E]/80 via-[#8063B5]/55 to-transparent'
                  : isOpportunityBridge
                    ? 'from-[#D9D9E0]/60 via-[#8063B5]/60 to-transparent'
                    : 'from-[#8063B5]/70 via-[#4A071F]/50 to-transparent'
              }`}
            />

            <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
              {/* Spotlight Media Stage */}
              <div
                className={`relative flex min-h-[340px] items-center justify-center overflow-hidden bg-[#0E0E14] lg:col-span-6 lg:min-h-[465px] ${
                  isPolypharm ? 'spatial-clinical-grid' : ''
                }`}
              >
                {!failedImages[spotlightProject.id] ? (
                  <img
                    src={spotlightProject.image}
                    alt={spotlightProject.imageAlt}
                    width={1376}
                    height={768}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({
                        ...prev,
                        [spotlightProject.id]: true,
                      }))
                    }
                    className={`h-full w-full object-cover transition-transform duration-500 ${
                      showAppPreview
                        ? 'scale-105 opacity-22'
                        : 'opacity-100 hover:scale-[1.03]'
                    }`}
                  />
                ) : (
                  <div className="flex h-full min-h-[320px] w-full flex-col items-center justify-center bg-gradient-to-br from-[#290813] via-[#15151B] to-[#09090D] p-8">
                    <Layers className="h-10 w-10 text-[#D9D9E0]/70" aria-hidden="true" />
                  </div>
                )}

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090D]/90 via-[#09090D]/30 to-[#09090D]/35" />

                {/* Top-left Healthcare-Tech vs Platform Domain Indicator inside stage */}
                <div className="pointer-events-none absolute left-4 top-4 z-20 flex items-center gap-2 text-[11px] font-medium text-[#D9D9E0]/85 sm:left-5 sm:top-5">
                  {isPolypharm ? (
                    <>
                      <Activity className="h-3.5 w-3.5 text-[#E7A2B8]" aria-hidden="true" />
                      <span>{CLINICAL_DECISION_BADGE[language]}</span>
                    </>
                  ) : isOpportunityBridge ? (
                    <>
                      <ShieldCheck className="h-3.5 w-3.5 text-[#B79CED]" aria-hidden="true" />
                      <span>{OPPORTUNITY_BADGE[language]}</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-3.5 w-3.5 text-[#B79CED]" aria-hidden="true" />
                      <span>{APPLIED_AI_BADGE[language]}</span>
                    </>
                  )}
                </div>

                {showAppPreview && spotlightProject.screenshot && (
                  <div className="relative z-10 my-9 flex items-center justify-center px-6 pb-8">
                    <div
                      className={`relative overflow-hidden rounded-[26px] border bg-[#09090D] p-1.5 shadow-[0_30px_80px_-12px_rgba(0,0,0,0.95)] transition-transform duration-300 hover:scale-[1.02] ${
                        isPolypharm
                          ? 'w-[174px] border-[#E7A2B8]/35 sm:w-[192px]'
                          : 'w-[184px] border-white/25 sm:w-[206px]'
                      }`}
                    >
                      <div className="overflow-hidden rounded-[22px] bg-[#0B0B10]">
                        <img
                          src={spotlightProject.screenshot}
                          alt={spotlightProject.screenshotAlt || spotlightProject.title}
                          width={524}
                          height={isPolypharm ? 1048 : 928}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedScreenshots((prev) => ({
                              ...prev,
                              [spotlightProject.id]: true,
                            }))
                          }
                          className={`w-full object-cover object-top ${
                            isPolypharm ? 'aspect-[524/1048]' : 'aspect-[524/928]'
                          }`}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {hasScreenshot && (
                  <div className="absolute bottom-4 left-4 z-20 inline-flex items-center gap-1 rounded-xl border border-white/15 bg-[#09090D]/92 p-1">
                    <button
                      type="button"
                      onClick={() => setPreviewMode('app')}
                      className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        previewMode === 'app'
                          ? 'bg-[#4A071F] text-white'
                          : 'text-[#D9D9E0]/80 hover:text-white'
                      }`}
                    >
                      <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{projectsCopy.livePreviewLabel}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewMode('concept')}
                      className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        previewMode === 'concept'
                          ? 'bg-[#4A071F] text-white'
                          : 'text-[#D9D9E0]/80 hover:text-white'
                      }`}
                    >
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{projectsCopy.spatialConceptLabel}</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Spotlight Details & Action Controls */}
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
                <div>
                  <p className="text-xs text-[#D9D9E0]/75">
                    <span className="font-mono tabular-nums">
                      {spotlightProject.index}
                    </span>
                    <span aria-hidden="true"> · </span>
                    <span>{spotlightProject.domain}</span>
                    <span aria-hidden="true"> · </span>
                    <span className="text-[#B79CED]">{spotlightProject.stage}</span>
                  </p>

                  <h3 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-[2.2rem]">
                    {spotlightProject.title}
                  </h3>

                  <p className="mt-2.5 font-editorial text-xl italic leading-snug text-[#D9D9E0] sm:text-[1.35rem]">
                    {spotlightProject.fullTitle || spotlightProject.tagline}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[#D9D9E0]/85 sm:text-[15px]">
                    {spotlightProject.summary}
                  </p>

                  {/* Polypharm ADE Clinical Foundations Banner (clean unboxed grid within burgundy theme) */}
                  {isPolypharm && (
                    <div className="mt-5 rounded-2xl border border-[#C81D4E]/30 bg-[#290813]/55 p-4">
                      <p className="text-[11px] font-medium tracking-[0.14em] text-[#E7A2B8] uppercase">
                        {CLINICAL_FOUNDATIONS_HEADING[language]}
                      </p>
                      <p className="mt-1.5 text-xs font-medium leading-relaxed text-white sm:text-[13px]">
                        Beers Criteria · STOPP/START Criteria · Geriatric Pharmacotherapy · Medication Safety · Clinical Decision Support
                      </p>
                    </div>
                  )}

                  <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {spotlightProject.highlights.slice(0, 2).map((hl) => (
                      <div
                        key={hl.label}
                        className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5"
                      >
                        <p className="font-display text-xs font-semibold text-white">
                          {hl.label}
                        </p>
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#D9D9E0]/75">
                          {hl.detail}
                        </p>
                      </div>
                    ))}
                  </div>

                  <p className="mt-5 border-t border-white/10 pt-4 text-xs leading-relaxed text-[#D9D9E0]/75">
                    {spotlightProject.technologies.join(' · ')}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  {spotlightProject.liveUrl && (
                    <MagneticButton>
                      <a
                        href={spotlightProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${spotlightProject.title} ${projectsCopy.liveWebsiteBtn} in a new tab`}
                        className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#4A071F] px-5 py-2.5 text-sm font-semibold text-white border border-white/25 shadow-lg shadow-[#4A071F]/35 transition-all duration-200 hover:bg-[#660c2c] hover:border-white/40 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8063B5]"
                      >
                        <span>{projectsCopy.liveWebsiteBtn}</span>
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </MagneticButton>
                  )}

                  <MagneticButton>
                    <button
                      type="button"
                      onClick={() => setSelectedProjectId(spotlightProject.id)}
                      className={`inline-flex min-h-[46px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8063B5] ${
                        spotlightProject.liveUrl
                          ? 'border border-white/18 bg-white/[0.05] text-white hover:border-white/35 hover:bg-white/[0.1]'
                          : 'bg-[#4A071F] text-white border border-white/20 hover:bg-[#660c2c]'
                      }`}
                    >
                      <span>{projectsCopy.viewProjectBtn}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </MagneticButton>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Horizontal Sliding Spatial Project Gallery Rail (native horizontal swipe on mobile, 3-column grid on desktop) */}
        <div
          ref={railRef}
          className="projects-rail-grid mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-3 lg:overflow-visible lg:pb-0"
        >
          {projectsCopy.items.map((project, idx) => {
            const isSelected = idx === activeIndex;
            const hasFailed = Boolean(failedImages[project.id]);
            return (
              <div
                key={project.id}
                className="project-rail-card w-[86vw] shrink-0 snap-start sm:w-[64vw] lg:w-auto"
              >
                <TiltCard maxTiltDeg={3.5} className="h-full">
                  <article
                    className={`spatial-glass group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-5 transition-colors duration-200 ${
                      isSelected
                        ? 'border-[#8063B5]/65 bg-[#1B1622] shadow-[0_20px_50px_-15px_rgba(74,7,31,0.55)]'
                        : 'hover:border-white/25'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => selectSlide(idx)}
                      className="flex flex-1 flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8063B5] rounded-xl"
                    >
                      <div className="flex w-full items-center justify-between gap-3">
                        <span className="font-mono text-xs text-[#D9D9E0]/75 tabular-nums">
                          {project.index}
                        </span>
                        <span className="text-[11px] text-[#D9D9E0]/75 truncate">
                          {project.stage}
                        </span>
                      </div>

                      <div className="mt-3 flex items-center gap-3.5">
                        <div className="h-16 w-20 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#121218]">
                          {!hasFailed ? (
                            <img
                              src={project.image}
                              alt={project.imageAlt}
                              width={160}
                              height={128}
                              loading="lazy"
                              decoding="async"
                              referrerPolicy="no-referrer"
                              onError={() =>
                                setFailedImages((prev) => ({
                                  ...prev,
                                  [project.id]: true,
                                }))
                              }
                              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center bg-[#290813]/40">
                              <Layers className="h-4 w-4 text-white/60" aria-hidden="true" />
                            </div>
                          )}
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-display text-base font-bold text-white truncate">
                            {project.title}
                          </h4>
                          <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-[#D9D9E0]/80">
                            {project.tagline}
                          </p>
                        </div>
                      </div>
                    </button>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] pt-3.5">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${project.title} ${projectsCopy.liveWebsiteBtn} in a new tab`}
                          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-[#4A071F]/90 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#660c2c] whitespace-nowrap shrink-0"
                        >
                          <span>{projectsCopy.liveWebsiteBtn}</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="text-[11px] text-[#D9D9E0]/75 truncate">
                          {project.technologies.slice(0, 2).join(' · ')}
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() => setSelectedProjectId(project.id)}
                        className="inline-flex min-h-[42px] items-center gap-1 rounded-lg px-2.5 py-2 text-xs font-medium text-[#D9D9E0] transition-colors hover:text-white whitespace-nowrap shrink-0"
                      >
                        <span>{projectsCopy.viewProjectBtn}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                </TiltCard>
              </div>
            );
          })}
        </div>
      </div>

      {modalProject && (
        <Suspense fallback={null}>
          <ProjectModal
            project={modalProject}
            onClose={() => setSelectedProjectId(null)}
          />
        </Suspense>
      )}
    </section>
  );
}
