import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Menu, X, Globe, Check, Sun, Moon } from 'lucide-react';
import { Language, useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { CONTACT_INFO } from '../data/portfolio';
import { usePortfolioContent } from '../hooks/usePortfolioContent';
import { useSpatialMotion } from '../hooks/useSpatialMotion';
import { scrollToSectionById } from '../lib/scroll';
import { BrandLogo } from './BrandLogo';
import { MagneticButton } from './MagneticButton';
import { NotificationBell } from './NotificationBell';
import { ThemeToggle } from './ThemeToggle';

interface NavbarProps {
  onReturnHome?: () => void;
}

export function Navbar({ onReturnHome }: NavbarProps) {
  const { language, setLanguage, options } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const content = usePortfolioContent();
  const { reducedMotion, enableScrollReveal } = useSpatialMotion();
  const [activeId, setActiveId] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const langDropdownRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const mobileCloseBtnRef = useRef<HTMLButtonElement | null>(null);
  const mobileToggleBtnRef = useRef<HTMLButtonElement | null>(null);
  const desktopNavRef = useRef<HTMLElement | null>(null);
  const desktopLinkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const navTimerRef = useRef<number | null>(null);
  const [desktopIndicator, setDesktopIndicator] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });
  const isDark = theme === 'dark';

  const activeLanguageOption =
    options.find((opt) => opt.code === language) ?? options[0];

  const updateDesktopIndicator = useCallback(() => {
    const navEl = desktopNavRef.current;
    const linkEl = desktopLinkRefs.current[activeId];
    if (!navEl || !linkEl) {
      setDesktopIndicator((prev) => (prev.ready ? { ...prev, ready: false } : prev));
      return;
    }
    const navRect = navEl.getBoundingClientRect();
    const linkRect = linkEl.getBoundingClientRect();
    const nextLeft = Math.round((linkRect.left - navRect.left) * 10) / 10;
    const nextWidth = Math.round(linkRect.width * 10) / 10;
    setDesktopIndicator((prev) =>
      prev.left === nextLeft && prev.width === nextWidth && prev.ready
        ? prev
        : { left: nextLeft, width: nextWidth, ready: true },
    );
  }, [activeId]);

  useLayoutEffect(() => {
    updateDesktopIndicator();
  }, [updateDesktopIndicator, content.navItems]);

  useEffect(() => {
    window.addEventListener('resize', updateDesktopIndicator);
    return () => window.removeEventListener('resize', updateDesktopIndicator);
  }, [updateDesktopIndicator]);

  useEffect(() => {
    return () => {
      if (navTimerRef.current !== null) {
        window.clearTimeout(navTimerRef.current);
      }
    };
  }, []);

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

  // Lock background scrolling and manage focus while the full-screen mobile menu is open
  useEffect(() => {
    if (!mobileOpen) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      mobileCloseBtnRef.current?.focus();
    }, 20);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [mobileOpen]);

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

  const handleNavigate = (id: string, fromMobileMenu = false) => {
    if (navTimerRef.current !== null) {
      window.clearTimeout(navTimerRef.current);
      navTimerRef.current = null;
    }

    setActiveId(id);
    setLangMenuOpen(false);
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }

    if (fromMobileMenu && !reducedMotion) {
      // Allow the active highlight to slide smoothly left-to-right before closing
      navTimerRef.current = window.setTimeout(() => {
        setMobileOpen(false);
        navTimerRef.current = window.setTimeout(() => {
          scrollToSectionById(id, false);
          navTimerRef.current = null;
        }, 20);
      }, 260);
      return;
    }

    setMobileOpen(false);
    navTimerRef.current = window.setTimeout(() => {
      scrollToSectionById(id, reducedMotion);
      navTimerRef.current = null;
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

          {/* Zone 2: Single-Line Navigation Links with Sliding Active Indicator */}
          <nav
            ref={desktopNavRef}
            aria-label="Primary navigation"
            className="relative hidden lg:flex items-center gap-2 xl:gap-3.5 2xl:gap-5"
          >
            {content.navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  ref={(el) => {
                    desktopLinkRefs.current[item.id] = el;
                  }}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigate(item.id);
                  }}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative py-1.5 text-[12px] xl:text-[13px] 2xl:text-[14px] font-medium transition-colors duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--fg-primary)] focus-visible:outline-offset-2 rounded-[0.8125rem] ${
                    isActive
                      ? 'text-[var(--fg-primary)]'
                      : 'text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            <span
              aria-hidden="true"
              style={{
                width: `${desktopIndicator.width}px`,
                transform: `translate3d(${desktopIndicator.left}px, 0, 0)`,
              }}
              className={`pointer-events-none absolute bottom-0 left-0 h-[1.5px] bg-[var(--fg-primary)] will-change-transform ${
                desktopIndicator.ready ? 'opacity-100' : 'opacity-0'
              } ${
                reducedMotion
                  ? 'transition-none'
                  : 'transition-[transform,width,opacity] duration-[380ms] ease-[cubic-bezier(0.4,0,0.2,1)]'
              }`}
            />
          </nav>

          {/* Zone 3: Updates Bell + Theme Toggle + Language Selector + Burnt Orange Primary CTA */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <NotificationBell />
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
                <span className="hidden text-[var(--fg-secondary)] sm:inline lg:hidden 2xl:inline">
                  {activeLanguageOption.nativeName}
                </span>
              </button>

              {langMenuOpen && (
                <div
                  id="navbar-language-menu"
                  role="listbox"
                  aria-label="Language options"
                  className="absolute right-0 top-[calc(100%+0.5rem)] z-50 w-52 overflow-hidden rounded-[0.875rem] border border-[var(--btn-glass-border)] bg-[var(--bg-elevated)] p-1.5 shadow-[var(--btn-glass-shadow-hover)] backdrop-blur-md"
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
                        className={`flex min-h-[40px] w-full items-center justify-between gap-2.5 rounded-[0.8125rem] px-2.5 py-2 text-left text-xs transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--fg-primary)] focus-visible:outline-offset-[-2px] ${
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
              ref={mobileToggleBtnRef}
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
              className="action-icon lg:hidden text-[var(--fg-primary)] hover:text-[var(--fg-primary)] focus-visible:outline-[var(--fg-primary)] transition-[background-color,border-color,opacity,transform] duration-200"
            >
              {mobileOpen ? (
                <X className="h-5 w-5 text-current" stroke="currentColor" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5 text-current" stroke="currentColor" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Theme-Aware Mobile Navigation Overlay */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          className="fixed inset-0 z-[100] flex h-[100dvh] w-full flex-col overflow-x-hidden overflow-y-auto bg-[var(--bg-primary)] text-[var(--fg-primary)] lg:hidden"
        >
          {/* Compact Top Header */}
          <div className="flex shrink-0 items-center justify-between border-b border-[var(--border-subtle)] px-4 py-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-6">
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

            <button
              ref={mobileCloseBtnRef}
              type="button"
              onClick={() => {
                setMobileOpen(false);
                window.setTimeout(() => mobileToggleBtnRef.current?.focus(), 20);
              }}
              aria-label="Close menu"
              className="inline-flex h-10 w-10 min-h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-[0.875rem] bg-transparent text-[var(--fg-primary)] transition-[background-color,transform] duration-200 hover:bg-[var(--btn-icon-hover-bg)] hover:text-[var(--fg-primary)] active:scale-[0.94] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--fg-primary)] focus-visible:outline-offset-2"
            >
              <X className="h-5 w-5 text-current" stroke="currentColor" aria-hidden="true" />
            </button>
          </div>

          {/* Main Navigation Links with Smooth Left-to-Right Sliding Active Indicator */}
          <nav
            aria-label="Mobile navigation"
            className="flex flex-1 flex-col justify-start px-6 pt-8 pb-6"
          >
            {content.navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigate(item.id, true);
                  }}
                  aria-current={isActive ? 'location' : undefined}
                  className={`group relative flex min-h-[54px] items-center overflow-hidden border-b border-[var(--border-subtle)] px-2 py-3 font-display text-xl tracking-tight transition-colors duration-[360ms] ease-[cubic-bezier(0.4,0,0.2,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fg-primary)] ${
                    isActive
                      ? 'font-semibold text-[var(--fg-primary)]'
                      : 'font-normal text-[var(--fg-secondary)] hover:text-[var(--fg-primary)] active:text-[var(--fg-primary)]'
                  }`}
                >
                  {/* Subtle left-to-right background highlight sweep */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 origin-left bg-[var(--surface-hover)] ${
                      reducedMotion
                        ? 'transition-none'
                        : 'transition-transform duration-[380ms] ease-[cubic-bezier(0.4,0,0.2,1)]'
                    } ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
                  />
                  <span className="relative z-10">{item.label}</span>
                  {/* Sliding active bottom indicator line */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute bottom-0 left-0 right-0 h-[1.5px] origin-left bg-[var(--fg-primary)] ${
                      reducedMotion
                        ? 'transition-none'
                        : 'transition-transform duration-[380ms] ease-[cubic-bezier(0.4,0,0.2,1)]'
                    } ${isActive ? 'scale-x-100' : 'scale-x-0'}`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Discreet Transparent Theme Switch Anchored at Bottom */}
          <div className="mt-auto shrink-0 px-6 pb-[max(1.75rem,env(safe-area-inset-bottom))] pt-4">
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex min-h-[44px] items-center gap-2.5 rounded-[0.8125rem] bg-transparent px-1.5 py-0 text-sm font-normal text-[var(--fg-secondary)] transition-[background-color,color] duration-200 hover:bg-[var(--btn-subtle-hover-bg)] hover:text-[var(--fg-primary)] active:text-[var(--fg-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--fg-primary)] focus-visible:outline-offset-2"
            >
              {isDark ? (
                <Sun className="h-4 w-4 shrink-0" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              <span>{isDark ? 'Light mode' : 'Dark mode'}</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
