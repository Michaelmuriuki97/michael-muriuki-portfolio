import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { PORTFOLIO_CONTENT } from '../data/portfolio';
import { useSpatialMotion } from '../hooks/useSpatialMotion';
import {
  animateScrollReveal,
  ensureGsapRegistered,
  getGsapMotionProfile,
  gsap,
} from '../lib/gsap';
import { TradingMinimalPreview } from './TradingSpotlightPreview';

const ProjectModal = lazy(() =>
  import('./ProjectModal').then((mod) => ({ default: mod.ProjectModal })),
);

export function ProjectsSection() {
  const { language } = useLanguage();
  const projectsCopy = PORTFOLIO_CONTENT[language].projects;
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const sectionRef = useRef<HTMLElement | null>(null);
  const { reducedMotion, enableScrollReveal } = useSpatialMotion();

  const modalProject =
    projectsCopy.items.find((item) => item.id === selectedProjectId) ?? null;

  useEffect(() => {
    if (!enableScrollReveal || !sectionRef.current) return;

    ensureGsapRegistered();
    const profile = getGsapMotionProfile(reducedMotion);

    const ctx = gsap.context(() => {
      animateScrollReveal('.projects-header', profile, {
        y: Math.round(profile.yOffset * 0.65),
      });

      animateScrollReveal('.project-item', profile, {
        trigger: '.projects-grid',
        y: Math.round(profile.yOffset * 0.7),
        stagger: profile.stagger,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [enableScrollReveal, reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="projects"
      aria-labelledby="projects-heading"
      className="relative z-20 scroll-mt-24 px-4 py-14 sm:px-6 sm:py-22 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        {/* Minimal Editorial Introduction */}
        <header className="projects-header border-b border-white/[0.08] pb-8">
          <p className="text-xs font-medium tracking-[0.22em] text-[#B85D78] uppercase">
            {projectsCopy.sectionLabel}
          </p>
          <h2
            id="projects-heading"
            className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.65rem] [text-wrap:balance]"
          >
            {projectsCopy.heading}
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#D9D9E0]/75 sm:text-base">
            {projectsCopy.intro}
          </p>
        </header>

        {/* Quiet 2-Column Editorial Project Grid (stacks vertically on mobile) */}
        <div className="projects-grid mt-12 grid grid-cols-1 gap-x-12 gap-y-14 sm:mt-16 md:grid-cols-2 lg:gap-x-16 lg:gap-y-20">
          {projectsCopy.items.map((project, idx) => {
            const isTrading = project.id === 'trading-financial-markets';
            const hasFailed = Boolean(failedImages[project.id]);
            const displayIndex = project.index || String(idx + 1).padStart(2, '0');

            const previewVisual = isTrading ? (
              <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.015]">
                <TradingMinimalPreview />
              </div>
            ) : !hasFailed ? (
              <div className="relative h-full w-full">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  width={1376}
                  height={768}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({
                      ...prev,
                      [project.id]: true,
                    }))
                  }
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090D]/55 via-transparent to-transparent"
                />
              </div>
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-[#0E0E13] px-6 text-center">
                <span className="font-display text-sm font-medium text-[#D9D9E0]/60">
                  {project.title}
                </span>
              </div>
            );

            return (
              <article key={project.id} className="project-item group flex flex-col">
                {/* Tasteful Visual Preview */}
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} — ${projectsCopy.exploreProjectLabel}`}
                    className="block aspect-[16/10] w-full overflow-hidden rounded-lg border border-white/[0.08] bg-[#0B0B10] transition-colors duration-300 group-hover:border-[#7A1C38]/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A84A67] focus-visible:ring-offset-4 focus-visible:ring-offset-[#09090D]"
                  >
                    {previewVisual}
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSelectedProjectId(project.id)}
                    aria-label={`${project.title} — ${projectsCopy.exploreProjectLabel}`}
                    className="block aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-lg border border-white/[0.08] bg-[#0B0B10] text-left transition-colors duration-300 group-hover:border-[#7A1C38]/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A84A67] focus-visible:ring-offset-4 focus-visible:ring-offset-[#09090D]"
                  >
                    {previewVisual}
                  </button>
                )}

                {/* Concise Typographic Details */}
                <div className="mt-5 flex flex-1 flex-col items-start">
                  <span className="font-mono text-xs tracking-[0.18em] text-[#B85D78] tabular-nums">
                    {displayIndex}
                  </span>

                  <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-white sm:text-[1.45rem]">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-[#D9D9E0]/75 sm:text-[15px]">
                    {project.tagline}
                  </p>

                  <div className="mt-4 pt-1">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${projectsCopy.exploreProjectLabel}: ${project.title}`}
                        className="inline-block border-b border-white/25 pb-0.5 text-sm font-medium text-white/90 transition-colors duration-200 hover:border-[#A84A67] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A84A67] focus-visible:ring-offset-4 focus-visible:ring-offset-[#09090D]"
                      >
                        {projectsCopy.exploreProjectLabel}
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSelectedProjectId(project.id)}
                        className="inline-block cursor-pointer border-b border-white/25 pb-0.5 text-sm font-medium text-white/90 transition-colors duration-200 hover:border-[#A84A67] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A84A67] focus-visible:ring-offset-4 focus-visible:ring-offset-[#09090D]"
                      >
                        {projectsCopy.exploreProjectLabel}
                      </button>
                    )}
                  </div>
                </div>
              </article>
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
