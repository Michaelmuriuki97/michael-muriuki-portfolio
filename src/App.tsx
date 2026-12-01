import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AmbientMotionLayer } from './components/AmbientMotionLayer';
import { BeyondSection } from './components/BeyondSection';
import { CodeShowcaseSection } from './components/CodeShowcaseSection';
import { ContactSection } from './components/ContactSection';
import { DesktopCursorGlow } from './components/DesktopCursorGlow';
import { DiscoverFilmSection } from './components/DiscoverFilmSection';
import { ExpertiseSection } from './components/ExpertiseSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { IntroReveal } from './components/IntroReveal';
import { JourneySection } from './components/JourneySection';
import { LandingPage } from './components/LandingPage';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { TechStackSection } from './components/TechStackSection';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import {
  ensureGsapRegistered,
  scheduleScrollTriggerRefresh,
  scrollToSectionById,
} from './lib/gsap';

type AppRoute = 'landing' | 'portfolio';

const PORTFOLIO_SECTION_IDS = new Set([
  'home',
  'about',
  'expertise',
  'projects',
  'journey',
  'stack',
  'code',
  'code-architecture',
  'beyond',
  'contact',
]);

const CANONICAL_ORIGIN = 'https://michael-muriuki-portfolio.pages.dev';
const CANONICAL_OG_IMAGE = `${CANONICAL_ORIGIN}/og-share.jpg`;

const TITLE_BY_LANGUAGE = {
  en: 'Michael Muriuki — Technology, AI & Pharmaceutical Sciences',
  sw: 'Michael Muriuki — Teknolojia, Akili Bandia na Sayansi ya Famasia',
  fr: 'Michael Muriuki — Technologie, IA et Sciences Pharmaceutiques',
  es: 'Michael Muriuki — Tecnología, IA y Ciencias Farmacéuticas',
} as const;

const PORTFOLIO_TITLE_BY_LANGUAGE = {
  en: 'Portfolio — Michael Muriuki | Software Engineering, AI & Clinical Pharmacy',
  sw: 'Wasifu — Michael Muriuki | Uhandisi wa Programu, AI na Famasia ya Kliniki',
  fr: 'Portfolio — Michael Muriuki | Génie Logiciel, IA et Pharmacie Clinique',
  es: 'Portafolio — Michael Muriuki | Ingeniería de Software, IA y Farmacia Clínica',
} as const;

function resolveInitialRoute(): AppRoute {
  if (typeof window === 'undefined') return 'landing';
  const normalizedPath = window.location.pathname.replace(/\/+$/, '') || '/';
  if (normalizedPath === '/portfolio') {
    return 'portfolio';
  }
  const hashId = window.location.hash.replace('#', '');
  if (hashId && PORTFOLIO_SECTION_IDS.has(hashId)) {
    return 'portfolio';
  }
  return 'landing';
}

function SeoMetadataSync({ route }: { route: AppRoute }) {
  const { language } = useLanguage();

  useEffect(() => {
    document.documentElement.lang = language;

    const pageTitle =
      route === 'portfolio'
        ? PORTFOLIO_TITLE_BY_LANGUAGE[language] ?? PORTFOLIO_TITLE_BY_LANGUAGE.en
        : TITLE_BY_LANGUAGE[language] ?? TITLE_BY_LANGUAGE.en;
    document.title = pageTitle;

    const canonicalUrl =
      route === 'portfolio'
        ? `${CANONICAL_ORIGIN}/portfolio`
        : `${CANONICAL_ORIGIN}/`;

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = canonicalUrl;

    const ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.content = pageTitle;
    }

    const twTitle = document.querySelector<HTMLMetaElement>('meta[name="twitter:title"]');
    if (twTitle) {
      twTitle.content = pageTitle;
    }

    const ogImage = document.querySelector<HTMLMetaElement>('meta[property="og:image"]');
    if (ogImage) {
      ogImage.content = CANONICAL_OG_IMAGE;
    }
    const twImage = document.querySelector<HTMLMetaElement>('meta[name="twitter:image"]');
    if (twImage) {
      twImage.content = CANONICAL_OG_IMAGE;
    }
  }, [language, route]);

  return null;
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(resolveInitialRoute);
  const [pendingSectionId, setPendingSectionId] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null;
    const hashId = window.location.hash.replace('#', '');
    return PORTFOLIO_SECTION_IDS.has(hashId) ? hashId : null;
  });
  const [instantSectionScroll, setInstantSectionScroll] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const hashId = window.location.hash.replace('#', '');
    return PORTFOLIO_SECTION_IDS.has(hashId);
  });

  const navigateTo = useCallback((targetRoute: AppRoute, sectionId?: string) => {
    const cleanSection =
      sectionId && PORTFOLIO_SECTION_IDS.has(sectionId) ? sectionId : undefined;
    const targetUrl =
      targetRoute === 'landing'
        ? '/'
        : cleanSection
          ? `/portfolio#${cleanSection}`
          : '/portfolio';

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
            // Re-align after fonts finish loading only if user has not scrolled manually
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

  return (
    <LanguageProvider>
      <SeoMetadataSync route={route} />
      <div className="relative min-h-screen bg-[#09090D] text-white">
        {route === 'landing' ? (
          <LandingPage onEnterPortfolio={handleEnterPortfolio} />
        ) : (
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
              <DiscoverFilmSection />
              <AboutSection />
              <ExpertiseSection />
              <ProjectsSection />
              <JourneySection />
              <TechStackSection />
              <CodeShowcaseSection />
              <BeyondSection />
              <ContactSection />
            </main>

            <Footer onReturnHome={handleReturnLanding} />
          </>
        )}
      </div>
    </LanguageProvider>
  );
}
