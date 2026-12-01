import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Film, Play } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PORTFOLIO_CONTENT } from '../data/portfolio';
import { useSpatialMotion } from '../hooks/useSpatialMotion';
import {
  animateScrollReveal,
  ensureGsapRegistered,
  getGsapMotionProfile,
  gsap,
} from '../lib/gsap';

export const PORTFOLIO_FILM_URL =
  'https://res.cloudinary.com/aqav879z/video/upload/w_1280,c_limit/q_auto:good/f_auto/v1795962404/Michael_Muriuki_Portfolio_Film_93.5_MB.mp4';

export const PORTFOLIO_FILM_POSTER_URL =
  'https://res.cloudinary.com/aqav879z/video/upload/so_2,w_1280,c_limit,q_auto:good,f_auto/v1795962404/Michael_Muriuki_Portfolio_Film_93.5_MB.jpg';

export function DiscoverFilmSection() {
  const { language } = useLanguage();
  const film = PORTFOLIO_CONTENT[language].discoverFilm;
  const { reducedMotion } = useSpatialMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [isNearViewport, setIsNearViewport] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    ensureGsapRegistered();
    const profile = getGsapMotionProfile(reducedMotion);

    const ctx = gsap.context(() => {
      animateScrollReveal('.film-header', profile, {
        y: Math.round(profile.yOffset * 0.8),
      });
      animateScrollReveal('.film-frame', profile, {
        y: profile.yOffset,
        scale: profile.scaleFrom,
        delay: 0.06,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || isNearViewport) return;

    if (typeof IntersectionObserver === 'undefined') {
      setIsNearViewport(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: '240px 0px', threshold: 0.01 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isNearViewport]);

  const shouldAttachSource = isNearViewport || hasStarted;

  const handleStartPlayback = () => {
    setIsNearViewport(true);
    setHasStarted(true);

    const el = videoRef.current;
    if (!el) return;

    if (!el.getAttribute('src')) {
      el.src = PORTFOLIO_FILM_URL;
      el.load();
    }

    const playPromise = el.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Native controls remain visible if browser blocks programmatic start
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="discover-journey"
      aria-labelledby="discover-journey-heading"
      className="relative z-20 scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="film-header mb-10 flex flex-col gap-3 border-b border-white/10 pb-7 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.18em] text-[#8063B5] uppercase">
              <Film className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{film.eyebrow}</span>
            </p>
            <h2
              id="discover-journey-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]"
            >
              {film.heading}
            </h2>
          </div>

          <p className="text-sm font-medium tracking-[0.04em] text-[#D9D9E0]/80 sm:text-base md:text-right">
            {film.subtitle}
          </p>
        </div>

        {/* Cinematic Glass Frame Container */}
        <div className="film-frame relative mx-auto max-w-5xl">
          {/* Subtle Cinematic Burgundy + Violet Ambient Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 -z-10 rounded-[2.25rem] bg-[radial-gradient(circle_at_30%_25%,rgba(74,7,31,0.42)_0%,rgba(128,99,181,0.2)_48%,transparent_78%)] opacity-80"
          />

          {/* Subtle Architectural Corner Frame Accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-2.5 -top-2.5 hidden h-20 w-20 rounded-2xl border border-white/12 bg-white/[0.02] lg:block"
          />

          <div className="spatial-glass-elevated relative overflow-hidden rounded-2xl border border-white/16 bg-[#0C0C12] p-2 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.92)] sm:rounded-3xl sm:p-3">
            {/* Top Specular Edge Hairline */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-8 top-0 z-20 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
            />

            <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/12 bg-[#09090D] sm:rounded-2xl">
              {!videoError ? (
                <>
                  <video
                    ref={videoRef}
                    src={shouldAttachSource ? PORTFOLIO_FILM_URL : undefined}
                    poster={
                      shouldAttachSource && !posterFailed
                        ? PORTFOLIO_FILM_POSTER_URL
                        : undefined
                    }
                    controls
                    playsInline
                    preload="none"
                    aria-label={film.videoAriaLabel}
                    onPlay={() => setHasStarted(true)}
                    onError={() => {
                      if (shouldAttachSource) setVideoError(true);
                    }}
                    className="h-full w-full bg-[#09090D] object-contain"
                  />

                  {/* Lightweight Lazy-Loaded Poster Overlay + Centered Play Button */}
                  {!hasStarted && (
                    <button
                      type="button"
                      onClick={handleStartPlayback}
                      aria-label={film.playLabel}
                      className="group absolute inset-0 z-10 flex w-full cursor-pointer flex-col items-center justify-center overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#8063B5]"
                    >
                      {!posterFailed ? (
                        <img
                          src={PORTFOLIO_FILM_POSTER_URL}
                          alt={film.videoAriaLabel}
                          width={1280}
                          height={720}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          onError={() => setPosterFailed(true)}
                          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                        />
                      ) : (
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(74,7,31,0.58)_0%,rgba(41,8,19,0.52)_42%,#09090D_85%)]"
                        />
                      )}

                      {/* Refined Dark Burgundy Cinematic Vignette */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#09090D]/85 via-[#290813]/25 to-[#09090D]/35 transition-opacity duration-300 group-hover:opacity-90"
                      />

                      {/* Centered Glass & Burgundy Play Button */}
                      <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border border-white/35 bg-[#4A071F]/90 text-white shadow-[0_0_45px_rgba(128,99,181,0.45)] transition-all duration-300 group-hover:scale-105 group-hover:border-white/60 group-hover:bg-[#660c2c] sm:h-20 sm:w-20">
                        <Play
                          className="ml-1 h-7 w-7 fill-white text-white sm:h-8 sm:w-8"
                          aria-hidden="true"
                        />
                      </span>

                      {/* Subtle Bottom Metadata Strip */}
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4">
                        <span className="text-xs font-medium tracking-[0.12em] text-white/90 uppercase sm:text-[13px]">
                          {film.captionLabel}
                        </span>
                        <span className="font-mono text-[11px] font-medium text-[#D9D9E0]/85 tabular-nums sm:text-xs">
                          {film.durationLabel}
                        </span>
                      </div>
                    </button>
                  )}
                </>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-[#100D14] p-6 text-center">
                  <p className="max-w-md text-sm text-[#D9D9E0]/85">
                    {film.errorFallback}
                  </p>
                  <a
                    href={PORTFOLIO_FILM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/20 bg-[#4A071F] px-5 py-2.5 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-[#660c2c]"
                  >
                    <span>{film.openDirectLabel}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
