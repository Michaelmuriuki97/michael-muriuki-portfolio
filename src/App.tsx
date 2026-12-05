import { useCallback, useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AmbientMotionLayer } from './components/AmbientMotionLayer';
import { BeyondSection } from './components/BeyondSection';
import { CodeShowcaseSection } from './components/CodeShowcaseSection';
import { ContactSection } from './components/ContactSection';
import { CookieConsentBanner } from './components/CookieConsentBanner';
import { CookiePolicyPage } from './components/CookiePolicyPage';
import { DesktopCursorGlow } from './components/DesktopCursorGlow';
import { DiscoverFilmSection } from './components/DiscoverFilmSection';
import { ExpertiseSection } from './components/ExpertiseSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { IntroReveal } from './components/IntroReveal';
import { JourneySection } from './components/JourneySection';
import { LandingPage } from './components/LandingPage';
import { Navbar } from './components/Navbar';
import { PortfolioChatWidget } from './components/PortfolioChatWidget';
import { PrivacyPolicyPage } from './components/PrivacyPolicyPage';
import { ProjectsSection } from './components/ProjectsSection';
import { TechStackSection } from './components/TechStackSection';
import { TermsPage } from './components/TermsPage';
import { TradingSection } from './components/TradingSection';
import { ConsentProvider, useConsent } from './context/ConsentContext';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { trackPageView } from './lib/analytics';
import {
  ensureGsapRegistered,
  scheduleScrollTriggerRefresh,
  scrollToSectionById,
} from './lib/gsap';
import {
  AppRoute,
  applyRouteSeoMetadata,
  getRouteSeoMeta,
  ROUTE_PATHS,
} from './lib/seo';

const PORTFOLIO_SECTION_IDS = new Set([
  'home',
  'about',
  'expertise',
  'trading',
  'projects',
  'journey',
  'stack',
  'code',
  'code-architecture',
  'beyond',
  'contact',
]);

function resolveInitialRoute(): AppRoute {
  if (typeof window === 'undefined') return 'landing';
  const normalizedPath = window.location.pathname.replace(/\/+$/, '') || '/';
  if (normalizedPath === '/portfolio') {
    return 'portfolio';
  }
  if (normalizedPath === '/privacy-policy') {
    return 'privacy-policy';
  }
  if (normalizedPath === '/terms-and-conditions') {
    return 'terms-and-conditions';
  }
  if (normalizedPath === '/cookie-policy') {
    return 'cookie-policy';
  }
  const hashId = window.location.hash.replace('#', '');
  if (hashId && PORTFOLIO_SECTION_IDS.has(hashId)) {
    return 'portfolio';
  }
  return 'landing';
}

function SeoAndAnalyticsSync({ route }: { route: AppRoute }) {
  const { language } = useLanguage();
  const { analyticsConsent } = useConsent();
  const lastTrackedPathRef = useRef<string | null>(null);

  useEffect(() => {
    applyRouteSeoMetadata(route, language);
  }, [language, route]);

  useEffect(() => {
    if (!analyticsConsent) {
      lastTrackedPathRef.current = null;
      return;
    }

    const pagePath = ROUTE_PATHS[route];
    if (lastTrackedPathRef.current === pagePath) {
      return;
    }

    const meta = getRouteSeoMeta(route, language);
    if (trackPageView(pagePath, meta.title, analyticsConsent)) {
      lastTrackedPathRef.current = pagePath;
    }
  }, [analyticsConsent, language, route]);

  return null;
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(resolveInitialRoute);
  const [pendingSectionId, setPendingSectionId] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null;
    const initialRoute = resolveInitialRoute();
    if (initialRoute !== 'portfolio') return null;
    const hashId = window.location.hash.replace('#', '');
    return PORTFOLIO_SECTION_IDS.has(hashId) ? hashId : null;
  });
  const [instantSectionScroll, setInstantSectionScroll] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const initialRoute = resolveInitialRoute();
    if (initialRoute !== 'portfolio') return false;
    const hashId = window.location.hash.replace('#', '');
    return PORTFOLIO_SECTION_IDS.has(hashId);
  });

  const navigateTo = useCallback((targetRoute: AppRoute, sectionId?: string) => {
    const cleanSection =
      targetRoute === 'portfolio' &&
      sectionId &&
      PORTFOLIO_SECTION_IDS.has(sectionId)
        ? sectionId
        : undefined;

    const basePath = ROUTE_PATHS[targetRoute];
    const targetUrl = cleanSection ? `${basePath}#${cleanSection}` : basePath;

    const currentUrl = `${window.location.pathname}${window.location.hash}`;
    if (currentUrl !== targetUrl) {
      window.history.pushState(
        { route: targetRoute, sectionId: cleanSection },
        '',
        targetUrl,
      );
    }

    setRoute(targetRoute);
    if (targetRoute === 'portfolio' && cleanSection) {
      setInstantSectionScroll(false);
      setPendingSectionId(cleanSection);
    } else {
      setInstantSectionScroll(false);
      setPendingSectionId(null);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  useEffect(() => {
    const onPopState = () => {
      const nextRoute = resolveInitialRoute();
      const hashId = window.location.hash.replace('#', '');
      setRoute(nextRoute);
      if (nextRoute === 'portfolio' && PORTFOLIO_SECTION_IDS.has(hashId)) {
        setInstantSectionScroll(true);
        setPendingSectionId(hashId);
      } else {
        setInstantSectionScroll(false);
        setPendingSectionId(null);
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    ensureGsapRegistered();
    let cancelled = false;
    let lastWidth = window.innerWidth;

    const onResize = () => {
      const nextWidth = window.innerWidth;
      if (nextWidth !== lastWidth) {
        lastWidth = nextWidth;
        if (route === 'portfolio') {
          scheduleScrollTriggerRefresh(160);
        }
      }
    };

    window.addEventListener('resize', onResize, { passive: true });

    if (route === 'portfolio') {
      scheduleScrollTriggerRefresh(150);
      if (document.fonts?.ready) {
        document.fonts.ready.then(() => {
          if (!cancelled) {
            scheduleScrollTriggerRefresh(80);
          }
        });
      }
    }

    return () => {
      cancelled = true;
      window.removeEventListener('resize', onResize);
    };
  }, [route]);

  useEffect(() => {
    if (route !== 'portfolio' || !pendingSectionId) return;

    let attempts = 0;
    let rafId = 0;
    let cancelled = false;
    const sectionToLand = pendingSectionId;
    const useInstant = instantSectionScroll;

    const scrollWhenReady = () => {
      if (cancelled) return;
      if (scrollToSectionById(sectionToLand, useInstant)) {
        setPendingSectionId(null);
        setInstantSectionScroll(false);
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
      if (attempts < 20) {
        rafId = requestAnimationFrame(scrollWhenReady);
      } else {
        setPendingSectionId(null);
        setInstantSectionScroll(false);
      }
    };

    rafId = requestAnimationFrame(scrollWhenReady);
    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
    };
  }, [route, pendingSectionId, instantSectionScroll]);

  const handleEnterPortfolio = useCallback(
    (sectionId?: string) => {
      navigateTo('portfolio', sectionId);
    },
    [navigateTo],
  );

  const handleReturnLanding = useCallback(() => {
    navigateTo('landing');
  }, [navigateTo]);

  const isLegalRoute =
    route === 'privacy-policy' ||
    route === 'terms-and-conditions' ||
    route === 'cookie-policy';

  return (
    <ConsentProvider>
      <LanguageProvider>
        <SeoAndAnalyticsSync route={route} />
        <div className="relative min-h-screen bg-[#09090D] text-white">
          {route === 'landing' && (
            <LandingPage onEnterPortfolio={handleEnterPortfolio} />
          )}

          {route === 'portfolio' && (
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
              <Navbar onReturnHome={handleReturnLanding} />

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
                onReturnHome={handleReturnLanding}
                onNavigateRoute={navigateTo}
              />
            </>
          )}

          {isLegalRoute && (
            <>
              <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-[#4A071F] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
              >
                Skip to content
              </a>

              {route === 'privacy-policy' && (
                <PrivacyPolicyPage onNavigateRoute={navigateTo} />
              )}
              {route === 'terms-and-conditions' && (
                <TermsPage onNavigateRoute={navigateTo} />
              )}
              {route === 'cookie-policy' && (
                <CookiePolicyPage onNavigateRoute={navigateTo} />
              )}

              <Footer
                onReturnHome={handleReturnLanding}
                onNavigateRoute={navigateTo}
                isLegalPage
              />
            </>
          )}

          <PortfolioChatWidget />
          <CookieConsentBanner onNavigateRoute={navigateTo} />
        </div>
      </LanguageProvider>
    </ConsentProvider>
  );
}
