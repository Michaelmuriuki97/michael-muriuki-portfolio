import { useEffect } from 'react';
import {
  ensureGsapRegistered,
  scheduleScrollTriggerRefresh,
  scrollToSectionById,
} from '../lib/gsap';
import { AppRoute } from '../lib/seo';
import { AboutSection } from './AboutSection';
import { AmbientMotionLayer } from './AmbientMotionLayer';
import { BeyondSection } from './BeyondSection';
import { CodeShowcaseSection } from './CodeShowcaseSection';
import { ContactSection } from './ContactSection';
import { DesktopCursorGlow } from './DesktopCursorGlow';
import { DiscoverFilmSection } from './DiscoverFilmSection';
import { ExpertiseSection } from './ExpertiseSection';
import { Footer } from './Footer';
import { HeroSection } from './HeroSection';
import { IntroReveal } from './IntroReveal';
import { JourneySection } from './JourneySection';
import { Navbar } from './Navbar';
import { ProjectsSection } from './ProjectsSection';
import { TechStackSection } from './TechStackSection';
import { TradingSection } from './TradingSection';

interface PortfolioViewProps {
  pendingSectionId: string | null;
  instantSectionScroll: boolean;
  onSectionScrolled: () => void;
  onReturnLanding: () => void;
  onNavigateRoute: (route: AppRoute, sectionId?: string) => void;
}

export function PortfolioView({
  pendingSectionId,
  instantSectionScroll,
  onSectionScrolled,
  onReturnLanding,
  onNavigateRoute,
}: PortfolioViewProps) {
  useEffect(() => {
    ensureGsapRegistered();
    let cancelled = false;
    let lastWidth = window.innerWidth;

    const onResize = () => {
      const nextWidth = window.innerWidth;
      if (nextWidth !== lastWidth) {
        lastWidth = nextWidth;
        scheduleScrollTriggerRefresh(160);
      }
    };

    window.addEventListener('resize', onResize, { passive: true });
    scheduleScrollTriggerRefresh(150);
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) {
          scheduleScrollTriggerRefresh(80);
        }
      });
    }

    return () => {
      cancelled = true;
      window.removeEventListener('resize', onResize);
    };
  }, []);

  useEffect(() => {
    if (!pendingSectionId) return;

    let attempts = 0;
    let rafId = 0;
    let cancelled = false;
    const sectionToLand = pendingSectionId;
    const useInstant = instantSectionScroll;

    const scrollWhenReady = () => {
      if (cancelled) return;
      if (scrollToSectionById(sectionToLand, useInstant)) {
        onSectionScrolled();
        if (useInstant && document.fonts?.ready) {
          const initialScrollY = window.scrollY;
          document.fonts.ready.then(() => {
            if (cancelled) return;
            if (Math.abs(window.scrollY - initialScrollY) < 4) {
              scrollToSectionById(sectionToLand, true);
            }
            scheduleScrollTriggerRefresh(120);
          });
        } else {
          scheduleScrollTriggerRefresh(300);
        }
        return;
      }
      attempts += 1;
      if (attempts < 30) {
        rafId = requestAnimationFrame(scrollWhenReady);
      } else {
        onSectionScrolled();
      }
    };

    rafId = requestAnimationFrame(scrollWhenReady);
    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
    };
  }, [pendingSectionId, instantSectionScroll, onSectionScrolled]);

  return (
    <>
      <IntroReveal />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-[#4A071F] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <AmbientMotionLayer />
      <DesktopCursorGlow />
      <Navbar onReturnHome={onReturnLanding} />

      <main id="main-content" className="relative z-10">
        <HeroSection />
        <ProjectsSection />
        <DiscoverFilmSection />
        <AboutSection />
        <ExpertiseSection />
        <TradingSection />
        <JourneySection />
        <TechStackSection />
        <CodeShowcaseSection />
        <BeyondSection />
        <ContactSection />
      </main>

      <Footer
        onReturnHome={onReturnLanding}
        onNavigateRoute={onNavigateRoute}
      />
    </>
  );
}
