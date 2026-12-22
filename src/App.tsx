import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { CookieConsentBanner } from './components/CookieConsentBanner';
import { LandingPage } from './components/LandingPage';
import { PortfolioChatWidget } from './components/PortfolioChatWidget';
import { PWAInstallButton } from './components/PWAInstallButton';
import { PWAStatusBanner } from './components/PWAStatusBanner';
import { ConsentProvider, useConsent } from './context/ConsentContext';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import { trackPageView } from './lib/analytics';
import {
  AppRoute,
  applyRouteSeoMetadata,
  getRouteSeoMeta,
  ROUTE_PATHS,
} from './lib/seo';

const PortfolioView = lazy(() =>
  import('./components/PortfolioView').then((mod) => ({
    default: mod.PortfolioView,
  })),
);
const PrivacyPolicyPage = lazy(() =>
  import('./components/PrivacyPolicyPage').then((mod) => ({
    default: mod.PrivacyPolicyPage,
  })),
);
const TermsPage = lazy(() =>
  import('./components/TermsPage').then((mod) => ({
    default: mod.TermsPage,
  })),
);
const CookiePolicyPage = lazy(() =>
  import('./components/CookiePolicyPage').then((mod) => ({
    default: mod.CookiePolicyPage,
  })),
);
const UpdatesAdminPage = lazy(() =>
  import('./components/UpdatesAdminPage').then((mod) => ({
    default: mod.UpdatesAdminPage,
  })),
);
const NotFoundPage = lazy(() =>
  import('./components/NotFoundPage').then((mod) => ({
    default: mod.NotFoundPage,
  })),
);
const Footer = lazy(() =>
  import('./components/Footer').then((mod) => ({
    default: mod.Footer,
  })),
);

const PORTFOLIO_SECTION_IDS = new Set([
  'home',
  'about',
  'expertise',
  'trading',
  'projects',
  'journey',
  'code',
  'code-architecture',
  'beyond',
  'contact',
]);

function resolveInitialRoute(): AppRoute {
  if (typeof window === 'undefined') return 'landing';
  const normalizedPath =
    window.location.pathname.replace(/\/+$/, '').replace(/\.html$/i, '') || '/';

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
  if (normalizedPath === '/admin') {
    return 'admin';
  }
  if (normalizedPath === '/' || normalizedPath === '/index') {
    const hashId = window.location.hash.replace('#', '');
    if (hashId && PORTFOLIO_SECTION_IDS.has(hashId)) {
      return 'portfolio';
    }
    return 'landing';
  }
  return 'not-found';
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
    if (route === 'not-found' || route === 'admin') {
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

function RouteFallback() {
  return (
    <div
      className="flex min-h-screen w-full items-center justify-center bg-[var(--bg-primary)]"
      aria-busy="true"
    >
      <div className="h-7 w-7 animate-spin rounded-full border-2 border-[var(--border-subtle)] border-t-[var(--fg-primary)]" />
    </div>
  );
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

  const handleEnterPortfolio = useCallback(
    (sectionId?: string) => {
      navigateTo('portfolio', sectionId);
    },
    [navigateTo],
  );

  const handleReturnLanding = useCallback(() => {
    navigateTo('landing');
  }, [navigateTo]);

  const handleSectionScrolled = useCallback(() => {
    setPendingSectionId(null);
    setInstantSectionScroll(false);
  }, []);

  const isLegalRoute =
    route === 'privacy-policy' ||
    route === 'terms-and-conditions' ||
    route === 'cookie-policy';

  return (
    <ThemeProvider>
      <ConsentProvider>
        <LanguageProvider>
          <SeoAndAnalyticsSync route={route} />
          <div
            className={
              route === 'landing'
                ? 'landing-viewport relative overscroll-none bg-black text-white'
                : 'relative min-h-screen bg-[var(--bg-primary)] text-[var(--fg-primary)]'
            }
          >
            {route === 'landing' && (
              <LandingPage onEnterPortfolio={handleEnterPortfolio} />
            )}

          {route === 'portfolio' && (
            <Suspense fallback={<RouteFallback />}>
              <PortfolioView
                pendingSectionId={pendingSectionId}
                instantSectionScroll={instantSectionScroll}
                onSectionScrolled={handleSectionScrolled}
                onReturnLanding={handleReturnLanding}
                onNavigateRoute={navigateTo}
              />
            </Suspense>
          )}

          {isLegalRoute && (
            <Suspense fallback={<RouteFallback />}>
              <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-[#FFFFFF] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#000000]"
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
            </Suspense>
          )}

          {route === 'admin' && (
            <Suspense fallback={<RouteFallback />}>
              <UpdatesAdminPage onNavigateRoute={navigateTo} />
            </Suspense>
          )}

          {route === 'not-found' && (
            <Suspense fallback={<RouteFallback />}>
              <NotFoundPage onNavigateRoute={navigateTo} />
            </Suspense>
          )}

            <PWAStatusBanner />
            <PWAInstallButton hidden={route === 'admin'} />
            <PortfolioChatWidget />
            <CookieConsentBanner onNavigateRoute={navigateTo} />
          </div>
        </LanguageProvider>
      </ConsentProvider>
    </ThemeProvider>
  );
}
