import { ReactNode } from 'react';
import { AppRoute, ROUTE_PATHS } from '../lib/seo';
import { BrandLogo } from './BrandLogo';
import { ThemeToggle } from './ThemeToggle';

interface LegalPageLayoutProps {
  activeRoute: 'privacy-policy' | 'terms-and-conditions' | 'cookie-policy';
  eyebrow: string;
  title: string;
  lastUpdated: string;
  summary: string;
  onNavigateRoute: (route: AppRoute, sectionId?: string) => void;
  children: ReactNode;
}

const LEGAL_NAV_LINKS: {
  route: 'privacy-policy' | 'terms-and-conditions' | 'cookie-policy';
  label: string;
}[] = [
  { route: 'privacy-policy', label: 'Privacy Policy' },
  { route: 'terms-and-conditions', label: 'Terms & Conditions' },
  { route: 'cookie-policy', label: 'Cookie Policy' },
];

export function LegalPageLayout({
  activeRoute,
  eyebrow,
  title,
  lastUpdated,
  summary,
  onNavigateRoute,
  children,
}: LegalPageLayoutProps) {
  return (
    <div className="relative z-10 min-h-screen bg-[var(--bg-primary)] text-[var(--fg-primary)]">
      <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--glass-header)] backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <a
            href={ROUTE_PATHS.landing}
            onClick={(e) => {
              e.preventDefault();
              onNavigateRoute('landing');
            }}
            aria-label="Michael Muriuki Home"
            className="rounded-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--fg-primary)]"
          >
            <BrandLogo variant="lockup" size="sm" />
          </a>

          <nav
            aria-label="Legal navigation"
            className="flex flex-wrap items-center gap-x-4 gap-y-1 sm:gap-x-6"
          >
            <a
              href={ROUTE_PATHS.portfolio}
              onClick={(e) => {
                e.preventDefault();
                onNavigateRoute('portfolio');
              }}
              className="action-link action-secondary text-xs tracking-[0.06em] uppercase whitespace-nowrap"
            >
              <span>Portfolio</span>
            </a>

            <div className="hidden items-center gap-5 sm:flex">
              {LEGAL_NAV_LINKS.map((item) => {
                const isActive = item.route === activeRoute;
                return (
                  <a
                    key={item.route}
                    href={ROUTE_PATHS[item.route]}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateRoute(item.route);
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`action-link action-subtle text-xs font-medium whitespace-nowrap ${
                      isActive ? 'is-active' : ''
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>

            <ThemeToggle />
          </nav>
        </div>

        <nav
          aria-label="Legal documents"
          className="mx-auto flex w-full max-w-6xl items-center gap-5 overflow-x-auto border-t border-[var(--border-subtle)] px-4 py-1 sm:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {LEGAL_NAV_LINKS.map((item) => {
            const isActive = item.route === activeRoute;
            return (
              <a
                key={item.route}
                href={ROUTE_PATHS[item.route]}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateRoute(item.route);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`action-link action-subtle text-xs font-medium whitespace-nowrap ${
                  isActive ? 'is-active' : ''
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </header>

      <main
        id="main-content"
        className="relative z-10 mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
      >
        <article>
          <header className="border-b border-[var(--border-subtle)] pb-8">
            <p className="text-xs font-medium tracking-[0.18em] text-[var(--fg-secondary)] uppercase">
              {eyebrow}
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-5xl [text-wrap:balance]">
              {title}
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
              {summary}
            </p>
            <p className="mt-4 font-mono text-xs text-[var(--fg-muted)] tabular-nums">
              Last updated: {lastUpdated}. Applies to https://michael-muriuki-portfolio.pages.dev/
            </p>
          </header>

          <div className="mt-8 space-y-8 sm:mt-10 sm:space-y-10">{children}</div>
        </article>
      </main>
    </div>
  );
}
