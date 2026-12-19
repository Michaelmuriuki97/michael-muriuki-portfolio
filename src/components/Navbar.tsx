import { useEffect, useRef, useState } from 'react';
import { Menu, X, Globe, Check } from 'lucide-react';
import { Language, useLanguage } from '../context/LanguageContext';
import { CONTACT_INFO } from '../data/portfolio';
import { usePortfolioContent } from '../hooks/usePortfolioContent';
import { useSpatialMotion } from '../hooks/useSpatialMotion';
import { scrollToSectionById } from '../lib/scroll';
import { BrandLogo } from './BrandLogo';
import { MagneticButton } from './MagneticButton';
import { ThemeToggle } from './ThemeToggle';

interface NavbarProps {
  onReturnHome?: () => void;
}

export function Navbar({ onReturnHome }: NavbarProps) {
  const { language, setLanguage, options } = useLanguage();
  const content = usePortfolioContent();
  const { reducedMotion, enableScrollReveal } = useSpatialMotion();
  const [activeId, setActiveId] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const langDropdownRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  const activeLanguageOption =
    options.find((opt) => opt.code === language) ?? options[0];

  useEffect(() => {
    if (!enableScrollReveal) {
      setScrolled(false);
      return;
    }

    let cancelled = false;
    let revertCtx: (() => void) | undefined;

    import('../lib/gsap').then(({ ensureGsapRegistered, gsap, ScrollTrigger }) => {
      if (cancelled) return;
      ensureGsapRegistered();

      const ctx = gsap.context(() => {
        ScrollTrigger.create({
          start: 24,
          end: 'max',
          onEnter: () => setScrolled((prev) => (prev ? prev : true)),
          onLeaveBack: () => setScrolled((prev) => (prev ? false : prev)),
          onRefresh: (self) => {
            const next = self.scroll() > 24;
            setScrolled((prev) => (prev === next ? prev : next));
          },
        });

        content.navItems.forEach((item) => {
          const sectionEl = document.getElementById(item.id);
          if (!sectionEl) return;
          ScrollTrigger.create({
            trigger: sectionEl,
            start: 'top 150px',
            end: 'bottom 150px',
            onToggle: (self) => {
              if (self.isActive) {
                setActiveId((prev) => (prev === item.id ? prev : item.id));
              }
            },
          });
        });

        if (progressBarRef.current) {
          gsap.fromTo(
            progressBarRef.current,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: 'none',
              scrollTrigger: {
                start: 0,
                end: 'max',
                scrub: true,
              },
            },
          );
        }
      });

      revertCtx = () => ctx.revert();
    });

    return () => {
      cancelled = true;
      revertCtx?.();
    };
  }, [content.navItems, enableScrollReveal]);

  useEffect(() => {
    if (!mobileOpen && !langMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setLangMenuOpen(false);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (
        langMenuOpen &&
        langDropdownRef.current &&
        !langDropdownRef.current.contains(e.target as Node)
      ) {
        setLangMenuOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, [mobileOpen, langMenuOpen]);

  const syncActiveSectionSnapshot = () => {
    let current = content.navItems[0]?.id ?? 'home';
    for (const item of content.navItems) {
      const el = document.getElementById(item.id);
      if (!el) continue;
      if (el.getBoundingClientRect().top <= 180) {
        current = item.id;
      }
    }
    setActiveId(current);
  };

  const handleNavigate = (id: string) => {
    setMobileOpen(false);
    setLangMenuOpen(false);
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    window.setTimeout(() => {
      scrollToSectionById(id, reducedMotion);
    }, 16);
  };

  const handleSelectLanguage = (code: Language) => {
    setLanguage(code);
    setLangMenuOpen(false);
  };

  return (
    <>
      {enableScrollReveal && (
        <div
          ref={progressBarRef}
          className="fixed left-0 right-0 top-0 z-50 hidden h-[1px] origin-left scale-x-0 bg-[var(--fg-primary)] pointer-events-none lg:block"
          aria-hidden="true"
        />
      )}

      <header className="fixed left-0 right-0 top-0 z-40">
        <div
          className={`mx-auto flex w-full max-w-7xl min-w-0 items-center justify-between gap-2 px-4 py-3 sm:gap-4 sm:px-6 lg:gap-4 xl:gap-6 lg:px-8 lg:transition-[background-color,border-color] lg:duration-200 ${
            scrolled
              ? 'spatial-glass-blur border-b border-[var(--border-subtle)] bg-[var(--glass-header)]'
              : 'spatial-glass-blur border-b border-transparent bg-[var(--glass-header-idle)]'
          }`}
        >
          {/* Zone 1: Custom SVG Brand Logo */}
          <a
            href={onReturnHome ? '/' : '#home'}
            onClick={(e) => {
              e.preventDefault();
              if (onReturnHome) {
                setMobileOpen(false);
                setLangMenuOpen(false);
                onReturnHome();
              } else {
                handleNavigate('home');
              }
            }}
            aria-label={CONTACT_INFO.brandName}
            className="min-w-0 shrink rounded-sm px-0.5 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fg-primary)]"
          >
            <BrandLogo variant="lockup" size="sm" />
          </a>

          {/* Zone 2: Single-Line Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-3.5 xl:gap-5"
          >
            {content.navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigate(item.id);
                  }}
                  className={`relative py-1.5 text-[14px] xl:text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fg-primary)] rounded-sm ${
                    isActive
                      ? 'text-[var(--fg-primary)]'
                      : 'text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-[var(--fg-primary)] transition-opacity duration-200 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Theme Toggle + Language Selector + Burnt Orange Primary CTA */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <ThemeToggle />

            <div ref={langDropdownRef} className="relative">
              <button
                type="button"
                onClick={() => setLangMenuOpen((prev) => !prev)}
                aria-haspopup="listbox"
                aria-expanded={langMenuOpen}
                aria-controls="navbar-language-menu"
                className={`action-link action-subtle min-h-[40px] px-1 text-xs sm:gap-2 whitespace-nowrap ${
                  langMenuOpen ? 'is-active' : ''
                }`}
              >
                <span className="sr-only">Select language: </span>
                <Globe className="h-3.5 w-3.5 text-[var(--fg-secondary)]" aria-hidden="true" />
                <span className="font-mono tracking-wide">
                  {activeLanguageOption.shortLabel}
                </span>
                <span className="hidden text-[var(--fg-secondary)] sm:inline">
                  {activeLanguageOption.nativeName}
                </span>
              </button>

              {langMenuOpen && (
                <div
                  id="navbar-language-menu"
                  role="listbox"
                  aria-label="Language options"
                  className="absolute right-0 top-[calc(100%+0.5rem)] z-50 w-52 overflow-hidden rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-1 shadow-sm"
                >
                  {options.map((opt) => {
                    const selected = opt.code === language;
                    return (
                      <button
                        key={opt.code}
                        type="button"
                        role="option"
                        aria-selected={selected}
                        onClick={() => handleSelectLanguage(opt.code)}
                        className={`flex min-h-[40px] w-full items-center justify-between gap-2.5 rounded-sm px-2.5 py-2 text-left text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fg-primary)] ${
                          selected
                            ? 'bg-[var(--surface-active)] font-semibold text-[var(--fg-primary)]'
                            : 'text-[var(--fg-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--fg-primary)]'
                        }`}
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <span
                            className={`font-mono text-[13px] font-semibold tracking-wider ${
                              selected ? 'text-[var(--fg-primary)]' : 'text-[var(--fg-muted)]'
                            }`}
                          >
                            {opt.shortLabel}
                          </span>
                          <span className="truncate font-medium">
                            {opt.nativeName}
                          </span>
                        </span>
                        {selected && (
                          <Check
                            className="h-3.5 w-3.5 shrink-0 text-[var(--fg-primary)]"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <MagneticButton className="hidden md:inline-block">
              <button
                type="button"
                onClick={() => handleNavigate('contact')}
                className="action-link action-primary text-xs tracking-[0.06em] whitespace-nowrap"
              >
                <span>{content.navCta}</span>
              </button>
            </MagneticButton>

            <button
              type="button"
              onClick={() => {
                setLangMenuOpen(false);
                if (!mobileOpen) {
                  syncActiveSectionSnapshot();
                }
                setMobileOpen((prev) => !prev);
              }}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              className="action-icon lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div
            id="mobile-navigation-drawer"
            className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-5 py-5 lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {content.navItems.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigate(item.id);
                    }}
                    className={`flex min-h-[44px] items-center justify-between border-b border-[var(--border-subtle)] px-1 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fg-primary)] rounded-sm ${
                      isActive
                        ? 'text-[var(--fg-primary)] font-semibold'
                        : 'text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]'
                    }`}
                  >
                    <span>{item.label}</span>
                  </a>
                );
              })}

              <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1 pt-2">
                {options.map((opt) => {
                  const selected = opt.code === language;
                  return (
                    <button
                      key={opt.code}
                      type="button"
                      onClick={() => handleSelectLanguage(opt.code)}
                      aria-pressed={selected}
                      className="action-link action-subtle min-h-[44px] w-full justify-between px-1 text-xs font-medium"
                    >
                      <span>{opt.nativeName}</span>
                      <span className={`font-mono text-[13px] ${selected ? 'text-[var(--fg-primary)]' : 'text-[var(--fg-muted)]'}`}>
                        {opt.shortLabel}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 pt-1">
                <button
                  type="button"
                  onClick={() => handleNavigate('contact')}
                  className="action-link action-primary w-full text-xs tracking-[0.08em]"
                >
                  <span>{content.navCta}</span>
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
