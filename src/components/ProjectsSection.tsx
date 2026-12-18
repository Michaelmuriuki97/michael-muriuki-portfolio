import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';
import { useConsent } from '../context/ConsentContext';
import { ProjectItem } from '../data/portfolio';
import { usePortfolioContent } from '../hooks/usePortfolioContent';
import { useSpatialMotion } from '../hooks/useSpatialMotion';
import { trackAnalyticsEvent } from '../lib/analytics';
import { ProjectModal } from './ProjectModal';
import { TradingMinimalPreview } from './TradingSpotlightPreview';

const WEBP_PROJECT_IMAGE_MAP: Record<string, string> = {
  '/src/assets/images/project_polypharm_ade_1795929490381.jpg':
    '/assets/optimized/project-polypharm-ade.webp',
  '/src/assets/images/project_opportunity_bridge_1795929489180.jpg':
    '/assets/optimized/project-opportunity-bridge.webp',
  '/src/assets/images/project_ai_automation_1795929490892.jpg':
    '/assets/optimized/project-ai-automation.webp',
};

export function ProjectsSection() {
  const { analyticsConsent } = useConsent();
  const projectsCopy = usePortfolioContent().projects;
  const sectionRef = useRef<HTMLElement | null>(null);
  const { reducedMotion, enableScrollReveal } = useSpatialMotion();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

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
          animateScrollReveal('.projects-header', profile, {
            y: Math.round(profile.yOffset * 0.65),
          });

          animateScrollReveal('.project-card', profile, {
            trigger: '.projects-grid',
            y: Math.round(profile.yOffset * 0.75),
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

  const handleOpenProject = (project: ProjectItem) => {
    trackAnalyticsEvent(
      'project_modal_open',
      { project_id: project.id, surface: 'selected_projects' },
      analyticsConsent,
    );
    setSelectedProject(project);
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      aria-labelledby="projects-heading"
      className="relative z-20 scroll-mt-24 px-4 py-12 sm:px-6 sm:py-20 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="projects-header border-b border-white/10 pb-6 sm:pb-8">
          <p className="text-xs font-medium tracking-[0.18em] text-[#9F83D5] uppercase">
            {projectsCopy.sectionLabel}
          </p>
          <h2
            id="projects-heading"
            className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight text-white sm:text-5xl [text-wrap:balance]"
          >
            {projectsCopy.heading}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#D9D9E0]/85">
            {projectsCopy.intro}
          </p>
        </div>

        <div className="projects-grid mt-8 grid grid-cols-1 gap-6 sm:mt-12 lg:grid-cols-2">
          {projectsCopy.items.map((project) => {
            const isTrading = project.id === 'trading-financial-markets';
            const imgBroken = Boolean(failedImages[project.id]);

            return (
              <article
                key={project.id}
                className="project-card spatial-glass specular-surface flex h-full flex-col justify-between overflow-hidden rounded-2xl transition-colors hover:border-[#8063B5]/45"
              >
                <div>
                  {/* Visual Preview Stage */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/10 bg-[#0B0B10]">
                    {isTrading ? (
                      <TradingMinimalPreview />
                    ) : !imgBroken ? (
                      <picture className="block h-full w-full">
                        {WEBP_PROJECT_IMAGE_MAP[project.image] && (
                          <source
                            srcSet={WEBP_PROJECT_IMAGE_MAP[project.image]}
                            type="image/webp"
                          />
                        )}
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
                          className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                        />
                      </picture>
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#290813] via-[#15151B] to-[#09090D] p-6 text-center">
                        <Layers className="h-8 w-8 text-[#B79CED]/75" aria-hidden="true" />
                        <p className="mt-2 font-display text-base font-semibold text-white">
                          {project.title}
                        </p>
                      </div>
                    )}

                    {!isTrading && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111117]/80 via-[#111117]/15 to-transparent"
                      />
                    )}
                  </div>

                  {/* Editorial Card Copy */}
                  <div className="p-6 sm:p-7">
                    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#D9D9E0]/75">
                      <span className="font-mono tabular-nums text-[#B79CED]">
                        {project.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.domain}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#D9D9E0]/90">{project.stage}</span>
                    </p>

                    <h3 className="mt-2.5 font-display text-xl font-bold text-white sm:text-2xl">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#D9D9E0]/85 sm:text-base">
                      {project.tagline}
                    </p>

                    <p className="mt-4 font-mono text-xs leading-relaxed text-[#D9D9E0]/65">
                      {project.technologies.slice(0, 5).join(' · ')}
                    </p>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="flex flex-wrap items-center gap-x-7 gap-y-2 border-t border-white/[0.08] px-6 py-4 sm:px-7">
                  <button
                    type="button"
                    onClick={() => handleOpenProject(project)}
                    className="action-link action-primary text-xs tracking-[0.08em] uppercase whitespace-nowrap"
                  >
                    <span>{projectsCopy.viewProjectBtn}</span>
                  </button>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => {
                        trackAnalyticsEvent(
                          'project_outbound_click',
                          { project_id: project.id, surface: 'selected_projects' },
                          analyticsConsent,
                        );
                      }}
                      aria-label={`${projectsCopy.liveWebsiteBtn}: ${project.title}`}
                      className="action-link action-subtle text-xs font-medium whitespace-nowrap"
                    >
                      <span>{projectsCopy.liveWebsiteBtn}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#8063B5]" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
