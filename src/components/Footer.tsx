import { ArrowUp } from 'lucide-react';
import { useConsent } from '../context/ConsentContext';
import { useLanguage } from '../context/LanguageContext';
import { CONTACT_INFO, PORTFOLIO_CONTENT } from '../data/portfolio';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { markProgrammaticScroll, scrollToSectionById } from '../lib/gsap';
import { AppRoute, ROUTE_PATHS } from '../lib/seo';
import { BrandLogo } from './BrandLogo';
import { MagneticButton } from './MagneticButton';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FooterProps {
  onReturnHome?: () => void;
  onNavigateRoute?: (route: AppRoute, sectionId?: string) => void;
  isLegalPage?: boolean;
}

export function Footer({
  onReturnHome,
  onNavigateRoute,
  isLegalPage = false,
}: FooterProps) {
  const { language } = useLanguage();
  const { openPreferences } = useConsent();
  const content = PORTFOLIO_CONTENT[language];
  const reducedMotion = usePrefersReducedMotion();
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    if (!reducedMotion) {
      markProgrammaticScroll(950);
    }
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  const handleNavigateSection = (id: string) => {
    if (isLegalPage && onNavigateRoute) {
      onNavigateRoute('portfolio', id);
      return;
    }
    scrollToSectionById(id, reducedMotion);
  };

  const handleLegalLink = (
    event: React.MouseEvent<HTMLAnchorElement>,
    route: AppRoute,
  ) => {
    if (!onNavigateRoute) return;
    event.preventDefault();
    onNavigateRoute(route);
  };

  return (
    <footer className="relative z-20 border-t border-white/10 bg-[#08080B] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#9E1946]/65 to-transparent"
      />
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            {onReturnHome || onNavigateRoute ? (
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  if (onNavigateRoute) {
                    onNavigateRoute('landing');
                  } else {
                    onReturnHome?.();
                  }
                }}
                aria-label={CONTACT_INFO.brandName}
                className="inline-flex rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8063B5]"
              >
                <BrandLogo variant="lockup" size="sm" />
              </a>
            ) : (
              <BrandLogo variant="lockup" size="sm" />
            )}
            <p className="mt-2 text-sm text-[#D9D9E0]/75">
              {content.footer.tagline}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            {content.navItems.map((item) => (
              <a
                key={item.id}
                href={isLegalPage ? `/portfolio#${item.id}` : `#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigateSection(item.id);
                }}
                className="text-sm text-[#D9D9E0]/80 transition-colors hover:text-white whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8063B5] rounded"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <MagneticButton>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label={content.footer.backToTop}
              className="inline-flex min-h-[42px] w-fit items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-[#D9D9E0] transition-colors hover:border-[#8063B5]/50 hover:bg-white/[0.08] hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8063B5]"
            >
              <span>{content.footer.backToTop}</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </MagneticButton>
        </div>

        <div className="mt-10 flex flex-col gap-5 border-t border-white/[0.07] pt-6 text-xs text-[#D9D9E0]/75">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="tabular-nums">
              © {currentYear} {CONTACT_INFO.firstName} {CONTACT_INFO.lastName}.{' '}
              {content.footer.rightsReserved}
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <a
                href={CONTACT_INFO.phoneHref}
                className="transition-colors hover:text-white tabular-nums"
              >
                {CONTACT_INFO.phoneDisplay}
              </a>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="transition-colors hover:text-white"
              >
                Gmail
              </a>
              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-white"
              >
                Instagram (@{CONTACT_INFO.instagramHandle})
              </a>
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`WhatsApp (${CONTACT_INFO.phoneDisplay})`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <WhatsAppIcon className="h-3.5 w-3.5 text-[#8063B5]" />
                <span>WhatsApp</span>
              </a>
              <a
                href={CONTACT_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-white"
              >
                GitHub
              </a>
            </div>
          </div>

          <nav
            aria-label="Legal and privacy"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/[0.05] pt-4 text-xs text-[#D9D9E0]/75"
          >
            <a
              href={ROUTE_PATHS['privacy-policy']}
              onClick={(e) => handleLegalLink(e, 'privacy-policy')}
              className="inline-flex min-h-[36px] items-center rounded transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8063B5]"
            >
              Privacy Policy
            </a>
            <a
              href={ROUTE_PATHS['terms-and-conditions']}
              onClick={(e) => handleLegalLink(e, 'terms-and-conditions')}
              className="inline-flex min-h-[36px] items-center rounded transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8063B5]"
            >
              Terms &amp; Conditions
            </a>
            <a
              href={ROUTE_PATHS['cookie-policy']}
              onClick={(e) => handleLegalLink(e, 'cookie-policy')}
              className="inline-flex min-h-[36px] items-center rounded transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8063B5]"
            >
              Cookie Policy
            </a>
            <button
              type="button"
              onClick={openPreferences}
              className="inline-flex min-h-[36px] cursor-pointer items-center rounded text-left text-[#B79CED] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8063B5]"
            >
              Cookie Settings
            </button>
          </nav>
        </div>
      </div>
    </footer>
  );
}
