import { useEffect, useRef, useState } from 'react';
import { Film, Loader2, Play } from 'lucide-react';
import { useConsent } from '../context/ConsentContext';
import { usePortfolioContent } from '../hooks/usePortfolioContent';
import { useSpatialMotion } from '../hooks/useSpatialMotion';
import { trackAnalyticsEvent } from '../lib/analytics';

const CLOUDINARY_FILM_BASE = 'https://res.cloudinary.com/aqav879z/video/upload';
const CLOUDINARY_FILM_ID = 'v1796487779/Portfolio_Film_v2_84_MB';

// Verified H.264/AAC MP4 streams with Fast Start (moov atom before mdat)
export const PORTFOLIO_FILM_DESKTOP_URL = `${CLOUDINARY_FILM_BASE}/w_1920,h_1080,c_limit,vc_h264,ac_aac,fps_30,q_auto:good,f_mp4/${CLOUDINARY_FILM_ID}.mp4`;
export const PORTFOLIO_FILM_MOBILE_URL = `${CLOUDINARY_FILM_BASE}/w_1280,h_720,c_limit,vc_h264,ac_aac,fps_30,q_auto:good,f_mp4/${CLOUDINARY_FILM_ID}.mp4`;
export const PORTFOLIO_FILM_MOBILE_SAVER_URL = `${CLOUDINARY_FILM_BASE}/w_1280,h_720,c_limit,vc_h264,ac_aac,fps_24,q_auto:eco,f_mp4/${CLOUDINARY_FILM_ID}.mp4`;

// Backward-compatible export aliases
export const PORTFOLIO_FILM_URL = PORTFOLIO_FILM_DESKTOP_URL;

export const PORTFOLIO_FILM_POSTER_DESKTOP_URL = `${CLOUDINARY_FILM_BASE}/so_4,w_1280,c_limit,q_auto:good,f_webp/${CLOUDINARY_FILM_ID}.webp`;
export const PORTFOLIO_FILM_POSTER_MOBILE_URL = `${CLOUDINARY_FILM_BASE}/so_4,w_720,c_limit,q_auto:good,f_webp/${CLOUDINARY_FILM_ID}.webp`;
export const PORTFOLIO_FILM_POSTER_FALLBACK_URL = `${CLOUDINARY_FILM_BASE}/so_4,w_720,c_limit,q_auto:good,f_jpg/${CLOUDINARY_FILM_ID}.jpg`;
export const PORTFOLIO_FILM_POSTER_URL = PORTFOLIO_FILM_POSTER_DESKTOP_URL;

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
}

type VideoTier = 'desktop' | 'mobile' | 'mobile-saver';

function detectInitialVideoTier(): VideoTier {
  if (typeof window === 'undefined') return 'mobile';

  const nav = navigator as Navigator & { connection?: NetworkInformationLike };
  const connection = nav.connection;
  const isConstrained = Boolean(
    connection?.saveData ||
      (connection?.effectiveType &&
        ['slow-2g', '2g', '3g'].includes(connection.effectiveType)),
  );

  const isSmallViewport =
    typeof window.matchMedia === 'function'
      ? window.matchMedia('(max-width: 767px)').matches
      : window.innerWidth < 768;

  const isCoarseTablet =
    typeof window.matchMedia === 'function'
      ? window.matchMedia('(pointer: coarse) and (max-width: 1023px)').matches
      : false;

  if (isConstrained) return 'mobile-saver';
  if (isSmallViewport || isCoarseTablet) return 'mobile';
  return 'desktop';
}

function getFilmUrlForTier(tier: VideoTier): string {
  switch (tier) {
    case 'mobile-saver':
      return PORTFOLIO_FILM_MOBILE_SAVER_URL;
    case 'mobile':
      return PORTFOLIO_FILM_MOBILE_URL;
    default:
      return PORTFOLIO_FILM_DESKTOP_URL;
  }
}

function getPosterUrlForTier(tier: VideoTier, useJpgFallback: boolean): string {
  if (useJpgFallback) return PORTFOLIO_FILM_POSTER_FALLBACK_URL;
  return tier === 'desktop'
    ? PORTFOLIO_FILM_POSTER_DESKTOP_URL
    : PORTFOLIO_FILM_POSTER_MOBILE_URL;
}

function warmCloudinaryConnection() {
  if (typeof document === 'undefined') return;
  const existing = document.querySelector(
    'link[rel="preconnect"][href="https://res.cloudinary.com"]',
  );
  if (existing) return;

  const link = document.createElement('link');
  link.rel = 'preconnect';
  link.href = 'https://res.cloudinary.com';
  link.crossOrigin = 'anonymous';
  document.head.appendChild(link);
}

export function DiscoverFilmSection() {
  const { analyticsConsent } = useConsent();
  const film = usePortfolioContent().discoverFilm;
  const { reducedMotion, enableScrollReveal } = useSpatialMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [videoTier, setVideoTier] = useState<VideoTier>(detectInitialVideoTier);
  const [isApproaching, setIsApproaching] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [hasFirstFrame, setHasFirstFrame] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [posterUseFallback, setPosterUseFallback] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);
  const [videoError, setVideoError] = useState(false);

  const activeVideoUrl = getFilmUrlForTier(videoTier);
  const activePosterUrl = getPosterUrlForTier(videoTier, posterUseFallback);

  // Attach src only once the visitor approaches the section or explicitly starts playback.
  const shouldAttachSrc = isApproaching || hasStarted;
  // On mobile or constrained networks, keep preload="none" until user taps Play to eliminate unsolicited data usage.
  const preloadStrategy: 'none' | 'metadata' =
    shouldAttachSrc && videoTier === 'desktop' ? 'metadata' : 'none';

  // Keep viewport tier reactive ONLY before video src is attached so rotating/resizing mid-watch never reloads or downloads a second stream.
  useEffect(() => {
    if (shouldAttachSrc || typeof window === 'undefined') return;
    const syncTier = () => {
      const next = detectInitialVideoTier();
      setVideoTier((prev) => (prev === next ? prev : next));
    };
    window.addEventListener('resize', syncTier, { passive: true });
    return () => window.removeEventListener('resize', syncTier);
  }, [shouldAttachSrc]);

  // Lazy-observe when the visitor approaches #discover-journey and latch permanently so scrolling away/returning never reloads.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || isApproaching) return;

    if (typeof IntersectionObserver === 'undefined') {
      warmCloudinaryConnection();
      setIsApproaching(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          warmCloudinaryConnection();
          setIsApproaching(true);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px 40px 0px', threshold: 0.01 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isApproaching]);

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
          animateScrollReveal('.film-header', profile, {
            y: Math.round(profile.yOffset * 0.8),
          });
          animateScrollReveal('.film-frame', profile, {
            y: profile.yOffset,
            scale: profile.scaleFrom,
            delay: 0.06,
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

  const handleStartPlayback = () => {
    warmCloudinaryConnection();
    trackAnalyticsEvent(
      'portfolio_film_play',
      { video_tier: videoTier },
      analyticsConsent,
    );
    setIsApproaching(true);
    setHasStarted(true);
    setIsBuffering(true);
    setVideoError(false);

    const el = videoRef.current;
    if (!el) return;

    // Bind src synchronously inside the user-gesture call stack for reliable Android/iOS play() activation.
    if (!el.getAttribute('src')) {
      el.src = activeVideoUrl;
      el.load();
    }

    const playPromise = el.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Restore Play trigger cleanly if browser policy or Low Power Mode blocks playback
        setIsBuffering(false);
        setHasStarted(false);
      });
    }
  };

  const handlePosterError = () => {
    if (!posterUseFallback) {
      setPosterUseFallback(true);
    } else {
      setPosterFailed(true);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="discover-journey"
      aria-labelledby="discover-journey-heading"
      className="relative z-20 scroll-mt-24 px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="film-header mb-6 flex flex-col gap-3 border-b border-[var(--border-subtle)] pb-5 md:mb-12 md:flex-row md:items-end md:justify-between md:pb-7">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.18em] text-[var(--fg-muted)] uppercase">
              <Film className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{film.eyebrow}</span>
            </p>
            <h2
              id="discover-journey-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-4xl [text-wrap:balance]"
            >
              {film.heading}
            </h2>
          </div>

          <p className="text-sm font-medium tracking-[0.04em] text-[var(--fg-secondary)] sm:text-base md:text-right">
            {film.subtitle}
          </p>
        </div>

        {/* Minimalist Video Frame Container */}
        <div className="film-frame relative mx-auto max-w-5xl">
          <div className="relative overflow-hidden rounded-md bg-[var(--bg-secondary)] p-1.5 sm:p-2">
            <div className="relative aspect-video w-full overflow-hidden rounded-sm bg-[#000000]">
              {!videoError ? (
                <>
                  <video
                    ref={videoRef}
                    src={shouldAttachSrc ? activeVideoUrl : undefined}
                    poster={!posterFailed ? activePosterUrl : undefined}
                    controls={hasStarted}
                    playsInline
                    preload={preloadStrategy}
                    aria-label={film.videoAriaLabel}
                    onLoadStart={() => {
                      if (hasStarted) setIsBuffering(true);
                    }}
                    onLoadedData={() => {
                      if (hasStarted) {
                        setHasFirstFrame(true);
                        setIsBuffering(false);
                      }
                    }}
                    onCanPlay={() => {
                      setIsBuffering(false);
                    }}
                    onPlaying={() => {
                      setHasStarted(true);
                      setHasFirstFrame(true);
                      setIsBuffering(false);
                    }}
                    onWaiting={() => {
                      if (hasStarted) setIsBuffering(true);
                    }}
                    onPause={() => {
                      setIsBuffering(false);
                    }}
                    onEnded={() => {
                      setIsBuffering(false);
                    }}
                    onError={() => {
                      if (hasStarted) {
                        setIsBuffering(false);
                        setVideoError(true);
                      }
                    }}
                    className={`h-full w-full bg-[#000000] object-contain transition-opacity duration-500 ${
                      hasFirstFrame ? 'opacity-100' : 'opacity-0'
                    }`}
                  />

                  {/* Lightweight Lazy-Loaded Poster Overlay + Smooth Fade to Video */}
                  <div
                    aria-hidden={hasFirstFrame}
                    className={`absolute inset-0 z-10 transition-opacity duration-500 ${
                      hasFirstFrame
                        ? 'pointer-events-none opacity-0'
                        : 'opacity-100'
                    }`}
                  >
                    {!posterFailed ? (
                      <img
                        src={activePosterUrl}
                        alt={film.videoAriaLabel}
                        width={1280}
                        height={720}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={handlePosterError}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div
                        aria-hidden="true"
                        className="h-full w-full bg-[#0A0A0A]"
                      />
                    )}

                    {/* Neutral Dark Vignette */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30"
                    />

                    {/* Clickable Play Trigger Before First Frame Renders */}
                    {!hasStarted || (!hasFirstFrame && !isBuffering) ? (
                      <>
                        <button
                          type="button"
                          onClick={handleStartPlayback}
                          aria-label={film.playLabel}
                          className="group absolute inset-0 flex w-full cursor-pointer flex-col items-center justify-center text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-[-2px]"
                        >
                          <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-black/75 text-[#FFFFFF] transition-transform duration-200 group-hover:scale-105 group-active:scale-95 sm:h-20 sm:w-20">
                            <Play
                              className="ml-1 h-8 w-8 fill-[#FFFFFF] text-[#FFFFFF] sm:h-9 sm:w-9"
                              aria-hidden="true"
                            />
                          </span>
                        </button>

                        {/* Subtle Bottom Metadata Strip */}
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4">
                          <span className="text-xs font-medium tracking-[0.12em] text-[#FFFFFF] uppercase sm:text-[15px]">
                            {film.captionLabel}
                          </span>
                          <span className="font-mono text-[13px] font-medium text-[#A3A3A3] tabular-nums sm:text-xs">
                            {film.durationLabel}
                          </span>
                        </div>
                      </>
                    ) : (
                      /* Initial Buffering Overlay Over Poster Before First Video Frame Renders */
                      <div
                        role="status"
                        aria-live="polite"
                        className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/60 backdrop-blur-[2px]"
                      >
                        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#111111] text-[#FFFFFF]">
                          <Loader2
                            className="h-6 w-6 animate-spin text-[#FFFFFF]"
                            aria-hidden="true"
                          />
                        </span>
                        <span className="text-xs font-medium tracking-[0.12em] text-[#FFFFFF] uppercase">
                          {film.loadingLabel}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Non-Blocking Mid-Stream Rebuffering Indicator */}
                  {hasStarted && hasFirstFrame && isBuffering && (
                    <div
                      role="status"
                      aria-live="polite"
                      className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
                    >
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-black/80 text-[#FFFFFF] backdrop-blur-sm">
                        <Loader2
                          className="h-5 w-5 animate-spin text-[#FFFFFF]"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  )}
                </>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-[var(--bg-secondary)] p-6 text-center">
                  <p className="max-w-md text-sm text-[var(--fg-secondary)]">
                    {film.errorFallback}
                  </p>
                  <a
                    href={activeVideoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="action-link action-primary text-xs tracking-[0.08em] uppercase"
                  >
                    <span>{film.openDirectLabel}</span>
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
