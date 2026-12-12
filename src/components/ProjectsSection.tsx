import { useEffect, useRef } from 'react';
import { useConsent } from '../context/ConsentContext';
import { usePortfolioContent } from '../hooks/usePortfolioContent';
import { useSpatialMotion } from '../hooks/useSpatialMotion';
import { trackAnalyticsEvent } from '../lib/analytics';

export function ProjectsSection() {
  const { analyticsConsent } = useConsent();
  const projectsCopy = usePortfolioContent().projects;
  const sectionRef = useRef<HTMLElement | null>(null);
  const { reducedMotion, enableScrollReveal } = useSpatialMotion();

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
            y: Math.round(profile.yOffset * 0.55),
          });

          animateScrollReveal('.project-row', profile, {
            trigger: '.projects-list',
            y: Math.round(profile.yOffset * 0.6),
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

  return (
    <section
      ref={sectionRef}
      id="projects"
      aria-labelledby="projects-heading"
      className="relative z-20 scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <h2
            id="projects-heading"
            className="projects-header font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl"
          >
            {projectsCopy.heading}
          </h2>

          <ul className="projects-list mt-10 space-y-8 sm:mt-12 sm:space-y-10">
            {projectsCopy.items.map((project) => (
              <li
                key={project.id}
                className="project-row group flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2"
              >
                <span className="font-display text-[16px] font-normal tracking-tight text-white/90 transition-colors duration-200 group-hover:text-white sm:text-[18px]">
                  {project.title}
                </span>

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
                    aria-label={`${projectsCopy.exploreProjectLabel}: ${project.title}`}
                    className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap py-1 -my-1 text-sm font-normal tracking-wide text-[#D9D9E0]/65 transition-colors duration-200 hover:text-[#D47A95] focus-visible:text-[#D47A95] focus-visible:underline focus-visible:underline-offset-4 focus-visible:outline-none sm:text-[15px]"
                  >
                    {projectsCopy.exploreProjectLabel}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
