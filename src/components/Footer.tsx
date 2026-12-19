import { useConsent } from '../context/ConsentContext';
import { CONTACT_INFO } from '../data/portfolio';
import { usePortfolioContent } from '../hooks/usePortfolioContent';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { scrollToSectionById } from '../lib/scroll';
import { AppRoute, ROUTE_PATHS } from '../lib/seo';
import { BrandLogo } from './BrandLogo';
import {
  GitHubColorIcon,
  GmailColorIcon,
  InstagramColorIcon,
  WhatsAppColorIcon,
} from './BrandSocialIcons';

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
  const { openPreferences } = useConsent();
  const content = usePortfolioContent();
  const reducedMotion = usePrefersReducedMotion();
  const currentYear = new Date().getFullYear();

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
    <footer className="relative z-20 border-t border-white/10 bg-[#000000] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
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
                className="inline-flex rounded-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FFFFFF]"
              >
                <BrandLogo variant="lockup" size="sm" />
              </a>
            ) : (
              <BrandLogo variant="lockup" size="sm" />
            )}
            <p className="mt-2 text-sm text-[#737373]">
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
                className="rounded-sm text-sm text-[#A3A3A3] transition-colors hover:text-[#FFFFFF] whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FFFFFF]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-5 border-t border-white/10 pt-6 text-xs text-[#737373]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="tabular-nums">
              © {currentYear} {CONTACT_INFO.firstName} {CONTACT_INFO.lastName}.{' '}
              {content.footer.rightsReserved}
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <a
                href={CONTACT_INFO.phoneHref}
                className="text-[#A3A3A3] transition-colors hover:text-[#FFFFFF] tabular-nums"
              >
                {CONTACT_INFO.phoneDisplay}
              </a>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="inline-flex items-center gap-1.5 text-[#A3A3A3] transition-colors hover:text-[#FFFFFF]"
              >
                <GmailColorIcon className="h-4 w-4 shrink-0" />
                <span>Gmail</span>
              </a>
              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#A3A3A3] transition-colors hover:text-[#FFFFFF]"
              >
                <InstagramColorIcon className="h-4 w-4 shrink-0" />
                <span>Instagram</span>
              </a>
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`WhatsApp (${CONTACT_INFO.phoneDisplay})`}
                className="inline-flex items-center gap-1.5 text-[#A3A3A3] transition-colors hover:text-[#FFFFFF]"
              >
                <WhatsAppColorIcon className="h-4 w-4 shrink-0" />
                <span>WhatsApp</span>
              </a>
              <a
                href={CONTACT_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#A3A3A3] transition-colors hover:text-[#FFFFFF]"
              >
                <GitHubColorIcon className="h-4 w-4 shrink-0" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          <nav
            aria-label="Legal and privacy"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/[0.06] pt-4 text-xs text-[#737373]"
          >
            <a
              href={ROUTE_PATHS['privacy-policy']}
              onClick={(e) => handleLegalLink(e, 'privacy-policy')}
              className="inline-flex min-h-[36px] items-center rounded-sm transition-colors hover:text-[#FFFFFF] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FFFFFF]"
            >
              Privacy Policy
            </a>
            <a
              href={ROUTE_PATHS['terms-and-conditions']}
              onClick={(e) => handleLegalLink(e, 'terms-and-conditions')}
              className="inline-flex min-h-[36px] items-center rounded-sm transition-colors hover:text-[#FFFFFF] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FFFFFF]"
            >
              Terms &amp; Conditions
            </a>
            <a
              href={ROUTE_PATHS['cookie-policy']}
              onClick={(e) => handleLegalLink(e, 'cookie-policy')}
              className="inline-flex min-h-[36px] items-center rounded-sm transition-colors hover:text-[#FFFFFF] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FFFFFF]"
            >
              Cookie Policy
            </a>
            <button
              type="button"
              onClick={openPreferences}
              className="action-link action-subtle text-left text-xs font-medium text-[#A3A3A3] hover:text-[#FFFFFF]"
            >
              Cookie Settings
            </button>
          </nav>
        </div>
      </div>
    </footer>
  );
}
