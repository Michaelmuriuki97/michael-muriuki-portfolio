import { useEffect, useRef, useState } from 'react';
import { Layers } from 'lucide-react';
import { useConsent } from '../context/ConsentContext';
import { ProjectItem } from '../data/portfolio';
import { usePortfolioContent } from '../hooks/usePortfolioContent';
import { useSpatialMotion } from '../hooks/useSpatialMotion';
import { trackAnalyticsEvent } from '../lib/analytics';
import { ProjectModal } from './ProjectModal';
import { TradingMinimalPreview } from './TradingSpotlightPreview';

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
      className="relative z-20 scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="projects-header border-b border-[var(--border-subtle)] pb-6 sm:pb-8">
          <p className="text-xs font-medium tracking-[0.18em] text-[var(--fg-muted)] uppercase">
            {projectsCopy.sectionLabel}
          </p>
          <h2
            id="projects-heading"
            className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-5xl [text-wrap:balance]"
          >
            {projectsCopy.heading}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--fg-secondary)]">
            {projectsCopy.intro}
          </p>
        </div>

        <div className="projects-grid mt-10 grid grid-cols-1 gap-8 sm:mt-14 lg:grid-cols-2 lg:gap-10">
          {projectsCopy.items.map((project) => {
            const isTrading = project.id === 'trading-financial-markets';
            const imgBroken = Boolean(failedImages[project.id]);

            return (
              <article
                key={project.id}
                className="project-card flex h-full flex-col justify-between overflow-hidden rounded-md bg-[var(--bg-secondary)] transition-colors duration-200 hover:bg-[var(--bg-elevated)]"
              >
                <div>
                  {/* Full-Color Authentic Photography / Live Preview Stage */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[var(--bg-elevated)]">
                    {isTrading ? (
                      <TradingMinimalPreview />
                    ) : !imgBroken ? (
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        width={1280}
                        height={720}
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
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-[var(--bg-elevated)] p-6 text-center">
                        <Layers className="h-8 w-8 text-[var(--fg-muted)]" aria-hidden="true" />
                        <p className="mt-2 font-display text-base font-semibold text-[var(--fg-primary)]">
                          {project.title}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Editorial Card Copy */}
                  <div className="p-6 sm:p-7">
                    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[var(--fg-muted)]">
                      <span className="font-mono tabular-nums text-[var(--fg-secondary)]">
                        {project.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.domain}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[var(--fg-secondary)]">{project.stage}</span>
                    </p>

                    <h3 className="mt-2.5 font-display text-xl font-bold text-[var(--fg-primary)] sm:text-2xl">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
                      {project.tagline}
                    </p>

                    <p className="mt-4 font-mono text-xs leading-relaxed text-[var(--fg-muted)]">
                      {project.technologies.slice(0, 5).join(' · ')}
                    </p>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 px-6 pb-6 pt-2 sm:px-7 sm:pb-7">
                  <button
                    type="button"
                    onClick={() => handleOpenProject(project)}
                    className="action-link action-primary text-xs tracking-[0.06em] uppercase whitespace-nowrap"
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
