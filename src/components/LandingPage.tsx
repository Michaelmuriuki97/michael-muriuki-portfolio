import { BrandLogo } from './BrandLogo';

interface LandingPageProps {
  onEnterPortfolio: (sectionId?: string) => void;
}

export function LandingPage({ onEnterPortfolio }: LandingPageProps) {
  return (
    <main
      id="main-content"
      className="flex min-h-[100dvh] w-full items-center justify-center bg-[#000000] px-6 py-12"
    >
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center text-center">
        {/* 1. Custom MM Monogram Logo */}
        <BrandLogo variant="mark" size="lg" />

        {/* 2. Small Uppercase Eyebrow */}
        <p className="mt-8 text-[13px] font-medium tracking-[0.28em] text-[#A3A3A3] uppercase sm:text-xs">
          PERSONAL PORTFOLIO
        </p>

        {/* 3. Main Brand Name */}
        <h1 className="mt-3.5 font-display text-3xl font-extrabold tracking-[0.06em] text-[#FFFFFF] sm:text-5xl md:text-6xl">
          MICHAEL MURIUKI
        </h1>

        {/* 4. Subtitle */}
        <p className="mt-4 text-[13px] font-medium tracking-[0.18em] text-[#A3A3A3] uppercase sm:text-xs sm:tracking-[0.22em]">
          TECHNOLOGY, AI &amp; PHARMACEUTICAL SCIENCES
        </p>

        {/* Restrained Hairline Divider */}
        <div
          aria-hidden="true"
          className="mt-7 h-px w-12 bg-white/20"
        />

        {/* 5. Short Tagline */}
        <p className="mt-7 max-w-lg font-editorial text-lg italic leading-relaxed text-[#FFFFFF] sm:text-2xl">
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
            className="action-link action-primary text-xs font-semibold tracking-[0.18em] uppercase"
          >
            <span>OPEN PORTFOLIO</span>
          </a>
        </div>
      </div>
    </main>
  );
}
