import { useEffect, useRef, useState } from 'react';
import { Film, Loader2, Play, RotateCcw } from 'lucide-react';
import { useConsent } from '../context/ConsentContext';
import { usePortfolioContent } from '../hooks/usePortfolioContent';
import { useSpatialMotion } from '../hooks/useSpatialMotion';
import { trackAnalyticsEvent } from '../lib/analytics';

const CLOUDINARY_FILM_BASE = 'https://res.cloudinary.com/aqav879z/video/upload';
export const PORTFOLIO_FILM_VERSION = 'v1798539704';
const CLOUDINARY_FILM_ID = `${PORTFOLIO_FILM_VERSION}/Michael_Muriuki_Portfolio_Showcase_2`;

// Exact canonical uploaded MP4 URL (final fallback if HLS or a transformed MP4 ever fails)
export const PORTFOLIO_FILM_ORIGINAL_URL = `${CLOUDINARY_FILM_BASE}/${CLOUDINARY_FILM_ID}.mp4`;

// Verified adaptive bitrate HLS master playlist (5 renditions: 480x270 to 1920x1080)
// Used only on browsers with native HLS playback (Safari / iOS / iPadOS) and non-constrained networks.
export const PORTFOLIO_FILM_HLS_URL = `${CLOUDINARY_FILM_BASE}/sp_auto/${CLOUDINARY_FILM_ID}.m3u8`;

// Verified H.264/AAC MP4 streams (down from 31.96 MB raw upload):
// - Desktop 1080p: ~6.67 MB (79% smaller)
// - Mobile 720p:   ~4.66 MB (85% smaller)
// - Saver 480p:    ~2.79 MB (91% smaller, 24fps eco for slow/limited connections)
export const PORTFOLIO_FILM_DESKTOP_URL = `${CLOUDINARY_FILM_BASE}/w_1920,h_1080,c_limit,vc_h264,ac_aac,fps_30,q_auto:good,f_mp4/${CLOUDINARY_FILM_ID}.mp4`;
export const PORTFOLIO_FILM_MOBILE_URL = `${CLOUDINARY_FILM_BASE}/w_1280,h_720,c_limit,vc_h264,ac_aac,fps_30,q_auto:good,f_mp4/${CLOUDINARY_FILM_ID}.mp4`;
export const PORTFOLIO_FILM_MOBILE_SAVER_URL = `${CLOUDINARY_FILM_BASE}/w_854,h_480,c_limit,vc_h264,ac_aac,fps_24,q_auto:eco,f_mp4/${CLOUDINARY_FILM_ID}.mp4`;

// Backward-compatible export aliases
export const PORTFOLIO_FILM_URL = PORTFOLIO_FILM_ORIGINAL_URL;

// Clean obsidian MM title card frame at 4s (~9.6 KB WebP, ~18 KB JPG fallback)
export const PORTFOLIO_FILM_POSTER_DESKTOP_URL = `${CLOUDINARY_FILM_BASE}/so_4,w_1280,h_720,c_limit,q_auto:good,f_webp/${CLOUDINARY_FILM_ID}.webp`;
export const PORTFOLIO_FILM_POSTER_MOBILE_URL = `${CLOUDINARY_FILM_BASE}/so_4,w_720,h_405,c_limit,q_auto:good,f_webp/${CLOUDINARY_FILM_ID}.webp`;
export const PORTFOLIO_FILM_POSTER_FALLBACK_URL = `${CLOUDINARY_FILM_BASE}/so_4,w_720,h_405,c_limit,q_auto:good,f_jpg/${CLOUDINARY_FILM_ID}.jpg`;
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

function detectNativeHlsSupport(): boolean {
  if (typeof document === 'undefined' || typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent;
  const isIOS =
    /iPad|iPhone|iPod/i.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  // Only Safari on iOS/macOS reliably implements native HLS; Chromium builds can report 'maybe' without MSE decoding.
  const isSafari = /Safari/i.test(ua) && !/Chrome|Chromium|Android|Edg|OPR|Firefox/i.test(ua);
  if (!isIOS && !isSafari) return false;

  const probe = document.createElement('video');
  const support = probe.canPlayType('application/vnd.apple.mpegurl');
  return support === 'probably' || support === 'maybe';
}

function getMp4UrlForTier(tier: VideoTier): string {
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
  const playRequestIdRef = useRef(0);
  const pendingPlayRetryRef = useRef<(() => void) | null>(null);

  const [videoTier, setVideoTier] = useState<VideoTier>(detectInitialVideoTier);
  const [nativeHlsSupported] = useState<boolean>(detectNativeHlsSupport);
  const [hlsFailed, setHlsFailed] = useState(false);
  const [originalFallback, setOriginalFallback] = useState(false);
  const [isApproaching, setIsApproaching] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [hasFirstFrame, setHasFirstFrame] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [posterUseFallback, setPosterUseFallback] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);
  const [videoError, setVideoError] = useState(false);

  const useHlsStream =
    nativeHlsSupported && !hlsFailed && !originalFallback && videoTier !== 'mobile-saver';
  const mp4FallbackUrl = originalFallback
    ? PORTFOLIO_FILM_ORIGINAL_URL
    : getMp4UrlForTier(videoTier);
  const activeVideoUrl = useHlsStream ? PORTFOLIO_FILM_HLS_URL : mp4FallbackUrl;
  const activePosterUrl = getPosterUrlForTier(videoTier, posterUseFallback);

  // Attach src only when the visitor explicitly starts playback, or approaches on non-constrained desktop.
  // On mobile, tablets, and data-saver connections, zero video bytes are requested until Play is tapped.
  const shouldAttachSrc =
    hasStarted || (isApproaching && videoTier === 'desktop' && !reducedMotion);
  const preloadStrategy: 'none' | 'metadata' =
    hasStarted ? 'metadata' : shouldAttachSrc ? 'metadata' : 'none';

  // Keep viewport/network tier reactive ONLY before a stream is attached so resizing/rotating never downloads a second stream.
  useEffect(() => {
    if (shouldAttachSrc || typeof window === 'undefined') return;
    const syncTier = () => {
      const next = detectInitialVideoTier();
      setVideoTier((prev) => (prev === next ? prev : next));
    };
    window.addEventListener('resize', syncTier, { passive: true });
    return () => window.removeEventListener('resize', syncTier);
  }, [shouldAttachSrc]);

  // Lazy-observe when the visitor approaches #discover-journey to warm DNS/TLS and attach desktop metadata safely.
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

  const clearPendingPlayRetry = () => {
    pendingPlayRetryRef.current?.();
    pendingPlayRetryRef.current = null;
  };

  useEffect(() => {
    return () => {
      clearPendingPlayRetry();
    };
  }, []);

  const fallbackFromFailedStream = (failedUrl: string): boolean => {
    if (failedUrl === PORTFOLIO_FILM_HLS_URL) {
      setHlsFailed(true);
      setIsBuffering(true);
      startElementPlayback(getMp4UrlForTier(videoTier));
      return true;
    }

    if (failedUrl !== PORTFOLIO_FILM_ORIGINAL_URL) {
      setOriginalFallback(true);
      setIsBuffering(true);
      startElementPlayback(PORTFOLIO_FILM_ORIGINAL_URL);
      return true;
    }

    return false;
  };

  const startElementPlayback = (url: string, forceReload = false) => {
    const el = videoRef.current;
    if (!el) return;

    clearPendingPlayRetry();
    const requestId = ++playRequestIdRef.current;

    // Bind preload and src synchronously inside the user-gesture call stack for reliable Android/iOS play() activation.
    // Assigning el.src already triggers the media load algorithm; calling el.load() immediately after can abort play().
    el.preload = 'metadata';
    const currentAttr = el.getAttribute('src');
    if (currentAttr !== url) {
      el.src = url;
    } else if (forceReload || el.error) {
      el.load();
    }

    const playPromise = el.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch((err: DOMException | undefined) => {
        if (playRequestIdRef.current !== requestId) return;
        const name = err?.name;

        // Chromium/WebKit can abort the very first play() when assigning src on a preload="none" element.
        // Retry once when media metadata/frames are ready so mobile/tablet users never have to tap Play twice.
        if (name === 'AbortError') {
          const isInitialLoadAbort =
            !el.error && (el.currentTime === 0 || /new load request/i.test(err?.message ?? ''));
          if (!isInitialLoadAbort || !el.paused || el.ended) return;

          const retryPlay = () => {
            clearPendingPlayRetry();
            if (playRequestIdRef.current !== requestId) return;
            if (!el.paused || el.ended || el.error) return;
            void el.play().catch((retryErr: DOMException | undefined) => {
              if (playRequestIdRef.current !== requestId) return;
              if (retryErr?.name === 'NotAllowedError') {
                setIsBuffering(false);
                setHasStarted(false);
              }
            });
          };

          if (el.readyState >= 2) {
            queueMicrotask(retryPlay);
          } else {
            el.addEventListener('canplay', retryPlay, { once: true });
            el.addEventListener('loadeddata', retryPlay, { once: true });
            pendingPlayRetryRef.current = () => {
              el.removeEventListener('canplay', retryPlay);
              el.removeEventListener('loadeddata', retryPlay);
            };
          }
          return;
        }

        if (name === 'NotAllowedError') {
          // Restore Play trigger cleanly if browser policy or Low Power Mode blocks playback.
          setIsBuffering(false);
          setHasStarted(false);
          return;
        }

        // Advance fallback chain: HLS -> tier MP4 -> exact canonical original MP4 -> error UI.
        if (fallbackFromFailedStream(url)) return;

        setIsBuffering(false);
        setVideoError(true);
      });
    }
  };

  const handleStartPlayback = () => {
    warmCloudinaryConnection();
    trackAnalyticsEvent(
      'portfolio_film_play',
      { video_tier: videoTier, delivery: useHlsStream ? 'hls' : 'mp4' },
      analyticsConsent,
    );
    setIsApproaching(true);
    setHasStarted(true);
    setIsBuffering(true);
    setVideoError(false);

    startElementPlayback(activeVideoUrl);
  };

  const handleVideoError = () => {
    if (!hasStarted) return;
    if (fallbackFromFailedStream(activeVideoUrl)) return;

    setIsBuffering(false);
    setVideoError(true);
  };

  const handleRetryPlayback = () => {
    warmCloudinaryConnection();
    setVideoError(false);
    setHasFirstFrame(false);
    setHasStarted(true);
    setIsBuffering(true);
    window.requestAnimationFrame(() => {
      startElementPlayback(
        originalFallback ? PORTFOLIO_FILM_ORIGINAL_URL : getMp4UrlForTier(videoTier),
        true,
      );
    });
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
                    data-video-version={PORTFOLIO_FILM_VERSION}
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
                    onStalled={() => {
                      if (hasStarted) setIsBuffering(true);
                    }}
                    onPause={() => {
                      setIsBuffering(false);
                    }}
                    onEnded={() => {
                      setIsBuffering(false);
                    }}
                    onError={handleVideoError}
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
                        className="h-full w-full bg-[#000000] object-contain"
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
                          <span className="shrink-0 whitespace-nowrap font-mono text-[13px] font-medium text-[#A3A3A3] tabular-nums sm:text-xs">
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
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleRetryPlayback}
                      className="action-link action-secondary text-xs tracking-[0.08em] uppercase"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Try Again</span>
                    </button>
                    <a
                      href={PORTFOLIO_FILM_ORIGINAL_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="action-link action-primary text-xs tracking-[0.08em] uppercase"
                    >
                      <span>{film.openDirectLabel}</span>
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
