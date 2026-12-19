import { BrandLogo } from './BrandLogo';
import { ThemeToggle } from './ThemeToggle';

interface LandingPageProps {
  onEnterPortfolio: (sectionId?: string) => void;
}

export function LandingPage({ onEnterPortfolio }: LandingPageProps) {
  return (
    <div className="relative min-h-[100dvh] w-full bg-black text-white">
      {/* Mobile-safe fixed background layer (stays anchored while content scrolls vertically) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-black"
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
            className="h-full w-full object-cover object-center"
          />
        </picture>

        {/* Strong ~78-85% black overlay + subtle vertical gradient for crisp white legibility */}
        <div className="absolute inset-0 bg-black/75" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/15 to-black/45" />
      </div>

      <div className="fixed right-4 top-4 z-30 pt-[env(safe-area-inset-top)] pr-[env(safe-area-inset-right)] sm:right-6 sm:top-6">
        <ThemeToggle tone="light" />
      </div>

      <main
        id="main-content"
        className="relative z-10 flex min-h-[100dvh] w-full items-center justify-center px-6 py-12 pt-[max(3rem,env(safe-area-inset-top))] pb-[max(3rem,env(safe-area-inset-bottom))]"
      >
        <div className="mx-auto flex w-full max-w-2xl flex-col items-center text-center">
          {/* 1. Custom MM Monogram Logo */}
          <BrandLogo variant="mark" size="lg" tone="light" />

          {/* 2. Small Uppercase Eyebrow */}
          <p className="mt-8 text-[13px] font-medium tracking-[0.28em] text-white/75 uppercase sm:text-xs">
            PERSONAL PORTFOLIO
          </p>

          {/* 3. Main Brand Name */}
          <h1 className="mt-3.5 font-display text-3xl font-extrabold tracking-[0.06em] text-white sm:text-5xl md:text-6xl">
            MICHAEL MURIUKI
          </h1>

          {/* 4. Subtitle */}
          <p className="mt-4 text-[13px] font-medium tracking-[0.18em] text-white/75 uppercase sm:text-xs sm:tracking-[0.22em]">
            TECHNOLOGY, AI &amp; PHARMACEUTICAL SCIENCES
          </p>

          {/* Restrained Hairline Divider */}
          <div
            aria-hidden="true"
            className="mt-7 h-px w-12 bg-white/30"
          />

          {/* 5. Short Tagline */}
          <p className="mt-7 max-w-lg font-editorial text-lg italic leading-relaxed text-white sm:text-2xl">
            Building Ideas. Engineering Possibilities. Creating Impact.
          </p>

          {/* Entry Action (crawlable anchor preserving SPA navigation) */}
          <div className="mt-10">
            <a
              href="/portfolio"
              onClick={(e) => {
                e.preventDefault();
                onEnterPortfolio();
              }}
              className="action-link action-primary text-xs font-medium tracking-[0.14em] uppercase"
            >
              <span>Open Portfolio</span>
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
