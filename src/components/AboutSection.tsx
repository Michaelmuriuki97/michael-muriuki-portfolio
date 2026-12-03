import { useEffect, useRef } from 'react';
import { FileDown, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CONTACT_INFO, PORTFOLIO_CONTENT } from '../data/portfolio';
import { useSpatialMotion } from '../hooks/useSpatialMotion';
import {
  animateScrollReveal,
  ensureGsapRegistered,
  getGsapMotionProfile,
  gsap,
  scrollToSectionById,
} from '../lib/gsap';
import { MagneticButton } from './MagneticButton';
import { PortraitFrame } from './PortraitFrame';
import { TiltCard } from './TiltCard';

export function AboutSection() {
  const { language } = useLanguage();
  const about = PORTFOLIO_CONTENT[language].about;
  const { reducedMotion, enableScrollReveal } = useSpatialMotion();
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!enableScrollReveal || !sectionRef.current) return;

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

    return () => ctx.revert();
  }, [enableScrollReveal, reducedMotion]);

  const handleRequestCv = () => {
    window.dispatchEvent(
      new CustomEvent('mm:prefill-contact', {
        detail: { subject: about.cvPrefillSubject },
      }),
    );
    scrollToSectionById('contact', reducedMotion);
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative z-20 scroll-mt-24 px-4 py-12 sm:px-6 sm:py-20 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="about-header mb-8 flex flex-col gap-3 border-b border-white/10 pb-6 md:mb-12 md:flex-row md:items-end md:justify-between md:pb-8">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-[#8063B5] uppercase">
              {about.sectionLabel}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              {about.heading}
            </h2>
          </div>
          <p className="text-sm text-[#D9D9E0]/75 sm:whitespace-nowrap shrink-0">
            {about.scopeTag}
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-14">
          {/* Left Balanced Medium-Sized Portrait Frame (sticky wrapper stays untransformed) */}
          <div className="relative mx-auto w-full lg:col-span-5 lg:sticky lg:top-28">
            <div className="about-portrait-reveal">
              <TiltCard maxTiltDeg={3}>
                <PortraitFrame compact />
              </TiltCard>
            </div>
          </div>

          {/* Right Editorial Narrative + Floating Glass Philosophy */}
          <div className="about-narrative-col flex flex-col gap-8 lg:col-span-7">
            <div className="space-y-5 text-base leading-relaxed text-[#D9D9E0]/85 sm:text-[19px]">
              {about.paragraphs.map((paragraph, idx) => (
                <p key={idx} className="about-narrative-item">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Downloadable CV / Request CV Action Bar */}
            <div className="about-narrative-item flex flex-wrap items-center gap-4">
              {CONTACT_INFO.cvUrl ? (
                <MagneticButton>
                  <a
                    href={CONTACT_INFO.cvUrl}
                    download
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#4A071F] px-5 py-2.5 text-sm font-semibold text-white border border-white/22 shadow-lg shadow-[#4A071F]/35 transition-all duration-200 hover:bg-[#660c2c] hover:border-white/40 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8063B5]"
                  >
                    <FileDown className="h-4 w-4" aria-hidden="true" />
                    <span>{about.cvDownloadBtn}</span>
                  </a>
                </MagneticButton>
              ) : (
                <>
                  <MagneticButton>
                    <button
                      type="button"
                      onClick={handleRequestCv}
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-white/18 bg-white/[0.05] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:border-[#8063B5]/60 hover:bg-[#4A071F]/70 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8063B5]"
                    >
                      <Mail className="h-4 w-4 text-[#8063B5]" aria-hidden="true" />
                      <span>{about.cvRequestBtn}</span>
                    </button>
                  </MagneticButton>
                  <p className="text-xs text-[#D9D9E0]/75">
                    {about.cvPendingNote}
                  </p>
                </>
              )}
            </div>

            <div className="about-narrative-item">
              <TiltCard maxTiltDeg={2.5}>
                <div className="spatial-glass-elevated rounded-3xl p-7 sm:p-8">
                  <p className="text-xs font-medium tracking-[0.16em] text-[#D9D9E0]/75 uppercase">
                    {about.philosophyLabel}
                  </p>
                  <blockquote className="mt-3 font-editorial text-2xl italic leading-snug text-white sm:text-[28px]">
                    “{about.philosophyQuote}”
                  </blockquote>
                </div>
              </TiltCard>
            </div>

            <div>
              <p className="mb-4 text-xs font-medium tracking-[0.16em] text-[#D9D9E0]/75 uppercase">
                {about.explorationsLabel}
              </p>
              <div className="about-discipline-grid grid grid-cols-1 gap-3 sm:grid-cols-2">
                {about.disciplines.map((item, index) => (
                  <div
                    key={item}
                    className="about-discipline-card spatial-glass flex items-center justify-between rounded-2xl px-4 py-3.5 transition-colors hover:border-[#8063B5]/45"
                  >
                    <span className="text-sm font-medium text-white">{item}</span>
                    <span className="font-mono text-xs text-[#D9D9E0]/75 tabular-nums">
                      0{index + 1}
                    </span>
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
