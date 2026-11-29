import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { PORTFOLIO_CONTENT } from '../data/portfolio';
import { useSpatialMotion } from '../hooks/useSpatialMotion';
import { TiltCard } from './TiltCard';

function LoopingGalleryMedia({
  videoSrc,
  posterSrc,
  alt,
  reducedMotion,
}: {
  videoSrc: string;
  posterSrc: string;
  alt: string;
  reducedMotion: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || reducedMotion || videoFailed) return;

    // Ensure muted attribute is strictly synced in DOM for reliable mobile autoplay
    el.muted = true;
    el.defaultMuted = true;
    const playPromise = el.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Browser autoplay policy blocked; keep poster/frame visible gracefully
      });
    }
  }, [videoSrc, reducedMotion, videoFailed]);

  if (!reducedMotion && !videoFailed) {
    return (
      <video
        ref={videoRef}
        src={videoSrc}
        poster={posterSrc}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        disablePictureInPicture
        aria-label={alt}
        onError={() => setVideoFailed(true)}
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
      />
    );
  }

  if (!imgFailed) {
    return (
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
    );
  }

  return (
    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#290813] via-[#15151B] to-[#09090D] p-4" />
  );
}

export function BeyondSection() {
  const { language } = useLanguage();
  const beyond = PORTFOLIO_CONTENT[language].beyond;
  const { reducedMotion } = useSpatialMotion();

  const gallery = beyond.gallery;

  return (
    <section
      id="beyond"
      className="relative z-20 scroll-mt-24 overflow-hidden px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      <div
        className="mb-16 overflow-hidden border-y border-white/10 py-3.5 sm:mb-20"
        aria-hidden="true"
      >
        <div
          className={`flex w-max items-center gap-8 text-xs tracking-[0.22em] text-[#D9D9E0]/65 uppercase ${
            reducedMotion ? '' : 'animate-marquee'
          }`}
        >
          {Array.from({ length: 4 }).map((_, idx) => (
            <span key={idx} className="whitespace-nowrap">
              {beyond.marqueeText}
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-3 border-b border-white/10 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-[#8063B5] uppercase">
              {beyond.sectionLabel}
            </p>
            <h2 className="mt-2 max-w-2xl font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              {beyond.heading}
            </h2>
          </div>
          <p className="font-mono text-[11px] tracking-[0.12em] text-[#D9D9E0]/70 uppercase shrink-0">
            {beyond.studioTag}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:mt-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: Compact Asymmetric Looping Motion Study Gallery (4 controlled-size video cards) */}
          <div className="space-y-4 lg:col-span-6">
            <div className="grid grid-cols-12 gap-4">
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
                    className={`spatial-glass-elevated group overflow-hidden rounded-2xl p-1.5 transition-colors hover:border-white/25 ${spanClass}`}
                  >
                    <div
                      className={`relative w-full overflow-hidden rounded-xl border border-white/10 bg-[#121218] ${aspectClass}`}
                    >
                      <LoopingGalleryMedia
                        videoSrc={item.video}
                        posterSrc={item.image}
                        alt={item.imageAlt}
                        reducedMotion={reducedMotion}
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090D]/90 via-[#09090D]/20 to-transparent"
                      />
                      <figcaption className="pointer-events-none absolute inset-x-3 bottom-2.5">
                        <p className="text-[10px] font-medium tracking-[0.14em] text-[#B79CED] uppercase">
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
              <p className="text-[11px] text-[#D9D9E0]/60 shrink-0">
                {beyond.galleryDisclaimer}
              </p>
            </div>
          </div>

          {/* Right: Editorial Inquiry & Synthesis Notes */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-6">
            {beyond.notes.map((note, idx) => (
              <div key={note.id}>
                <TiltCard maxTiltDeg={3}>
                  <div className="spatial-glass-elevated rounded-2xl p-6 transition-colors hover:border-white/25">
                    <div className="flex items-center justify-between text-xs text-[#D9D9E0]/75">
                      <span>{note.discipline}</span>
                      <span className="font-mono tabular-nums">0{idx + 1}</span>
                    </div>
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

            <div className="spatial-glass flex items-center justify-between rounded-2xl px-6 py-4">
              <div>
                <p className="text-[11px] font-medium tracking-[0.14em] text-[#D9D9E0]/70 uppercase">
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
