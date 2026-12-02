import { ReactNode } from 'react';
import { ArrowLeft } from 'lucide-react';
import { AppRoute, ROUTE_PATHS } from '../lib/seo';
import { BrandLogo } from './BrandLogo';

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
    <div className="relative z-10 min-h-screen bg-[#09090D]">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 h-[420px] opacity-60"
        style={{
          background:
            'radial-gradient(ellipse 70% 55% at 50% 0%, rgba(74, 7, 31, 0.42) 0%, rgba(128, 99, 181, 0.14) 45%, transparent 78%)',
        }}
      />

      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0D0D13]/92 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <a
            href={ROUTE_PATHS.landing}
            onClick={(e) => {
              e.preventDefault();
              onNavigateRoute('landing');
            }}
            aria-label="Michael Muriuki — Home"
            className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8063B5]"
          >
            <BrandLogo variant="lockup" size="sm" />
          </a>

          <nav
            aria-label="Legal navigation"
            className="flex flex-wrap items-center gap-2 sm:gap-3"
          >
            <a
              href={ROUTE_PATHS.portfolio}
              onClick={(e) => {
                e.preventDefault();
                onNavigateRoute('portfolio');
              }}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-[#8063B5]/60 hover:bg-[#4A071F]/70 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8063B5]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Portfolio</span>
            </a>

            <div className="hidden items-center gap-1 sm:flex">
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
                    className={`rounded-lg px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8063B5] ${
                      isActive
                        ? 'bg-[#4A071F]/75 text-white border border-white/15'
                        : 'text-[#D9D9E0]/78 hover:bg-white/[0.05] hover:text-white'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </nav>
        </div>

        <nav
          aria-label="Legal documents"
          className="mx-auto flex w-full max-w-6xl items-center gap-2 overflow-x-auto border-t border-white/[0.06] px-4 py-2 sm:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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
                className={`inline-flex min-h-[36px] shrink-0 items-center rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8063B5] ${
                  isActive
                    ? 'bg-[#4A071F]/80 text-white border border-white/15'
                    : 'text-[#D9D9E0]/80 hover:text-white'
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
          <header className="border-b border-white/10 pb-8">
            <p className="text-xs font-medium tracking-[0.18em] text-[#8063B5] uppercase">
              {eyebrow}
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl [text-wrap:balance]">
              {title}
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#D9D9E0]/88 sm:text-base">
              {summary}
            </p>
            <p className="mt-4 font-mono text-xs text-[#D9D9E0]/70 tabular-nums">
              Last updated: {lastUpdated} · Applies to https://michael-muriuki-portfolio.pages.dev/
            </p>
          </header>

          <div className="mt-8 space-y-8 sm:mt-10 sm:space-y-10">{children}</div>
        </article>
      </main>
    </div>
  );
}
