import { useEffect, useRef } from 'react';
import { CONTACT_INFO } from '../data/portfolio';
import { usePortfolioContent } from '../hooks/usePortfolioContent';
import { useSpatialMotion } from '../hooks/useSpatialMotion';
import { scrollToSectionById } from '../lib/scroll';
import { MagneticButton } from './MagneticButton';
import { PortraitFrame } from './PortraitFrame';
import { TiltCard } from './TiltCard';

export function AboutSection() {
  const about = usePortfolioContent().about;
  const { reducedMotion, enableScrollReveal } = useSpatialMotion();
  const sectionRef = useRef<HTMLElement | null>(null);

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
          animateScrollReveal('.about-header', profile, {
            y: Math.round(profile.yOffset * 0.8),
          });

          animateScrollReveal('.about-portrait-reveal', profile, {
            y: profile.yOffset,
            scale: profile.scaleFrom,
          });

          animateScrollReveal('.about-narrative-item', profile, {
            trigger: '.about-narrative-col',
            y: Math.round(profile.yOffset * 0.85),
            stagger: profile.stagger,
          });

          animateScrollReveal('.about-discipline-card', profile, {
            trigger: '.about-discipline-grid',
            y: Math.round(profile.yOffset * 0.7),
            stagger: 0.06,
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

  const handleRequestCv = () => {
    window.dispatchEvent(
      new CustomEvent('mm:prefill-contact', {
        detail: { subject: about.cvPrefillSubject, intent: 'cv' },
      }),
    );
    scrollToSectionById('contact', reducedMotion);
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative z-20 scroll-mt-24 bg-[var(--bg-secondary)] px-4 py-16 text-[var(--fg-primary)] transition-colors duration-200 sm:px-6 sm:py-24 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="about-header mb-10 flex flex-col gap-3 border-b border-[var(--border-subtle)] pb-6 md:mb-14 md:flex-row md:items-end md:justify-between md:pb-8">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-[var(--fg-secondary)] uppercase">
              {about.sectionLabel}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-4xl [text-wrap:balance]">
              {about.heading}
            </h2>
          </div>
          <p className="text-sm text-[var(--fg-secondary)] sm:whitespace-nowrap shrink-0">
            {about.scopeTag}
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Balanced Full-Color Portrait Frame */}
          <div className="relative mx-auto w-full lg:col-span-5 lg:sticky lg:top-28">
            <div className="about-portrait-reveal">
              <TiltCard maxTiltDeg={2.5}>
                <PortraitFrame compact />
              </TiltCard>
            </div>
          </div>

          {/* Right Editorial Narrative */}
          <div className="about-narrative-col flex flex-col gap-9 lg:col-span-7">
            <div className="space-y-5 text-base leading-relaxed text-[var(--fg-secondary)] sm:text-[19px]">
              {about.paragraphs.map((paragraph, idx) => (
                <p key={idx} className="about-narrative-item">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Burnt Orange Primary CV Action */}
            <div className="about-narrative-item flex flex-wrap items-center gap-6">
              {CONTACT_INFO.cvUrl ? (
                <MagneticButton>
                  <a
                    href={CONTACT_INFO.cvUrl}
                    download
                    className="action-link action-primary text-xs tracking-[0.06em] uppercase sm:whitespace-nowrap"
                  >
                    <span>{about.cvDownloadBtn}</span>
                  </a>
                </MagneticButton>
              ) : (
                <MagneticButton>
                  <button
                    type="button"
                    onClick={handleRequestCv}
                    className="action-link action-primary text-xs tracking-[0.06em] uppercase sm:whitespace-nowrap"
                  >
                    <span>{about.cvRequestBtn}</span>
                  </button>
                </MagneticButton>
              )}
            </div>

            <div className="about-narrative-item">
              <div className="rounded-md bg-[var(--bg-elevated)] p-7 sm:p-8">
                <p className="text-xs font-medium tracking-[0.16em] text-[var(--fg-secondary)] uppercase">
                  {about.philosophyLabel}
                </p>
                <blockquote className="mt-3 font-editorial text-2xl italic leading-snug text-[var(--fg-primary)] sm:text-[28px]">
                  “{about.philosophyQuote}”
                </blockquote>
              </div>
            </div>

            <div>
              <p className="mb-4 text-xs font-medium tracking-[0.16em] text-[var(--fg-secondary)] uppercase">
                {about.explorationsLabel}
              </p>
              <div className="about-discipline-grid grid grid-cols-1 gap-x-8 border-t border-[var(--border-subtle)] sm:grid-cols-2">
                {about.disciplines.map((item) => (
                  <div
                    key={item}
                    className="about-discipline-card flex items-center border-b border-[var(--border-subtle)] py-4"
                  >
                    <span className="text-sm font-medium text-[var(--fg-primary)]">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
