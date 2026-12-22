import { useEffect } from 'react';
import { BrandLogo } from './BrandLogo';
import { ThemeToggle } from './ThemeToggle';

interface LandingPageProps {
  onEnterPortfolio: (sectionId?: string) => void;
}

export function LandingPage({ onEnterPortfolio }: LandingPageProps) {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('landing-active');
    window.scrollTo({ top: 0, behavior: 'auto' });

    return () => {
      root.classList.remove('landing-active');
    };
  }, []);

  return (
    <div className="landing-viewport relative w-full overflow-x-clip overscroll-none bg-black text-white">
      {/* Static full-bleed background layer anchored to the landing container (no fixed viewport resize jump, no parallax, no zoom) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-black"
      >
        <picture className="block h-full w-full">
          <source
            media="(max-width: 767px)"
            srcSet="/assets/photos/landing-architecture-mobile.webp"
            type="image/webp"
          />
          <source
            srcSet="/assets/photos/landing-architecture.webp"
            type="image/webp"
          />
          <img
            src="/assets/photos/landing-architecture.jpg"
            alt=""
            width={1600}
            height={1067}
            fetchPriority="high"
            decoding="async"
            className="block h-full w-full select-none object-cover object-center"
          />
        </picture>

        {/* Strong ~78-85% black overlay + subtle vertical gradient for crisp white legibility */}
        <div className="absolute inset-0 bg-black/75" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/15 to-black/45" />
      </div>

      {/* Theme toggle anchored statically to the top-right corner of the landing canvas */}
      <div className="absolute right-3 top-3 z-30 pt-[env(safe-area-inset-top)] pr-[env(safe-area-inset-right)] sm:right-6 sm:top-5">
        <ThemeToggle tone="light" />
      </div>

      {/* Static CSS Grid container centered horizontally & vertically within 100svh (with 100vh fallback) */}
      <main
        id="main-content"
        className="landing-viewport landing-main relative z-10 grid w-full grid-cols-1 place-items-center pt-[max(3.25rem,calc(env(safe-area-inset-top)+2.75rem))] pb-[max(4rem,calc(env(safe-area-inset-bottom)+3.5rem),calc(min(var(--cookie-banner-offset,0px),17rem)+4.25rem))] pl-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))] transition-[padding-bottom] duration-300 ease-out sm:pt-[max(5rem,calc(env(safe-area-inset-top)+4rem))] sm:pb-[max(5rem,calc(env(safe-area-inset-bottom)+4rem),calc(min(var(--cookie-banner-offset,0px),12rem)+1.5rem))] sm:pl-[max(1.5rem,env(safe-area-inset-left))] sm:pr-[max(1.5rem,env(safe-area-inset-right))]"
      >
        <div className="mx-auto flex w-full max-w-2xl min-w-0 flex-col items-center text-center">
          {/* 1. Personal MM Monogram Logo */}
          <div className="flex w-full justify-center">
            <BrandLogo variant="mark" size="lg" tone="light" />
          </div>

          {/* 2. Eyebrow Label (pl compensates trailing letter-spacing for optical centering) */}
          <p className="landing-eyebrow mt-6 w-full text-center font-sans text-[clamp(0.7rem,2.4vw,0.8rem)] font-medium leading-snug tracking-[0.24em] pl-[0.24em] text-white/75 uppercase sm:mt-8">
            PERSONAL PORTFOLIO
          </p>

          {/* 3. Main Brand Name */}
          <h1 className="mt-3 w-full text-center font-display text-[clamp(1.75rem,7.2vw,3.875rem)] font-extrabold leading-[1.08] tracking-[0.06em] pl-[0.06em] text-white [text-wrap:balance] sm:mt-3.5">
            MICHAEL MURIUKI
          </h1>

          {/* 4. Subtitle */}
          <p className="mt-3.5 w-full max-w-[36rem] text-center font-sans text-[clamp(0.7rem,2.3vw,0.82rem)] font-medium leading-relaxed tracking-[0.16em] pl-[0.16em] text-white/75 uppercase [text-wrap:balance] sm:mt-4 sm:tracking-[0.2em] sm:pl-[0.2em]">
            TECHNOLOGY, AI &amp; PHARMACEUTICAL SCIENCES
          </p>

          {/* Restrained Hairline Divider */}
          <div
            aria-hidden="true"
            className="landing-divider mx-auto mt-6 h-px w-12 shrink-0 bg-white/30 sm:mt-7"
          />

          {/* 5. Tagline */}
          <p className="landing-tagline mt-6 w-full max-w-lg text-center font-editorial text-[clamp(1.125rem,4.5vw,1.625rem)] italic leading-relaxed text-white [text-wrap:balance] sm:mt-7">
            Building Ideas. Engineering Possibilities. Creating Impact.
          </p>

          {/* 6. Primary Entry CTA */}
          <div className="landing-cta mt-8 flex w-full justify-center sm:mt-10">
            <a
              href="/portfolio"
              onClick={(e) => {
                e.preventDefault();
                onEnterPortfolio();
              }}
              className="action-link action-primary text-xs font-medium tracking-[0.14em] uppercase whitespace-nowrap"
            >
              <span>Open Portfolio</span>
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
