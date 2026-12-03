import { BrandLogo } from './BrandLogo';

interface LandingPageProps {
  onEnterPortfolio: (sectionId?: string) => void;
}

export function LandingPage({ onEnterPortfolio }: LandingPageProps) {
  return (
    <main
      id="main-content"
      className="flex min-h-[100dvh] w-full items-center justify-center bg-[#09090D] bg-[radial-gradient(circle_at_50%_42%,rgba(74,7,31,0.55)_0%,rgba(41,8,19,0.52)_34%,#09090D_78%)] px-6 py-12"
    >
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center text-center">
        {/* 1. Custom MM Monogram Logo */}
        <BrandLogo variant="mark" size="lg" />

        {/* 2. Small Uppercase Eyebrow */}
        <p className="mt-7 text-[13px] font-medium tracking-[0.3em] text-[#B79CED] uppercase sm:text-xs">
          PERSONAL PORTFOLIO
        </p>

        {/* 3. Main Brand Name */}
        <h1 className="mt-3.5 font-display text-3xl font-extrabold tracking-[0.06em] text-silver-luminous sm:text-5xl md:text-6xl">
          MICHAEL MURIUKI
        </h1>

        {/* 4. Subtitle */}
        <p className="mt-4 text-[13px] font-medium tracking-[0.18em] text-[#D9D9E0]/80 uppercase sm:text-xs sm:tracking-[0.22em]">
          TECHNOLOGY, AI &amp; PHARMACEUTICAL SCIENCES
        </p>

        {/* Restrained Hairline Divider */}
        <div
          aria-hidden="true"
          className="mt-6 h-px w-16 bg-gradient-to-r from-transparent via-[#8063B5]/70 to-transparent"
        />

        {/* 5. Short Tagline */}
        <p className="mt-6 max-w-lg font-editorial text-lg italic leading-relaxed text-[#D9D9E0]/90 sm:text-2xl">
          Building Ideas. Engineering Possibilities. Creating Impact.
        </p>

        {/* 6. Single Entry Action (crawlable anchor preserving SPA navigation) */}
        <div className="mt-9">
          <a
            href="/portfolio"
            onClick={(e) => {
              e.preventDefault();
              onEnterPortfolio();
            }}
            className="btn-base btn-primary min-h-[48px] px-8 py-3.5 text-xs tracking-[0.18em] uppercase"
          >
            <span>OPEN PORTFOLIO</span>
          </a>
        </div>
      </div>
    </main>
  );
}
