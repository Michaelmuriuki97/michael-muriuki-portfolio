import { useEffect, useRef, useState } from 'react';
import { Menu, X, ArrowUpRight, Globe, ChevronDown, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Language, useLanguage } from '../context/LanguageContext';
import { CONTACT_INFO, PORTFOLIO_CONTENT } from '../data/portfolio';
import { useSpatialMotion } from '../hooks/useSpatialMotion';
import {
  ensureGsapRegistered,
  gsap,
  scrollToSectionById,
  ScrollTrigger,
} from '../lib/gsap';
import { BrandLogo } from './BrandLogo';
import { MagneticButton } from './MagneticButton';

interface NavbarProps {
  onReturnHome?: () => void;
}

export function Navbar({ onReturnHome }: NavbarProps) {
  const { language, setLanguage, options } = useLanguage();
  const content = PORTFOLIO_CONTENT[language];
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

    return () => ctx.revert();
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
          className="fixed left-0 right-0 top-0 z-50 hidden h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#4A071F] via-[#8063B5] to-[#D9D9E0] pointer-events-none lg:block"
          aria-hidden="true"
        />
      )}

      <header className="fixed left-0 right-0 top-3 z-40 px-3 sm:px-6 lg:px-8">
        <div
          className={`mx-auto flex w-full max-w-6xl min-w-0 items-center justify-between gap-2 rounded-2xl px-3 py-2 sm:gap-4 sm:px-5 lg:gap-6 lg:px-6 lg:transition-[background-color,box-shadow,border-color] lg:duration-300 ${
            scrolled
              ? 'spatial-glass-elevated spatial-glass-blur bg-[#0F0F15]/92 shadow-2xl'
              : 'spatial-glass-elevated lg:spatial-glass spatial-glass-blur bg-[#0F0F15]/92 lg:bg-[#0F0F15]/65'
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
            className="min-w-0 shrink rounded-md px-0.5 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8063B5]"
          >
            <BrandLogo variant="lockup" size="sm" />
          </a>

          {/* Zone 2: Single-Line Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6"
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
                  className={`relative py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8063B5] rounded ${
                    isActive
                      ? 'text-white'
                      : 'text-[#D9D9E0]/72 hover:text-white'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-gradient-to-r from-[#8063B5] to-[#D9D9E0] transition-opacity duration-200 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Persistent Language Selector + Primary Magnetic CTA */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <div ref={langDropdownRef} className="relative">
              <button
                type="button"
                onClick={() => setLangMenuOpen((prev) => !prev)}
                aria-haspopup="listbox"
                aria-expanded={langMenuOpen}
                aria-controls="navbar-language-menu"
                aria-label={`Select language: ${activeLanguageOption.nativeName}`}
                className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition-all duration-200 whitespace-nowrap shrink-0 sm:min-h-[40px] sm:gap-2 sm:px-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8063B5] ${
                  langMenuOpen
                    ? 'border-[#8063B5]/70 bg-[#4A071F]/80 text-white shadow-lg shadow-[#4A071F]/35'
                    : 'border-white/16 bg-white/[0.05] text-white hover:border-white/30 hover:bg-white/[0.09]'
                }`}
              >
                <Globe className="h-3.5 w-3.5 text-[#B79CED]" aria-hidden="true" />
                <span className="font-mono tracking-wide">
                  {activeLanguageOption.shortLabel}
                </span>
                <span className="hidden text-[#D9D9E0]/80 sm:inline">
                  · {activeLanguageOption.nativeName}
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-[#D9D9E0]/75 transition-transform duration-200 ${
                    langMenuOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence>
                {langMenuOpen && (
                  <motion.div
                    id="navbar-language-menu"
                    role="listbox"
                    aria-label="Language options"
                    initial={reducedMotion ? false : { opacity: 0, y: -6, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.97 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    className="spatial-glass-elevated spatial-glass-blur absolute right-0 top-[calc(100%+0.5rem)] z-50 w-52 overflow-hidden rounded-2xl border border-white/18 bg-[#121119]/96 p-1.5 shadow-[0_24px_56px_-12px_rgba(0,0,0,0.9)]"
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
                          className={`flex min-h-[42px] w-full items-center justify-between gap-2.5 rounded-xl px-3 py-2 text-left text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8063B5] ${
                            selected
                              ? 'bg-[#4A071F]/85 text-white border border-white/15'
                              : 'text-[#D9D9E0]/85 hover:bg-white/[0.06] hover:text-white'
                          }`}
                        >
                          <span className="flex items-center gap-2.5 min-w-0">
                            <span
                              className={`font-mono text-[11px] font-semibold tracking-wider ${
                                selected ? 'text-[#E5D5FA]' : 'text-[#8063B5]'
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
                              className="h-3.5 w-3.5 shrink-0 text-[#E5D5FA]"
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <MagneticButton className="hidden md:inline-block">
              <button
                type="button"
                onClick={() => handleNavigate('contact')}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#4A071F] px-4 py-2 text-xs font-semibold text-white border border-white/18 shadow-lg shadow-[#4A071F]/30 transition-all duration-200 hover:bg-[#640b2b] hover:border-white/35 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8063B5]"
              >
                <span>{content.navCta}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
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
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-[#D9D9E0] transition-colors hover:bg-white/[0.1] hover:text-white sm:h-11 sm:w-11 lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8063B5]"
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
            className="spatial-glass-elevated spatial-glass-blur mx-auto mt-2 max-w-6xl rounded-2xl p-4 lg:hidden"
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
                    className={`flex min-h-[46px] items-center justify-between rounded-xl px-4 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#4A071F]/65 text-white border border-white/15'
                        : 'text-[#D9D9E0]/85 hover:bg-white/[0.05] hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                  </a>
                );
              })}

              <div className="mt-2 grid grid-cols-2 gap-1.5 border-t border-white/10 pt-3">
                {options.map((opt) => {
                  const selected = opt.code === language;
                  return (
                    <button
                      key={opt.code}
                      type="button"
                      onClick={() => handleSelectLanguage(opt.code)}
                      aria-pressed={selected}
                      className={`flex min-h-[42px] items-center justify-between rounded-xl border px-3 py-2 text-xs font-medium transition-colors ${
                        selected
                          ? 'border-[#8063B5]/65 bg-[#4A071F]/75 text-white'
                          : 'border-white/10 bg-white/[0.03] text-[#D9D9E0]/80 hover:text-white'
                      }`}
                    >
                      <span>{opt.nativeName}</span>
                      <span className="font-mono text-[11px] text-[#B79CED]">
                        {opt.shortLabel}
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => handleNavigate('contact')}
                className="mt-2 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#4A071F] px-4 text-sm font-semibold text-white border border-white/20 transition-colors hover:bg-[#660c2c]"
              >
                <span>{content.navCta}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
