import { useEffect, useRef, useState } from 'react';
import { usePortfolioContent } from '../hooks/usePortfolioContent';
import { useSpatialMotion } from '../hooks/useSpatialMotion';
import { TiltCard } from './TiltCard';

const WEBP_POSTER_MAP: Record<string, string> = {
  '/src/assets/images/kenya_nairobi_horizon_1795935344137.jpg': '/assets/optimized/kenya-horizon-hero.webp',
  '/src/assets/images/beyond_the_code_editorial_1795929491064.jpg': '/assets/optimized/beyond-editorial.webp',
  '/src/assets/images/project_polypharm_ade_1795929490381.jpg': '/assets/optimized/project-polypharm-ade.webp',
  '/src/assets/images/spatial_environment_backdrop_1795929492397.jpg': '/assets/optimized/spatial-backdrop.webp',
};

function LoopingGalleryMedia({
  videoSrc,
  posterSrc,
  alt,
  reducedMotion,
  enableVideoLoop,
}: {
  videoSrc: string;
  posterSrc: string;
  alt: string;
  reducedMotion: boolean;
  enableVideoLoop: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const shouldRenderVideo = enableVideoLoop && !reducedMotion && !videoFailed;
  const webpPoster = WEBP_POSTER_MAP[posterSrc];

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !shouldRenderVideo) return;

    el.muted = true;
    el.defaultMuted = true;

    const tryPlay = () => {
      const playPromise = el.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Browser autoplay policy blocked; poster remains visible gracefully
        });
      }
    };

    if (typeof IntersectionObserver === 'undefined') {
      tryPlay();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        if (visible) {
          tryPlay();
        } else {
          el.pause();
        }
      },
      { rootMargin: '140px 0px', threshold: 0.05 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      el.pause();
    };
  }, [videoSrc, shouldRenderVideo]);

  if (shouldRenderVideo) {
    return (
      <video
        ref={videoRef}
        src={videoSrc}
        poster={webpPoster ?? posterSrc}
        loop
        muted
        playsInline
        preload="none"
        disablePictureInPicture
        aria-label={alt}
        onError={() => setVideoFailed(true)}
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
      />
    );
  }

  if (!imgFailed) {
    return (
      <picture className="block h-full w-full">
        {webpPoster && <source srcSet={webpPoster} type="image/webp" />}
        <img
          src={posterSrc}
          alt={alt}
          width={1200}
          height={896}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </picture>
    );
  }

  return (
    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#290813] via-[#15151B] to-[#09090D] p-4" />
  );
}

export function BeyondSection() {
  const beyond = usePortfolioContent().beyond;
  const { reducedMotion, isDesktopFinePointer, enableScrollReveal } = useSpatialMotion();
  const sectionRef = useRef<HTMLElement | null>(null);

  const gallery = beyond.gallery;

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
          animateScrollReveal('.beyond-header', profile, {
            y: Math.round(profile.yOffset * 0.8),
          });

          animateScrollReveal('.beyond-gallery-card', profile, {
            trigger: '.beyond-gallery-grid',
            y: Math.round(profile.yOffset * 0.8),
            scale: profile.scaleFrom,
            stagger: profile.stagger,
          });

          animateScrollReveal('.beyond-note-card', profile, {
            trigger: '.beyond-notes-col',
            y: Math.round(profile.yOffset * 0.8),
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
      id="beyond"
      className="relative z-20 scroll-mt-24 overflow-x-clip px-4 py-12 sm:px-6 sm:py-20 lg:px-8 lg:py-28"
    >
      <div
        style={{ contain: 'layout paint' }}
        className="mb-8 overflow-hidden border-y border-white/10 py-3.5 sm:mb-14 lg:mb-20"
        aria-hidden="true"
      >
        <div
          className={`flex w-max items-center gap-10 text-xs tracking-[0.22em] text-[#D9D9E0]/65 uppercase ${
            reducedMotion ? '' : 'animate-marquee'
          }`}
        >
          {Array.from({ length: 4 }).map((_, idx) => (
            <div key={idx} className="flex items-center gap-10 whitespace-nowrap">
              {beyond.marqueeText
                .split(/\s*[|·•]\s*/)
                .filter(Boolean)
                .map((phrase, pIdx) => (
                  <span key={`${idx}-${pIdx}`}>{phrase}</span>
                ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-6xl">
        <div className="beyond-header flex flex-col gap-3 border-b border-white/10 pb-6 md:flex-row md:items-end md:justify-between md:pb-8">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-[#9F83D5] uppercase">
              {beyond.sectionLabel}
            </p>
            <h2 className="mt-2 max-w-2xl font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              {beyond.heading}
            </h2>
          </div>
          <p className="font-mono text-[13px] tracking-[0.12em] text-[#D9D9E0]/70 uppercase shrink-0">
            {beyond.studioTag}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:mt-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: Compact Asymmetric Looping Motion Study Gallery */}
          <div className="space-y-4 lg:col-span-6">
            <div className="beyond-gallery-grid grid grid-cols-12 gap-4">
              {gallery.map((item, idx) => {
                const spanClass =
                  idx === 0
                    ? 'col-span-12 sm:col-span-7'
                    : idx === 1
                      ? 'col-span-12 sm:col-span-5'
                      : idx === 2
                        ? 'col-span-12 sm:col-span-5'
                        : 'col-span-12 sm:col-span-7';
                const aspectClass =
                  idx === 0
                    ? 'aspect-[16/10]'
                    : idx === 1
                      ? 'aspect-[4/3.6]'
                      : idx === 2
                        ? 'aspect-[4/3.6]'
                        : 'aspect-[16/10]';

                return (
                  <figure
                    key={item.id}
                    className={`beyond-gallery-card spatial-glass-elevated group overflow-hidden rounded-2xl p-1.5 transition-colors hover:border-white/25 ${spanClass}`}
                  >
                    <div
                      className={`relative w-full overflow-hidden rounded-xl border border-white/10 bg-[#121218] ${aspectClass}`}
                    >
                      <LoopingGalleryMedia
                        videoSrc={item.video}
                        posterSrc={item.image}
                        alt={item.imageAlt}
                        reducedMotion={reducedMotion}
                        enableVideoLoop={isDesktopFinePointer}
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090D]/90 via-[#09090D]/20 to-transparent"
                      />
                      <figcaption className="pointer-events-none absolute inset-x-3 bottom-2.5">
                        <p className="text-[12px] font-medium tracking-[0.14em] text-[#B79CED] uppercase">
                          {item.theme}
                        </p>
                        <p className="mt-0.5 line-clamp-2 text-xs leading-snug text-white/95">
                          {item.caption}
                        </p>
                      </figcaption>
                    </div>
                  </figure>
                );
              })}
            </div>

            <div className="flex flex-col gap-1 border-t border-white/[0.08] pt-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-editorial text-sm italic text-[#D9D9E0]/85">
                {beyond.photoQuote}
              </p>
              <p className="text-[13px] text-[#D9D9E0]/60 shrink-0">
                {beyond.galleryDisclaimer}
              </p>
            </div>
          </div>

          {/* Right: Editorial Inquiry & Synthesis Notes */}
          <div className="beyond-notes-col flex flex-col justify-between gap-4 lg:col-span-6">
            {beyond.notes.map((note) => (
              <div key={note.id} className="beyond-note-card">
                <TiltCard maxTiltDeg={3}>
                  <div className="spatial-glass-elevated rounded-2xl p-6 transition-colors hover:border-white/25">
                    <p className="text-xs font-medium text-[#B79CED]">
                      {note.discipline}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-bold text-white">
                      {note.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#D9D9E0]/85">
                      {note.excerpt}
                    </p>
                  </div>
                </TiltCard>
              </div>
            ))}

            <div className="beyond-note-card spatial-glass flex items-center justify-between rounded-2xl px-6 py-4">
              <div>
                <p className="text-[13px] font-medium tracking-[0.14em] text-[#D9D9E0]/70 uppercase">
                  {beyond.studioLabel}
                </p>
                <p className="mt-0.5 font-display text-sm font-semibold text-white">
                  {beyond.studioTitle}
                </p>
              </div>
              <span className="font-mono text-xs text-[#B79CED]">
                {beyond.photoCaptionTag}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
