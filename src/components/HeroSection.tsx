import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, Compass, Globe2, Mail, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CONTACT_INFO, PORTFOLIO_CONTENT } from '../data/portfolio';
import { useSpatialMotion } from '../hooks/useSpatialMotion';
import {
  ensureGsapRegistered,
  getGsapMotionProfile,
  gsap,
  scrollToSectionById,
} from '../lib/gsap';
import { MagneticButton } from './MagneticButton';
import { GLOBAL_OPPORTUNITY_HUBS, OpportunityHub } from './SpatialScene';

const SpatialScene = lazy(() =>
  import('./SpatialScene').then((mod) => ({ default: mod.SpatialScene })),
);

const KENYA_HORIZON_IMAGE = '/src/assets/images/kenya_nairobi_horizon_1795935344137.jpg';

const FEATURED_HUB_IDS = ['kenya', 'uk', 'usa', 'germany', 'canada', 'singapore', 'japan', 'australia'];

export function HeroSection() {
  const { language } = useLanguage();
  const hero = PORTFOLIO_CONTENT[language].hero;
  const about = PORTFOLIO_CONTENT[language].about;
  const { reducedMotion, enableScrollReveal } = useSpatialMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const scrollArrowRef = useRef<HTMLSpanElement | null>(null);
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [kenyaImgFailed, setKenyaImgFailed] = useState(false);
  const [selectedHub, setSelectedHub] = useState<OpportunityHub>(
    GLOBAL_OPPORTUNITY_HUBS[0],
  );
  const [focusKenyaSignal, setFocusKenyaSignal] = useState(0);

  const featuredHubs = GLOBAL_OPPORTUNITY_HUBS.filter((hub) =>
    FEATURED_HUB_IDS.includes(hub.id),
  );

  useEffect(() => {
    if (!enableScrollReveal || !sectionRef.current) return;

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

      if (scrollArrowRef.current) {
        gsap.to(scrollArrowRef.current, {
          y: 5,
          duration: 1.15,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          force3D: true,
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [enableScrollReveal, reducedMotion]);

  const handleFocusKenya = () => {
    setSelectedHub(GLOBAL_OPPORTUNITY_HUBS[0]);
    setFocusKenyaSignal((prev) => prev + 1);
  };

  const scrollToSection = (id: string) => {
    scrollToSectionById(id, reducedMotion);
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-x-clip px-4 pb-10 pt-20 sm:px-6 sm:pb-14 sm:pt-28 lg:min-h-screen lg:px-8 lg:pb-20 lg:pt-36"
    >
      {/* Lightweight non-fixed atmospheric backdrop for mobile (desktop uses AmbientMotionLayer) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[380px] w-[380px] -translate-x-1/2 rounded-full opacity-55 md:hidden"
        style={{
          background:
            'radial-gradient(circle, rgba(74, 7, 31, 0.48) 0%, rgba(41, 8, 19, 0.18) 48%, transparent 74%)',
        }}
      />
      <div className="relative z-20 mx-auto w-full max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Typographic Identity Column */}
          <div className="lg:col-span-7">
            <div className="hero-reveal mb-4 flex items-center gap-3 sm:mb-5">
              <span
                aria-hidden="true"
                className="h-px w-8 bg-gradient-to-r from-[#8063B5] to-transparent"
              />
              <p className="text-[11px] font-medium tracking-[0.22em] text-[#D9D9E0]/80 uppercase sm:text-xs">
                {hero.kicker}
              </p>
            </div>

            <h1 className="hero-reveal font-display text-[2.75rem] font-extrabold leading-[0.96] tracking-[-0.025em] sm:text-6xl xl:text-[4.85rem] [text-wrap:balance]">
              <span className="block text-white">
                {CONTACT_INFO.firstName.toUpperCase()}
              </span>
              <span className="block text-silver-luminous">
                {CONTACT_INFO.lastName.toUpperCase()}
              </span>
            </h1>

            <h2 className="hero-reveal mt-5 max-w-2xl font-editorial text-[1.5rem] font-medium italic leading-snug text-[#D9D9E0] sm:mt-6 sm:text-3xl lg:text-[2.15rem] [text-wrap:balance]">
              {hero.headline}
            </h2>

            <p className="hero-reveal mt-4 max-w-xl text-sm leading-relaxed text-[#D9D9E0]/85 sm:mt-5 sm:text-[17px]">
              {hero.subheadline}
            </p>

            {/* Unboxed Interest Line separating personal domain focus cleanly */}
            <p className="hero-reveal mt-4 text-xs font-medium tracking-[0.07em] text-[#D9D9E0]/75 sm:text-[13px]">
              {hero.pillars.map((p) => p.label).join('  ·  ')}
            </p>

            {/* Magnetic Call-to-Action Buttons */}
            <div className="hero-reveal mt-8 flex flex-wrap items-center gap-3.5 sm:mt-10 sm:gap-4">
              <MagneticButton>
                <button
                  type="button"
                  onClick={() => scrollToSection('projects')}
                  className="inline-flex min-h-[48px] items-center gap-2.5 rounded-xl bg-[#4A071F] px-6 py-3 text-sm font-semibold text-white border border-white/25 shadow-xl shadow-[#4A071F]/40 transition-all duration-200 hover:bg-[#660c2c] hover:border-white/40 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8063B5]"
                >
                  <span>{hero.primaryCta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </MagneticButton>

              <MagneticButton>
                <button
                  type="button"
                  onClick={() => scrollToSection('contact')}
                  className="inline-flex min-h-[48px] items-center gap-2.5 rounded-xl border border-white/18 bg-white/[0.04] px-6 py-3 text-sm font-medium text-[#D9D9E0] transition-all duration-200 hover:border-white/35 hover:bg-white/[0.09] hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8063B5]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{hero.secondaryCta}</span>
                </button>
              </MagneticButton>
            </div>
          </div>

          {/* Right Global Opportunities 3D Globe + Blended Kenya Showcase */}
          <div className="hero-stage relative lg:col-span-5">
            {/* Subtle floating architectural glass accent frame behind right corner */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-3 -top-3 hidden h-24 w-24 rounded-2xl border border-white/12 bg-white/[0.02] lg:block"
            />
            <div className="relative overflow-hidden rounded-3xl border border-white/16 bg-[#0D0D13] shadow-[0_32px_80px_-20px_rgba(0,0,0,0.92)]">
              {/* Top specular hairline */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
              />
              {/* Top: 3D Rotating Global Opportunities Globe */}
              <div className="relative">
                <div
                  className="pointer-events-none absolute inset-0 opacity-70"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 44%, rgba(74, 7, 31, 0.4) 0%, rgba(128, 99, 181, 0.14) 48%, transparent 76%)',
                  }}
                />

                <div className="relative z-10 flex items-center justify-between px-4 pt-3.5 text-[11px] text-[#D9D9E0]/80 sm:px-5 sm:pt-4">
                  <span className="inline-flex items-center gap-1.5 font-medium text-white">
                    <Globe2 className="h-3.5 w-3.5 text-[#8063B5]" aria-hidden="true" />
                    <span>{hero.stageLabel}</span>
                  </span>
                  <span className="text-[#D9D9E0]/65">{hero.globeHint}</span>
                </div>

                <Suspense
                  fallback={
                    <div
                      className="flex h-full w-full min-h-[268px] items-center justify-center sm:min-h-[345px] lg:min-h-[380px]"
                      aria-hidden="true"
                    >
                      <div className="h-40 w-40 rounded-full border border-[#8063B5]/25 bg-radial from-[#4A071F]/35 via-[#15151B]/60 to-transparent" />
                    </div>
                  }
                >
                  <SpatialScene
                    selectedHubId={selectedHub.id}
                    focusKenyaSignal={focusKenyaSignal}
                    onSelectHub={(hub) => setSelectedHub(hub)}
                  />
                </Suspense>

                {/* Active Country Opportunity Readout + Quick Country Switcher */}
                <div className="relative z-10 border-t border-white/10 bg-[#0D0D13]/95 px-4 py-3 sm:px-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-display text-xs font-semibold text-white truncate">
                        {selectedHub.country} · {selectedHub.city}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#D9D9E0]/78 truncate">
                        {selectedHub.opportunities[language]}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleFocusKenya}
                      className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-white/15 bg-[#4A071F]/70 px-2.5 py-1 text-[11px] font-medium text-white transition-colors hover:bg-[#660c2c] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8063B5]"
                    >
                      <Compass className="h-3 w-3" aria-hidden="true" />
                      <span>{hero.globeResetKenyaBtn}</span>
                    </button>
                  </div>

                  <div className="mt-2.5 flex items-center gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    {featuredHubs.map((hub) => {
                      const active = selectedHub.id === hub.id;
                      return (
                        <button
                          key={hub.id}
                          type="button"
                          onClick={() => {
                            setSelectedHub(hub);
                            if (hub.id === 'kenya') {
                              setFocusKenyaSignal((prev) => prev + 1);
                            }
                          }}
                          className={`min-h-[30px] rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8063B5] ${
                            active
                              ? 'bg-white/15 text-white'
                              : 'text-[#D9D9E0]/65 hover:bg-white/[0.06] hover:text-white'
                          }`}
                        >
                          {hub.country}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Below the Globe: Seamlessly Blended Kenya Origin Panel */}
              <div className="relative overflow-hidden border-t border-white/10 bg-[#0D0D13]">
                {/* Blended Kenya Skyline & Atmospheric Mask */}
                {!kenyaImgFailed && (
                  <img
                    src={KENYA_HORIZON_IMAGE}
                    alt="Nairobi Kenya twilight skyline blended in deep obsidian and burgundy tones"
                    width={1376}
                    height={768}
                    loading="eager"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setKenyaImgFailed(true)}
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[50%_58%] opacity-55 mix-blend-lighten"
                  />
                )}
                {/* Edge-dissolve gradient mask blending the Kenya image cleanly into the dark design */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0D0D13] via-[#290813]/45 to-[#0D0D13]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0D0D13]/95 via-[#0D0D13]/60 to-[#0D0D13]/85"
                />

                <div className="relative z-10 p-4 sm:p-5">
                  {/* Subtle Kenya Horizon Accent Bar */}
                  <div className="mb-2.5 flex h-[2px] w-16 overflow-hidden rounded-full" aria-hidden="true">
                    <span className="w-1/3 bg-[#15151B]" />
                    <span className="w-1/3 bg-[#9E1946]" />
                    <span className="w-1/3 bg-[#1E6F46]" />
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <p className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.14em] text-[#D9D9E0]/80 uppercase">
                        <MapPin className="h-3 w-3 shrink-0 text-[#C81D4E]" aria-hidden="true" />
                        <span>{hero.kenyaRegionTag}</span>
                      </p>
                      <div className="mt-1 flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                        <h3 className="font-display text-lg font-bold tracking-tight text-white sm:text-xl">
                          {hero.kenyaTitle}
                        </h3>
                        <span className="font-mono text-[11px] text-[#D9D9E0]/75 tabular-nums">
                          {hero.kenyaLocation}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#D9D9E0]/85">
                        {hero.kenyaCaption}
                      </p>
                    </div>

                    {/* Refined Glass-Framed Portrait Link to About Section */}
                    <button
                      type="button"
                      onClick={() => scrollToSection('about')}
                      aria-label={`${CONTACT_INFO.firstName} ${CONTACT_INFO.lastName} — ${about.portraitCaptionRole}`}
                      className="group relative h-[72px] w-[72px] shrink-0 overflow-hidden rounded-2xl border border-white/25 bg-[#14131B] p-0.5 shadow-lg transition-transform duration-200 hover:scale-105 sm:h-20 sm:w-20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8063B5]"
                    >
                      <div className="relative h-full w-full overflow-hidden rounded-[13px]">
                        {!portraitFailed ? (
                          <img
                            src={CONTACT_INFO.portraitSrc}
                            alt="Portrait of Michael Muriuki — Technology, AI & Pharmaceutical Sciences"
                            width={80}
                            height={80}
                            decoding="async"
                            fetchPriority="high"
                            referrerPolicy="no-referrer"
                            onError={() => setPortraitFailed(true)}
                            className="h-full w-full object-cover object-top"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center font-display text-sm font-bold text-white">
                            MM
                          </div>
                        )}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0D13]/55 via-transparent to-transparent"
                        />
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Discipline Anchor Strip Below Hero Split */}
        <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/10 pt-5 sm:mt-12 sm:grid-cols-4 sm:pt-7 lg:mt-14 lg:pt-8">
          {hero.pillars.map((pillar) => (
            <div key={pillar.label} className="hero-pillar space-y-1">
              <p className="text-xs text-[#D9D9E0]/75">{pillar.label}</p>
              <p className="text-sm font-medium text-white">{pillar.value}</p>
            </div>
          ))}
        </div>

        {/* Scroll Indicator */}
        <div className="mt-6 flex justify-center sm:mt-8 lg:mt-10">
          <button
            type="button"
            onClick={() => scrollToSection('about')}
            aria-label={hero.scrollLabel}
            className="group inline-flex min-h-[44px] flex-col items-center justify-center gap-2 rounded-lg px-3 py-1 text-xs text-[#D9D9E0]/80 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8063B5]"
          >
            <span>{hero.scrollLabel}</span>
            <span ref={scrollArrowRef} className="inline-flex">
              <ArrowDown className="h-4 w-4 text-[#8063B5] group-hover:text-white" aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
