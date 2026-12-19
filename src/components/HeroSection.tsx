import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Globe2, MapPin, Pause, Play, Rotate3d } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CONTACT_INFO } from '../data/portfolio';
import { usePortfolioContent } from '../hooks/usePortfolioContent';
import { useSpatialMotion } from '../hooks/useSpatialMotion';
import { scrollToSectionById } from '../lib/scroll';
import { MagneticButton } from './MagneticButton';
import { GLOBAL_OPPORTUNITY_HUBS, OpportunityHub } from '../data/opportunityHubs';

const SpatialScene = lazy(() =>
  import('./SpatialScene').then((mod) => ({ default: mod.SpatialScene })),
);

const KENYA_HORIZON_IMAGE = '/src/assets/images/kenya_nairobi_horizon_1795935344137.jpg';
const KENYA_HORIZON_WEBP = '/assets/optimized/kenya-horizon-hero.webp';
const KENYA_HORIZON_MOBILE_WEBP = '/assets/optimized/kenya-horizon-hero-mobile.webp';
const PORTRAIT_THUMB_WEBP = '/assets/optimized/portrait-thumb.webp';

const FEATURED_HUB_IDS = ['kenya', 'uk', 'usa', 'germany', 'canada', 'singapore', 'japan', 'australia'];

const PREVIEW_HUB_POINTS: Record<string, { x: number; y: number }> = {
  kenya: { x: 172, y: 156 },
  uk: { x: 136, y: 78 },
  usa: { x: 76, y: 98 },
  germany: { x: 152, y: 82 },
  canada: { x: 82, y: 76 },
  singapore: { x: 222, y: 152 },
  japan: { x: 242, y: 102 },
  australia: { x: 240, y: 186 },
};

function hasHardwareWebGl(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return false;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const rendererName = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : '';
    const lose = gl.getExtension('WEBGL_lose_context');
    lose?.loseContext();
    if (!rendererName) return false;
    return !/SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererName);
  } catch {
    return false;
  }
}

export function HeroSection() {
  const { language } = useLanguage();
  const portfolioContent = usePortfolioContent();
  const hero = portfolioContent.hero;
  const about = portfolioContent.about;
  const { reducedMotion, isDesktopFinePointer, enableScrollReveal } = useSpatialMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [kenyaImgFailed, setKenyaImgFailed] = useState(false);
  const [selectedHub, setSelectedHub] = useState<OpportunityHub>(
    GLOBAL_OPPORTUNITY_HUBS[0],
  );
  const [focusKenyaSignal, setFocusKenyaSignal] = useState(0);
  const [mountScene, setMountScene] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);

  useEffect(() => {
    if (mountScene || reducedMotion || !isDesktopFinePointer) return;

    let cancelled = false;
    let timerId = 0;

    const tryAutoMount = () => {
      if (cancelled) return;
      if (hasHardwareWebGl()) {
        setMountScene(true);
      }
    };

    const scheduleCheck = () => {
      if (cancelled) return;
      timerId = window.setTimeout(tryAutoMount, 350);
    };

    if (document.readyState === 'complete') {
      scheduleCheck();
    } else {
      window.addEventListener('load', scheduleCheck, { once: true });
    }

    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
      window.removeEventListener('load', scheduleCheck);
    };
  }, [mountScene, reducedMotion, isDesktopFinePointer]);

  const featuredHubs = GLOBAL_OPPORTUNITY_HUBS.filter((hub) =>
    FEATURED_HUB_IDS.includes(hub.id),
  );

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

  const handleFocusKenya = () => {
    setAutoRotate(false);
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
              <p className="text-[13px] font-medium tracking-[0.22em] text-[#D9D9E0]/80 uppercase sm:text-xs">
                {hero.kicker}
              </p>
            </div>

            <h1 className="hero-reveal font-display text-[2.875rem] font-extrabold leading-[0.96] tracking-[-0.025em] sm:text-6xl xl:text-[4.975rem] [text-wrap:balance]">
              <span className="block text-white">
                {CONTACT_INFO.firstName.toUpperCase()}
              </span>
              <span className="block text-silver-luminous">
                {CONTACT_INFO.lastName.toUpperCase()}
              </span>
            </h1>

            <h2 className="hero-reveal mt-5 max-w-2xl font-editorial text-[1.625rem] font-medium italic leading-snug text-[#D9D9E0] sm:mt-6 sm:text-3xl lg:text-[2.275rem] [text-wrap:balance]">
              {hero.headline}
            </h2>

            <p className="hero-reveal mt-4 max-w-xl text-sm leading-relaxed text-[#D9D9E0]/85 sm:mt-5 sm:text-[19px]">
              {hero.subheadline}
            </p>

            {/* Unboxed Interest Line separating personal domain focus cleanly */}
            <div className="hero-reveal mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs font-medium tracking-[0.07em] text-[#D9D9E0]/75 sm:text-[15px]">
              {hero.pillars.map((p) => (
                <span key={p.label}>{p.label}</span>
              ))}
            </div>

            {/* Minimalist Text-Based Actions */}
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

                <div className="relative z-10 flex items-center justify-between gap-2 px-4 pt-3.5 text-[13px] text-[#D9D9E0]/80 sm:px-5 sm:pt-4">
                  <span className="inline-flex items-center gap-1.5 font-medium text-white">
                    <Globe2 className="h-3.5 w-3.5 text-[#9F83D5]" aria-hidden="true" />
                    <span>{hero.stageLabel}</span>
                  </span>
                  {!mountScene && !reducedMotion && (
                    <button
                      type="button"
                      onClick={() => setMountScene(true)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-1 text-[12px] font-medium text-[#E5D5FA] transition-colors hover:border-[#9F83D5]/60 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B79CED]"
                    >
                      <Rotate3d className="h-3.5 w-3.5 text-[#B79CED]" aria-hidden="true" />
                      <span>3D View</span>
                    </button>
                  )}
                </div>

                {mountScene ? (
                  <Suspense
                    fallback={
                      <div
                        className="relative flex h-full w-full min-h-[268px] items-center justify-center sm:min-h-[345px] lg:min-h-[380px]"
                        aria-hidden="true"
                      >
                        <div className="h-44 w-44 rounded-full border border-[#8063B5]/30 bg-radial from-[#4A071F]/35 via-[#15151B]/60 to-transparent" />
                      </div>
                    }
                  >
                    <SpatialScene
                      selectedHubId={selectedHub.id}
                      focusKenyaSignal={focusKenyaSignal}
                      autoRotate={autoRotate}
                      onSelectHub={(hub) => setSelectedHub(hub)}
                    />
                  </Suspense>
                ) : (
                  <div
                    role="img"
                    aria-label="Global opportunities globe connecting Nairobi, Kenya to global research, technology and career hubs"
                    className="relative flex h-full w-full min-h-[268px] items-center justify-center sm:min-h-[345px] lg:min-h-[380px]"
                  >
                    <svg
                      viewBox="0 0 320 260"
                      className="h-[246px] w-[300px] sm:h-[310px] sm:w-[360px] select-none"
                      aria-hidden="true"
                    >
                      <defs>
                        <radialGradient id="mm-globe-sphere" cx="44%" cy="38%" r="62%">
                          <stop offset="0%" stopColor="#261A33" />
                          <stop offset="52%" stopColor="#12101B" />
                          <stop offset="100%" stopColor="#09090D" />
                        </radialGradient>
                        <radialGradient id="mm-kenya-glow" cx="50%" cy="50%" r="50%">
                          <stop offset="0%" stopColor="#F4A2B8" stopOpacity="0.6" />
                          <stop offset="55%" stopColor="#9E1946" stopOpacity="0.22" />
                          <stop offset="100%" stopColor="#9E1946" stopOpacity="0" />
                        </radialGradient>
                      </defs>

                      {/* Outer orbital gimbal rings */}
                      <ellipse
                        cx="160"
                        cy="130"
                        rx="124"
                        ry="42"
                        transform="rotate(-18 160 130)"
                        fill="none"
                        stroke="rgba(217,217,224,0.28)"
                        strokeWidth="1.2"
                      />
                      <ellipse
                        cx="160"
                        cy="130"
                        rx="114"
                        ry="52"
                        transform="rotate(24 160 130)"
                        fill="none"
                        stroke="rgba(159,131,213,0.26)"
                        strokeWidth="1"
                      />

                      {/* Core globe */}
                      <circle
                        cx="160"
                        cy="130"
                        r="90"
                        fill="url(#mm-globe-sphere)"
                        stroke="rgba(159,131,213,0.38)"
                        strokeWidth="1.4"
                      />

                      {/* Latitude & meridian graticule */}
                      <ellipse cx="160" cy="130" rx="90" ry="26" fill="none" stroke="rgba(217,217,224,0.08)" strokeWidth="0.9" />
                      <ellipse cx="160" cy="130" rx="90" ry="56" fill="none" stroke="rgba(217,217,224,0.07)" strokeWidth="0.9" />
                      <ellipse cx="160" cy="130" rx="34" ry="90" fill="none" stroke="rgba(217,217,224,0.08)" strokeWidth="0.9" />
                      <ellipse cx="160" cy="130" rx="68" ry="90" fill="none" stroke="rgba(217,217,224,0.06)" strokeWidth="0.9" />

                      {/* Great-circle opportunity arcs from Nairobi, Kenya */}
                      {Object.entries(PREVIEW_HUB_POINTS).map(([id, pt]) => {
                        if (id === 'kenya') return null;
                        const mx = (172 + pt.x) / 2;
                        const my = Math.min(156, pt.y) - 24;
                        const isSelected = selectedHub.id === id;
                        return (
                          <path
                            key={id}
                            d={`M 172 156 Q ${mx} ${my} ${pt.x} ${pt.y}`}
                            fill="none"
                            stroke={isSelected ? 'rgba(229,213,250,0.85)' : 'rgba(155,123,212,0.34)'}
                            strokeWidth={isSelected ? '1.8' : '1.1'}
                          />
                        );
                      })}

                      {/* Target hub markers */}
                      {Object.entries(PREVIEW_HUB_POINTS).map(([id, pt]) => {
                        if (id === 'kenya') return null;
                        const isSelected = selectedHub.id === id;
                        return (
                          <g key={id}>
                            {isSelected && (
                              <circle cx={pt.x} cy={pt.y} r="7.5" fill="none" stroke="#E5D5FA" strokeWidth="1.2" opacity="0.8" />
                            )}
                            <circle
                              cx={pt.x}
                              cy={pt.y}
                              r={isSelected ? 4 : 2.6}
                              fill={isSelected ? '#FFFFFF' : '#B79CED'}
                            />
                          </g>
                        );
                      })}

                      {/* Nairobi, Kenya origin glow & beacon */}
                      <circle cx="172" cy="156" r="24" fill="url(#mm-kenya-glow)" />
                      <circle cx="172" cy="156" r="8.5" fill="none" stroke="#F4A2B8" strokeWidth="1.2" opacity="0.8" />
                      <circle cx="172" cy="156" r="4.5" fill="#FFE4EC" stroke="#C81D4E" strokeWidth="1.8" />
                    </svg>
                  </div>
                )}

                {/* Active Country Opportunity Readout + Quick Country Switcher */}
                <div className="relative z-10 border-t border-white/10 bg-[#0D0D13]/95 px-4 py-3 sm:px-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 sm:flex-nowrap">
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-xs font-semibold text-white truncate">
                        {selectedHub.city}, {selectedHub.country}
                      </p>
                      <p className="mt-0.5 text-[13px] text-[#D9D9E0]/78 truncate">
                        {selectedHub.opportunities[language]}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      {mountScene && !reducedMotion && (
                        <button
                          type="button"
                          onClick={() => setAutoRotate((prev) => !prev)}
                          aria-pressed={!autoRotate}
                          aria-label={autoRotate ? 'Pause globe rotation' : 'Resume globe rotation'}
                          className="action-link action-subtle inline-flex items-center gap-1 text-[13px] font-medium sm:whitespace-nowrap"
                        >
                          {autoRotate ? (
                            <Pause className="h-3 w-3" aria-hidden="true" />
                          ) : (
                            <Play className="h-3 w-3" aria-hidden="true" />
                          )}
                          <span>{autoRotate ? 'Pause' : 'Rotate'}</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={handleFocusKenya}
                        className="action-link action-subtle text-[13px] font-medium sm:whitespace-nowrap"
                      >
                        <span>{hero.globeResetKenyaBtn}</span>
                      </button>
                    </div>
                  </div>

                  <div className="mt-2 flex items-center gap-4 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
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
                          aria-pressed={active}
                          className="action-link action-subtle text-[13px] font-medium whitespace-nowrap"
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
                  <picture className="pointer-events-none absolute inset-0 block h-full w-full">
                    <source media="(max-width: 767px)" srcSet={KENYA_HORIZON_MOBILE_WEBP} type="image/webp" />
                    <source srcSet={KENYA_HORIZON_WEBP} type="image/webp" />
                    <img
                      src={KENYA_HORIZON_IMAGE}
                      alt="Nairobi Kenya twilight skyline blended in deep obsidian and burgundy tones"
                      width={1376}
                      height={768}
                      loading="eager"
                      decoding="async"
                      fetchPriority="high"
                      referrerPolicy="no-referrer"
                      onError={() => setKenyaImgFailed(true)}
                      className="h-full w-full object-cover object-[50%_58%] opacity-55 mix-blend-lighten"
                    />
                  </picture>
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
                      <p className="inline-flex items-center gap-1.5 text-[13px] font-medium tracking-[0.14em] text-[#D9D9E0]/80 uppercase">
                        <MapPin className="h-3 w-3 shrink-0 text-[#C81D4E]" aria-hidden="true" />
                        <span>{hero.kenyaRegionTag}</span>
                      </p>
                      <div className="mt-1 flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                        <h3 className="font-display text-lg font-bold tracking-tight text-white sm:text-xl">
                          {hero.kenyaTitle}
                        </h3>
                        <span className="font-mono text-[13px] text-[#D9D9E0]/75 tabular-nums">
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
                      aria-label={`${CONTACT_INFO.firstName} ${CONTACT_INFO.lastName}, ${about.portraitCaptionRole}`}
                      className="group relative h-[72px] w-[72px] shrink-0 overflow-hidden rounded-2xl bg-[#14131B] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.985] sm:h-20 sm:w-20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B79CED]"
                    >
                      <div className="relative h-full w-full overflow-hidden rounded-[13px]">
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
                              className="h-full w-full object-cover object-top"
                            />
                          </picture>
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
      </div>
    </section>
  );
}
