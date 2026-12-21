import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Layers } from 'lucide-react';
import { useConsent } from '../context/ConsentContext';
import { ProjectItem } from '../data/portfolio';
import { usePortfolioContent } from '../hooks/usePortfolioContent';
import { useSpatialMotion } from '../hooks/useSpatialMotion';
import { trackAnalyticsEvent } from '../lib/analytics';
import { ProjectModal } from './ProjectModal';

function getProjectDomain(liveUrl?: string): string {
  if (!liveUrl) return '';
  try {
    return new URL(liveUrl).hostname.replace(/^www\./, '');
  } catch {
    return liveUrl.replace(/^https?:\/\//, '').replace(/\/.*$/, '');
  }
}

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
        {/* Section Introduction */}
        <div className="projects-header max-w-3xl">
          <p className="text-[0.8125rem] font-medium tracking-[0.04em] text-[#B84700] dark:text-[#F07832]">
            {projectsCopy.sectionLabel}
          </p>
          <h2
            id="projects-heading"
            className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-5xl [text-wrap:balance]"
          >
            {projectsCopy.heading}
          </h2>
          <p className="mt-4 max-w-2xl text-[1.0625rem] leading-relaxed text-[var(--fg-secondary)]">
            {projectsCopy.intro}
          </p>
        </div>

        {/* Responsive Two-Column Dark Showcase Grid */}
        <div className="projects-grid mt-10 grid grid-cols-1 gap-6 sm:mt-14 md:grid-cols-2 lg:gap-8">
          {projectsCopy.items.map((project) => {
            const domainLabel = getProjectDomain(project.liveUrl);
            const hasScreenshot = Boolean(
              project.screenshot && !failedImages[`shot:${project.id}`],
            );
            const hasCoverImage = !failedImages[`img:${project.id}`];

            return (
              <article
                key={project.id}
                className="project-card group relative flex h-full flex-col rounded-[24px] bg-[#0D0D0F] p-4 text-white shadow-[0_18px_40px_-24px_rgba(0,0,0,0.48)] transition-[transform,box-shadow,background-color] duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#121215] hover:shadow-[0_24px_52px_-24px_rgba(0,0,0,0.64)] active:scale-[0.992] dark:bg-[#101012] dark:ring-1 dark:ring-white/[0.08] dark:shadow-[0_18px_42px_-26px_rgba(0,0,0,0.86)] dark:hover:bg-[#141418] dark:hover:ring-white/[0.15] motion-reduce:transform-none motion-reduce:transition-none sm:p-5 lg:p-6"
              >
                {/* Browser Window Frame */}
                <div className="overflow-hidden rounded-[14px] bg-[#18181B] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                  {/* Subtle Browser Toolbar */}
                  <div className="relative z-10 flex h-9 items-center gap-3 border-b border-white/[0.06] bg-[#222225] px-3.5">
                    <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
                      <span className="h-2.5 w-2.5 rounded-full bg-white/[0.18]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-white/[0.18]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-white/[0.18]" />
                    </div>

                    <div className="flex min-w-0 flex-1 items-center">
                      {project.liveUrl && domainLabel ? (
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
                          className="inline-flex max-w-full items-center gap-1.5 rounded-md bg-black/35 px-2.5 py-0.5 text-[12px] font-medium tracking-[0.01em] text-neutral-300 transition-colors duration-150 hover:bg-black/55 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84700]"
                        >
                          <span className="truncate">{domainLabel}</span>
                          <ArrowUpRight className="h-3 w-3 shrink-0 opacity-75" aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="inline-flex max-w-full items-center rounded-md bg-black/30 px-2.5 py-0.5 text-[12px] font-medium tracking-[0.01em] text-neutral-400">
                          <span className="truncate">{project.title}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Preview Viewport */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#141416]">
                    {hasScreenshot && project.screenshot ? (
                      <>
                        <img
                          src={project.screenshot}
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-30 blur-2xl"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/15 via-black/10 to-black/35" />
                        <div className="absolute inset-0 flex items-center justify-center p-3 sm:p-4">
                          {project.id === 'trading-financial-markets' ? (
                            <div className="aspect-[524/490] h-full max-w-[92%] overflow-hidden rounded-xl bg-[#090B12] shadow-[0_18px_40px_-14px_rgba(0,0,0,0.85)] ring-1 ring-white/10 transition-transform duration-500 ease-out group-hover:scale-[1.035] motion-reduce:transform-none motion-reduce:transition-none">
                              <img
                                src={project.screenshot}
                                alt={project.screenshotAlt || project.imageAlt}
                                width={524}
                                height={1050}
                                loading="lazy"
                                decoding="async"
                                referrerPolicy="no-referrer"
                                onError={() =>
                                  setFailedImages((prev) => ({
                                    ...prev,
                                    [`shot:${project.id}`]: true,
                                  }))
                                }
                                className="h-full w-full object-cover object-[50%_45.5%]"
                              />
                            </div>
                          ) : (
                            <img
                              src={project.screenshot}
                              alt={project.screenshotAlt || project.imageAlt}
                              width={524}
                              height={project.id === 'polypharm-ade' ? 1048 : 928}
                              loading="lazy"
                              decoding="async"
                              referrerPolicy="no-referrer"
                              onError={() =>
                                setFailedImages((prev) => ({
                                  ...prev,
                                  [`shot:${project.id}`]: true,
                                }))
                              }
                              className="h-full w-auto max-w-[85%] rounded-lg object-cover object-top shadow-[0_18px_40px_-14px_rgba(0,0,0,0.85)] ring-1 ring-white/15 transition-transform duration-500 ease-out group-hover:scale-[1.035] motion-reduce:transform-none motion-reduce:transition-none"
                            />
                          )}
                        </div>
                      </>
                    ) : hasCoverImage ? (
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
                            [`img:${project.id}`]: true,
                          }))
                        }
                        className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transform-none motion-reduce:transition-none"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-[#18181B] p-6 text-center">
                        <Layers className="h-8 w-8 text-neutral-500" aria-hidden="true" />
                        <p className="mt-2 font-display text-base font-semibold text-white">
                          {project.title}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Copy & Circular Arrow Control */}
                <div className="mt-5 flex flex-1 items-end justify-between gap-4 px-1 pb-1 sm:mt-6 sm:px-1.5 sm:pb-1.5">
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-1 text-[0.8125rem] font-medium tracking-[0.015em] text-[#F07832]">
                      {project.domain}
                    </p>
                    <h3 className="mt-1.5 font-display text-[1.4rem] font-bold leading-tight tracking-tight text-white sm:text-[1.6rem]">
                      <button
                        type="button"
                        onClick={() => handleOpenProject(project)}
                        aria-label={`${projectsCopy.viewProjectBtn}: ${project.title}`}
                        className="text-left after:absolute after:inset-0 after:rounded-[24px] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-[#B84700] focus-visible:after:ring-offset-2 focus-visible:after:ring-offset-[var(--bg-primary)]"
                      >
                        {project.title}
                      </button>
                    </h3>
                    <p className="mt-2 line-clamp-2 text-[0.9375rem] leading-relaxed text-[#A3A3A3]">
                      {project.tagline}
                    </p>
                  </div>

                  <span
                    aria-hidden="true"
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#0D0D0F] shadow-[0_8px_20px_-10px_rgba(0,0,0,0.65)] transition-[background-color,color,transform] duration-200 ease-out group-hover:scale-105 group-hover:bg-[#B84700] group-hover:text-white group-active:scale-95 motion-reduce:transform-none motion-reduce:transition-none"
                  >
                    <ArrowRight className="h-5 w-5 transition-transform duration-200 ease-out group-hover:translate-x-0.5 motion-reduce:transform-none motion-reduce:transition-none" />
                  </span>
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

