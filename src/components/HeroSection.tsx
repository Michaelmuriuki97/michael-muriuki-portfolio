import { useEffect, useRef, useState } from 'react';
import { MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CONTACT_INFO } from '../data/portfolio';
import { usePortfolioContent } from '../hooks/usePortfolioContent';
import { useSpatialMotion } from '../hooks/useSpatialMotion';
import { scrollToSectionById } from '../lib/scroll';
import { MagneticButton } from './MagneticButton';

const HERO_PORTRAIT_IMAGE_SRC = '/assets/aistudio/Polish_20231116_132057461_7d094509.jpg';
const KENYA_HORIZON_IMAGE = '/src/assets/images/kenya_nairobi_horizon_1795935344137.jpg';
const KENYA_HORIZON_WEBP = '/assets/optimized/kenya-horizon-hero.webp';
const KENYA_HORIZON_MOBILE_WEBP = '/assets/optimized/kenya-horizon-hero-mobile.webp';
const PORTRAIT_THUMB_WEBP = '/assets/optimized/portrait-thumb.webp';

export function HeroSection() {
  useLanguage();
  const portfolioContent = usePortfolioContent();
  const hero = portfolioContent.hero;
  const about = portfolioContent.about;
  const { reducedMotion, enableScrollReveal } = useSpatialMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [kenyaImgFailed, setKenyaImgFailed] = useState(false);

  useEffect(() => {
    if (!enableScrollReveal || !sectionRef.current) return;

    let cancelled = false;
    let revertCtx: (() => void) | undefined;

    import('../lib/gsap').then(({ ensureGsapRegistered, getGsapMotionProfile, gsap }) => {
      if (cancelled || !sectionRef.current) return;
      ensureGsapRegistered();
      const profile = getGsapMotionProfile(reducedMotion);

      const ctx = gsap.context(() => {
        const revealEls = gsap.utils.toArray<HTMLElement>('.hero-reveal');
        const stageEl = sectionRef.current?.querySelector<HTMLElement>('.hero-stage');
        const pillarEls = gsap.utils.toArray<HTMLElement>('.hero-pillar');

        if (revealEls.length > 0) {
          gsap.fromTo(
            revealEls,
            { opacity: 0.9, y: Math.min(profile.yOffset, 10) },
            {
              opacity: 1,
              y: 0,
              duration: Math.min(profile.duration, 0.34),
              stagger: Math.min(profile.stagger, 0.03),
              ease: profile.ease,
              force3D: true,
              clearProps: 'transform,opacity,willChange',
            },
          );
        }

        if (stageEl) {
          gsap.fromTo(
            stageEl,
            { opacity: 0.9, y: Math.min(profile.yOffset, 12), scale: profile.scaleFrom },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: Math.min(profile.duration + 0.04, 0.38),
              delay: 0.04,
              ease: profile.ease,
              force3D: true,
              clearProps: 'transform,opacity,willChange',
            },
          );
        }

        if (pillarEls.length > 0) {
          gsap.fromTo(
            pillarEls,
            { opacity: 0.9, y: Math.min(profile.yOffset, 8) },
            {
              opacity: 1,
              y: 0,
              duration: Math.min(profile.duration, 0.3),
              stagger: profile.isLowPower ? 0.02 : 0.035,
              delay: 0.08,
              ease: profile.ease,
              force3D: true,
              clearProps: 'transform,opacity,willChange',
            },
          );
        }
      }, sectionRef);

      revertCtx = () => ctx.revert();
    });

    return () => {
      cancelled = true;
      revertCtx?.();
    };
  }, [enableScrollReveal, reducedMotion]);


  const scrollToSection = (id: string) => {
    scrollToSectionById(id, reducedMotion);
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-x-clip px-4 pb-10 pt-20 sm:px-6 sm:pb-14 sm:pt-28 lg:min-h-screen lg:px-8 lg:pb-20 lg:pt-36"
    >
      <div className="relative z-20 mx-auto w-full max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Typographic Identity Column */}
          <div className="lg:col-span-7">
            <div className="hero-reveal mb-5 flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-px w-8 bg-white/40"
              />
              <p className="text-[13px] font-medium tracking-[0.22em] text-[#A3A3A3] uppercase sm:text-xs">
                {hero.kicker}
              </p>
            </div>

            <h1 className="hero-reveal font-display text-[2.875rem] font-extrabold leading-[0.96] tracking-[-0.025em] text-[#FFFFFF] sm:text-6xl xl:text-[4.975rem] [text-wrap:balance]">
              <span className="block">
                {CONTACT_INFO.firstName.toUpperCase()}
              </span>
              <span className="block text-[#D4D4D4]">
                {CONTACT_INFO.lastName.toUpperCase()}
              </span>
            </h1>

            <h2 className="hero-reveal mt-5 max-w-2xl font-editorial text-[1.625rem] font-medium italic leading-snug text-[#D4D4D4] sm:mt-6 sm:text-3xl lg:text-[2.275rem] [text-wrap:balance]">
              {hero.headline}
            </h2>

            <p className="hero-reveal mt-4 max-w-xl text-sm leading-relaxed text-[#A3A3A3] sm:mt-5 sm:text-[19px]">
              {hero.subheadline}
            </p>

            {/* Unboxed Interest Line separating personal domain focus cleanly */}
            <div className="hero-reveal mt-5 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs font-medium tracking-[0.07em] text-[#737373] sm:text-[15px]">
              {hero.pillars.map((p) => (
                <span key={p.label}>{p.label}</span>
              ))}
            </div>

            {/* Minimalist Actions */}
            <div className="hero-reveal mt-8 flex flex-wrap items-center gap-x-8 gap-y-2 sm:mt-10">
              <MagneticButton>
                <button
                  type="button"
                  onClick={() => scrollToSection('projects')}
                  className="action-link action-primary text-sm tracking-[0.08em] uppercase sm:whitespace-nowrap"
                >
                  <span>{hero.primaryCta}</span>
                </button>
              </MagneticButton>

              <MagneticButton>
                <button
                  type="button"
                  onClick={() => scrollToSection('contact')}
                  className="action-link action-secondary text-sm tracking-[0.06em] uppercase sm:whitespace-nowrap"
                >
                  <span>{hero.secondaryCta}</span>
                </button>
              </MagneticButton>
            </div>
          </div>

          {/* Right Portrait + Monochrome Origin Showcase */}
          <div className="hero-stage relative lg:col-span-5">
            <div className="relative overflow-hidden rounded-lg bg-[#0A0A0A]">
              {/* Top: Crisp Large Portrait Photo */}
              <div className="relative overflow-hidden bg-[#0A0A0A]">
                <img
                  src={HERO_PORTRAIT_IMAGE_SRC}
                  alt="Portrait of Michael Muriuki"
                  width={461}
                  height={580}
                  decoding="async"
                  fetchPriority="high"
                  className="block aspect-[461/580] w-full max-h-[540px] object-cover object-top grayscale contrast-[1.06] sm:max-h-[580px] lg:max-h-[520px]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/40 to-transparent"
                />
              </div>

              {/* Below Portrait: Monochrome Kenya Origin Panel */}
              <div className="relative overflow-hidden bg-[#0A0A0A]">
                {!kenyaImgFailed && (
                  <picture className="pointer-events-none absolute inset-0 block h-full w-full">
                    <source media="(max-width: 767px)" srcSet={KENYA_HORIZON_MOBILE_WEBP} type="image/webp" />
                    <source srcSet={KENYA_HORIZON_WEBP} type="image/webp" />
                    <img
                      src={KENYA_HORIZON_IMAGE}
                      alt="Nairobi Kenya twilight skyline in monochrome tones"
                      width={1376}
                      height={768}
                      loading="eager"
                      decoding="async"
                      fetchPriority="high"
                      referrerPolicy="no-referrer"
                      onError={() => setKenyaImgFailed(true)}
                      className="h-full w-full object-cover object-[50%_58%] grayscale opacity-30"
                    />
                  </picture>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0A0A0A] via-[#0A0A0A]/75 to-[#0A0A0A]"
                />

                <div className="relative z-10 p-5 sm:p-6">
                  <div className="mb-3 h-px w-10 bg-white/30" aria-hidden="true" />

                  <div className="flex items-center justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <p className="inline-flex items-center gap-1.5 text-[13px] font-medium tracking-[0.14em] text-[#A3A3A3] uppercase">
                        <MapPin className="h-3 w-3 shrink-0 text-[#FFFFFF]" aria-hidden="true" />
                        <span>{hero.kenyaRegionTag}</span>
                      </p>
                      <div className="mt-1 flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                        <h3 className="font-display text-lg font-bold tracking-tight text-[#FFFFFF] sm:text-xl">
                          {hero.kenyaTitle}
                        </h3>
                        <span className="font-mono text-[13px] text-[#A3A3A3] tabular-nums">
                          {hero.kenyaLocation}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#A3A3A3]">
                        {hero.kenyaCaption}
                      </p>
                    </div>

                    {/* Monochrome Portrait Thumbnail Link to About Section */}
                    <button
                      type="button"
                      onClick={() => scrollToSection('about')}
                      aria-label={`${CONTACT_INFO.firstName} ${CONTACT_INFO.lastName}, ${about.portraitCaptionRole}`}
                      className="group relative h-[72px] w-[72px] shrink-0 overflow-hidden rounded-md bg-[#111111] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.985] sm:h-20 sm:w-20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      {!portraitFailed ? (
                        <picture className="block h-full w-full">
                          <source srcSet={PORTRAIT_THUMB_WEBP} type="image/webp" />
                          <img
                            src={CONTACT_INFO.portraitSrc}
                            alt="Portrait of Michael Muriuki, Technology, AI & Pharmaceutical Sciences"
                            width={80}
                            height={80}
                            decoding="async"
                            fetchPriority="high"
                            referrerPolicy="no-referrer"
                            onError={() => setPortraitFailed(true)}
                            className="h-full w-full object-cover object-top grayscale contrast-[1.05]"
                          />
                        </picture>
                      ) : (
                        <div className="flex h-full w-full items-center justify-center font-display text-sm font-bold text-[#FFFFFF]">
                          MM
                        </div>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Discipline Anchor Strip Below Hero Split */}
        <div className="mt-10 grid grid-cols-2 gap-6 border-t border-white/10 pt-6 sm:mt-14 sm:grid-cols-4 sm:pt-8">
          {hero.pillars.map((pillar) => (
            <div key={pillar.label} className="hero-pillar space-y-1">
              <p className="text-xs text-[#737373]">{pillar.label}</p>
              <p className="text-sm font-medium text-[#FFFFFF]">{pillar.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
