import { BrandLogo } from './BrandLogo';
import { ThemeToggle } from './ThemeToggle';

interface LandingPageProps {
  onEnterPortfolio: (sectionId?: string) => void;
}

export function LandingPage({ onEnterPortfolio }: LandingPageProps) {
  return (
    <main
      id="main-content"
      className="relative flex min-h-[100dvh] w-full items-center justify-center bg-[var(--bg-primary)] px-6 py-12 text-[var(--fg-primary)] transition-colors duration-200"
    >
      <div className="fixed right-4 top-4 z-30 sm:right-6 sm:top-6">
        <ThemeToggle />
      </div>

      <div className="mx-auto flex w-full max-w-2xl flex-col items-center text-center">
        {/* 1. Custom MM Monogram Logo */}
        <BrandLogo variant="mark" size="lg" />

        {/* 2. Small Uppercase Eyebrow */}
        <p className="mt-8 text-[13px] font-medium tracking-[0.28em] text-[var(--fg-secondary)] uppercase sm:text-xs">
          PERSONAL PORTFOLIO
        </p>

        {/* 3. Main Brand Name */}
        <h1 className="mt-3.5 font-display text-3xl font-extrabold tracking-[0.06em] text-[var(--fg-primary)] sm:text-5xl md:text-6xl">
          MICHAEL MURIUKI
        </h1>

        {/* 4. Subtitle */}
        <p className="mt-4 text-[13px] font-medium tracking-[0.18em] text-[var(--fg-secondary)] uppercase sm:text-xs sm:tracking-[0.22em]">
          TECHNOLOGY, AI &amp; PHARMACEUTICAL SCIENCES
        </p>

        {/* Restrained Hairline Divider */}
        <div
          aria-hidden="true"
          className="mt-7 h-px w-12 bg-[var(--border-strong)]"
        />

        {/* 5. Short Tagline */}
        <p className="mt-7 max-w-lg font-editorial text-lg italic leading-relaxed text-[var(--fg-primary)] sm:text-2xl">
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
  );
}
