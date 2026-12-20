import { useEffect, useId, useRef, useState } from 'react';
import { usePortfolioContent } from '../hooks/usePortfolioContent';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface SemicirclePhoto {
  id: string;
  src: string;
  alt: string;
  objectPosition: string;
  narration: string;
  narrationClass: string;
  scrimClass: string;
}

const BEYOND_PHOTOS: SemicirclePhoto[] = [
  {
    id: 'kenya-horizons',
    src: '/assets/photos/beyond-kenya.webp',
    alt: 'Wild elephants grazing beneath acacia trees in Amboseli National Park, Kenya, with mist and Mount Kilimanjaro in the distance',
    objectPosition: '28% 58%',
    narration: 'Rooted in Kenya',
    narrationClass: 'left-[13%] top-[69%] max-w-[54%] text-left',
    scrimClass: 'inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-black/75 via-black/35 to-transparent',
  },
  {
    id: 'spatial-craft',
    src: '/assets/photos/beyond-architecture.webp',
    alt: 'Sweeping white curved architectural interior with glass railings and warm recessed lighting',
    objectPosition: 'center center',
    narration: 'Form & craft',
    narrationClass: 'right-[14%] top-[69%] max-w-[54%] text-right',
    scrimClass: 'inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-black/75 via-black/35 to-transparent',
  },
  {
    id: 'scientific-inquiry',
    src: '/assets/photos/beyond-science.webp',
    alt: 'Botanical specimens arranged in glass laboratory flasks in natural daylight',
    objectPosition: 'center 70%',
    narration: 'Scientific inquiry',
    narrationClass: 'right-[14%] top-[24%] max-w-[56%] text-right',
    scrimClass: 'inset-x-0 top-0 h-[52%] bg-gradient-to-b from-black/70 via-black/30 to-transparent',
  },
];

function FacetedDisc({
  colorA,
  colorB,
  className = '',
}: {
  colorA: string;
  colorB: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <circle cx="50" cy="50" r="50" fill={colorA} />
      <path d="M 14.6 14.6 A 50 50 0 0 1 85.4 85.4 L 50 50 Z" fill={colorB} />
    </svg>
  );
}

function ClippedPhoto({
  photo,
  clipId,
}: {
  photo: SemicirclePhoto;
  clipId: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className="relative h-full w-full">
      <div
        style={{ clipPath: `url(#${clipId})` }}
        className="relative h-full w-full overflow-hidden bg-[var(--bg-secondary)]"
      >
        {!failed ? (
          <img
            src={photo.src}
            alt={photo.alt}
            width={1000}
            height={667}
            loading="lazy"
            decoding="async"
            style={{ objectPosition: photo.objectPosition }}
            onError={() => setFailed(true)}
            className="block h-full w-full select-none object-cover"
          />
        ) : (
          <div
            aria-hidden="true"
            className="h-full w-full bg-[var(--bg-elevated)]"
          />
        )}

        {/* Subtle gradient scrim purely behind the narration text for crisp readability */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute ${photo.scrimClass}`}
        />

        <figcaption
          className={`pointer-events-none absolute font-editorial text-[clamp(0.8125rem,1.4vw,1.0625rem)] italic leading-tight tracking-[0.02em] text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.65)] ${photo.narrationClass}`}
        >
          {photo.narration}
        </figcaption>
      </div>
    </figure>
  );
}

export function BeyondSection() {
  const beyond = usePortfolioContent().beyond;
  const reducedMotion = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [revealed, setRevealed] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return true;
    return !('IntersectionObserver' in window);
  });

  const uid = useId().replace(/:/g, '');
  const clipTop = `${uid}-semi-top`;
  const clipMid = `${uid}-semi-mid`;
  const clipBot = `${uid}-semi-bot`;

  useEffect(() => {
    if (reducedMotion) {
      setRevealed(true);
      return;
    }
    if (revealed) return;

    const el = sectionRef.current;
    if (!el || typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setRevealed(true);
      return;
    }

    // Reveal immediately if user jumped directly to or past the section
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion, revealed]);

  const revealClass = (variant: string) =>
    `beyond-reveal beyond-${variant}${revealed || reducedMotion ? ' is-revealed' : ''}`;

  return (
    <section
      ref={sectionRef}
      id="beyond"
      aria-labelledby="beyond-heading"
      className="relative z-20 scroll-mt-24 overflow-x-clip bg-[var(--bg-primary)] px-4 pb-20 pt-28 sm:px-6 sm:pb-24 sm:pt-36 lg:px-8 lg:pb-32 lg:pt-48"
    >
      {/* Shared normalized SVG clip paths (scale cleanly on real lazy-loaded HTML images) */}
      <svg
        width="0"
        height="0"
        aria-hidden="true"
        className="pointer-events-none absolute"
      >
        <defs>
          {/* Top semicircle: flat edge upper-right, rounded arc down-left */}
          <clipPath id={clipTop} clipPathUnits="objectBoundingBox">
            <path d="M 0.8830 0.8214 A 0.5 0.5 0 0 1 0.1170 0.1786 Z" />
          </clipPath>
          {/* Middle semicircle: flat edge upper-left, rounded arc down-right */}
          <clipPath id={clipMid} clipPathUnits="objectBoundingBox">
            <path d="M 0.8716 0.1654 A 0.5 0.5 0 0 1 0.1284 0.8346 Z" />
          </clipPath>
          {/* Bottom semicircle: flat edge lower-left, rounded dome up-right */}
          <clipPath id={clipBot} clipPathUnits="objectBoundingBox">
            <path d="M 0.1284 0.1654 A 0.5 0.5 0 0 1 0.8716 0.8346 Z" />
          </clipPath>
        </defs>
      </svg>

      <div className="mx-auto max-w-5xl">
        {/* Single responsive canvas: vertical editorial flow on mobile/tablet, sculpted S-curve on desktop */}
        <div className="relative mx-auto flex w-full flex-col lg:block lg:aspect-[1000/1040] lg:max-w-[960px]">
          {/* Single Heading & Subtitle (flows top on mobile/tablet, sits in lower-right negative space on desktop) */}
          <div
            className={`${revealClass('reveal--copy')} relative z-20 mb-20 text-center sm:mb-28 lg:absolute lg:right-0 lg:top-[58%] lg:mb-0 lg:w-[32%] lg:max-w-[305px] lg:text-left`}
          >
            <h2
              id="beyond-heading"
              className="font-display text-3xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-4xl [text-wrap:balance]"
            >
              {beyond.sectionLabel}
            </h2>
            <p className="mt-3 font-editorial text-lg italic leading-relaxed text-[var(--fg-secondary)] sm:text-xl [text-wrap:balance]">
              {beyond.heading}
            </p>
          </div>

          {/* Desktop Sweeping Connecting Curves & Outer Concentric Hairline Arcs */}
          <svg
            viewBox="0 0 1000 1040"
            fill="none"
            aria-hidden="true"
            className={`${revealClass('loop-curves')} pointer-events-none absolute inset-0 z-0 hidden h-full w-full select-none lg:block`}
          >
            {/* Whisper-thin outer concentric architectural hairlines */}
            <path
              d="M 501 356 A 192 192 0 0 1 225 124"
              stroke="var(--border-strong)"
              strokeWidth="1.25"
            />
            <path
              d="M 625 380 A 200 200 0 0 1 346 632"
              stroke="var(--border-strong)"
              strokeWidth="1.25"
            />
            <path
              d="M 249 683 A 184 184 0 0 1 506 914"
              stroke="var(--border-strong)"
              strokeWidth="1.25"
            />

            {/* Primary burnt-orange sweeping curve connecting top disc to middle arc */}
            <path
              d="M 446 197 C 600 202, 680 302, 619 397"
              stroke="#B84700"
              strokeWidth="3.5"
              strokeLinecap="round"
            />

            {/* Secondary restrained neutral curve sweeping from bottom disc toward lower edge */}
            <path
              d="M 296 852 C 185 868, 130 940, 128 1038"
              stroke="var(--fg-muted)"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>

          {/* Sculpted 3-Stage Semicircular Photographic Sequence */}
          <div className="relative z-10 flex w-full flex-col items-center lg:contents">
            {/* Stage 1: Rooted in Kenya — continuous falling descent with one gentle bounce */}
            <div
              className={`${revealClass('loop-fall')} relative aspect-square w-[82%] max-w-[310px] self-start sm:ml-[6%] sm:max-w-[350px] lg:ml-0 lg:max-w-none lg:absolute lg:left-[22.5%] lg:top-[0.96%] lg:w-[36%]`}
            >
              <ClippedPhoto photo={BEYOND_PHOTOS[0]} clipId={clipTop} />
              <FacetedDisc
                colorA="#B84700"
                colorB="#963900"
                className="absolute left-1/2 top-1/2 h-[23.3%] w-[23.3%] -translate-x-1/2 -translate-y-1/2"
              />
            </div>

            {/* Mobile/Tablet Connecting Curve 1 */}
            <svg
              viewBox="0 0 320 56"
              fill="none"
              aria-hidden="true"
              className={`${revealClass('loop-curves')} pointer-events-none -my-3 h-14 w-full max-w-[320px] select-none lg:hidden`}
            >
              <path
                d="M 118 0 C 212 6, 250 28, 224 56"
                stroke="#B84700"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>

            {/* Stage 2: Form & craft — wide continuous side-to-side slide with subtle vertical drift */}
            <div
              className={`${revealClass('loop-mid')} relative aspect-square w-[86%] max-w-[325px] self-end sm:mr-[6%] sm:max-w-[365px] lg:mr-0 lg:max-w-none lg:absolute lg:left-[25.2%] lg:top-[25.67%] lg:w-[37.6%]`}
            >
              <ClippedPhoto photo={BEYOND_PHOTOS[1]} clipId={clipMid} />
              <FacetedDisc
                colorA="var(--beyond-disc-mono-a)"
                colorB="var(--beyond-disc-mono-b)"
                className="absolute left-1/2 top-1/2 h-[23.4%] w-[23.4%] -translate-x-1/2 -translate-y-1/2"
              />
            </div>

            {/* Mobile/Tablet Connecting Curve 2 */}
            <svg
              viewBox="0 0 320 56"
              fill="none"
              aria-hidden="true"
              className={`${revealClass('loop-curves')} pointer-events-none -my-3 h-14 w-full max-w-[320px] select-none lg:hidden`}
            >
              <path
                d="M 206 0 C 122 8, 86 28, 108 56"
                stroke="var(--fg-muted)"
                strokeWidth="2.25"
                strokeLinecap="round"
              />
            </svg>

            {/* Stage 3: Scientific inquiry — alternating continuous slide with gentle vertical float */}
            <div
              className={`${revealClass('loop-bot')} relative aspect-square w-[80%] max-w-[300px] self-start sm:ml-[6%] sm:max-w-[340px] lg:ml-0 lg:max-w-none lg:absolute lg:left-[16.3%] lg:top-[64.71%] lg:w-[34.4%]`}
            >
              <ClippedPhoto photo={BEYOND_PHOTOS[2]} clipId={clipBot} />
              <FacetedDisc
                colorA="var(--beyond-disc-stone-a)"
                colorB="var(--beyond-disc-stone-b)"
                className="absolute left-1/2 top-1/2 h-[23.3%] w-[23.3%] -translate-x-1/2 -translate-y-1/2"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
