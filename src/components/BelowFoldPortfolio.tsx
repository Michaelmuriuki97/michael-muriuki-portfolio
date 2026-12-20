import { lazy, Suspense, useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { scrollToSectionById } from '../lib/scroll';
import { AppRoute } from '../lib/seo';
import { AboutSection } from './AboutSection';
import { BeyondSection } from './BeyondSection';
import { ContactPrefill, ContactSection } from './ContactSection';
import { DiscoverFilmSection } from './DiscoverFilmSection';
import { ExpertiseSection } from './ExpertiseSection';
import { Footer } from './Footer';
import { JourneySection } from './JourneySection';
import { ProjectsSection } from './ProjectsSection';

const TradingSection = lazy(() =>
  import('./TradingSection').then((mod) => ({ default: mod.TradingSection })),
);
const CodeShowcaseSection = lazy(() =>
  import('./CodeShowcaseSection').then((mod) => ({ default: mod.CodeShowcaseSection })),
);
const CaseStudiesSection = lazy(() =>
  import('./CaseStudiesSection').then((mod) => ({ default: mod.CaseStudiesSection })),
);
const ServicesSection = lazy(() =>
  import('./ServicesSection').then((mod) => ({ default: mod.ServicesSection })),
);
const TestimonialsSection = lazy(() =>
  import('./TestimonialsSection').then((mod) => ({ default: mod.TestimonialsSection })),
);

interface BelowFoldPortfolioProps {
  onReturnHome: () => void;
  onNavigateRoute: (route: AppRoute, sectionId?: string) => void;
  eager?: boolean;
}

/**
 * Progressively mounts below-the-fold sections across micro-stages and leverages
 * mobile content-visibility: auto so off-screen layout and React commits stay non-blocking.
 */
export function BelowFoldPortfolio({
  onReturnHome,
  onNavigateRoute,
  eager = false,
}: BelowFoldPortfolioProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [stage, setStage] = useState<number>(eager ? 5 : 1);
  const [pendingPrefill, setPendingPrefill] = useState<ContactPrefill | null>(null);

  useEffect(() => {
    let scrollTimer = 0;
    const onPrefill = (event: Event) => {
      const custom = event as CustomEvent<Partial<ContactPrefill>>;
      if (custom.detail?.subject) {
        setPendingPrefill({
          subject: custom.detail.subject,
          intent: custom.detail.intent === 'cv' ? 'cv' : 'inquiry',
          requestedAt: Date.now(),
        });
      }
      setStage(5);
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => {
        scrollToSectionById('contact', reducedMotion);
      }, 60);
    };
    window.addEventListener('mm:prefill-contact', onPrefill);
    return () => {
      window.clearTimeout(scrollTimer);
      window.removeEventListener('mm:prefill-contact', onPrefill);
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (eager) {
      setStage(5);
      return;
    }
    if (stage >= 5) return;

    let cancelled = false;
    type WindowWithIdle = Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const win = window as WindowWithIdle;

    let timerId = 0;
    let idleId = 0;

    const advance = () => {
      if (!cancelled) {
        setStage((prev) => Math.min(5, prev + 1));
      }
    };

    if (win.requestIdleCallback) {
      idleId = win.requestIdleCallback(advance, { timeout: 220 });
    } else {
      timerId = window.setTimeout(advance, 120);
    }

    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
      if (idleId && win.cancelIdleCallback) {
        win.cancelIdleCallback(idleId);
      }
    };
  }, [eager, stage]);

  return (
    <>
      <div className="cv-section-mobile">
        <ProjectsSection />
      </div>

      {stage >= 2 && (
        <>
          <div className="cv-section-mobile">
            <DiscoverFilmSection />
          </div>
          <div className="cv-section-mobile">
            <AboutSection />
          </div>
        </>
      )}

      {stage >= 3 && (
        <>
          <div className="cv-section-mobile">
            <ExpertiseSection />
          </div>
          <div className="cv-section-mobile">
            <Suspense fallback={null}>
              <TradingSection />
            </Suspense>
          </div>
        </>
      )}

      {stage >= 4 && (
        <>
          <div className="cv-section-mobile">
            <Suspense fallback={null}>
              <CaseStudiesSection />
            </Suspense>
          </div>
          <div className="cv-section-mobile">
            <Suspense fallback={null}>
              <ServicesSection />
            </Suspense>
          </div>
          <div className="cv-section-mobile">
            <Suspense fallback={null}>
              <TestimonialsSection />
            </Suspense>
          </div>
          <div className="cv-section-mobile">
            <JourneySection />
          </div>
          <div className="cv-section-mobile">
            <Suspense fallback={null}>
              <CodeShowcaseSection />
            </Suspense>
          </div>
        </>
      )}

      {stage >= 5 && (
        <>
          <div className="cv-section-mobile">
            <BeyondSection />
          </div>
          <div className="cv-section-mobile">
            <ContactSection
              prefill={pendingPrefill}
              onClearPrefill={() => setPendingPrefill(null)}
            />
          </div>
          <Footer onReturnHome={onReturnHome} onNavigateRoute={onNavigateRoute} />
        </>
      )}
    </>
  );
}
