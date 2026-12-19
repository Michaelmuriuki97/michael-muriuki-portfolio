import { ArrowLeft, Compass } from 'lucide-react';
import { AppRoute, ROUTE_PATHS } from '../lib/seo';
import { BrandLogo } from './BrandLogo';

interface NotFoundPageProps {
  onNavigateRoute: (route: AppRoute, sectionId?: string) => void;
}

export function NotFoundPage({ onNavigateRoute }: NotFoundPageProps) {
  return (
    <main
      id="main-content"
      className="flex min-h-[100dvh] w-full items-center justify-center bg-[var(--bg-primary)] px-6 py-16"
    >
      <div className="mx-auto flex w-full max-w-xl flex-col items-center text-center">
        <BrandLogo variant="mark" size="md" />

        <p className="mt-7 font-mono text-xs font-medium tracking-[0.26em] text-[var(--fg-secondary)] uppercase">
          404 · Page Not Found
        </p>

        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-5xl [text-wrap:balance]">
          This route does not exist.
        </h1>

        <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
          The page you requested could not be found on Michael Muriuki’s portfolio. Return
          to the main entry page or open the full portfolio.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
          <a
            href={ROUTE_PATHS.landing}
            onClick={(e) => {
              e.preventDefault();
              onNavigateRoute('landing');
            }}
            className="action-link action-secondary text-xs tracking-[0.12em] uppercase"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Home</span>
          </a>

          <a
            href={ROUTE_PATHS.portfolio}
            onClick={(e) => {
              e.preventDefault();
              onNavigateRoute('portfolio');
            }}
            className="action-link action-primary text-xs tracking-[0.14em] uppercase"
          >
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Open Portfolio</span>
          </a>
        </div>
      </div>
    </main>
  );
}
