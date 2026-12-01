import { ArrowUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CONTACT_INFO, PORTFOLIO_CONTENT } from '../data/portfolio';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { markProgrammaticScroll, scrollToSectionById } from '../lib/gsap';
import { BrandLogo } from './BrandLogo';
import { MagneticButton } from './MagneticButton';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FooterProps {
  onReturnHome?: () => void;
}

export function Footer({ onReturnHome }: FooterProps) {
  const { language } = useLanguage();
  const content = PORTFOLIO_CONTENT[language];
  const reducedMotion = usePrefersReducedMotion();
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    if (!reducedMotion) {
      markProgrammaticScroll(950);
    }
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  const handleNavigate = (id: string) => {
    scrollToSectionById(id, reducedMotion);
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
            {onReturnHome ? (
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onReturnHome();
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
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate(item.id);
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

        <div className="mt-10 flex flex-col gap-4 border-t border-white/[0.07] pt-6 text-xs text-[#D9D9E0]/75 sm:flex-row sm:items-center sm:justify-between">
          <p className="tabular-nums">
            © {currentYear} {CONTACT_INFO.firstName} {CONTACT_INFO.lastName}.{' '}
            {content.footer.rightsReserved}
          </p>
          <div className="flex flex-wrap items-center gap-5">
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
      </div>
    </footer>
  );
}
