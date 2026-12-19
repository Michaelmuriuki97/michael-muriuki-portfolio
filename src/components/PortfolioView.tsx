import { lazy, Suspense, useEffect, useState } from 'react';
import { useSpatialMotion } from '../hooks/useSpatialMotion';
import { scrollToSectionById } from '../lib/scroll';
import { AppRoute } from '../lib/seo';
import { AmbientMotionLayer } from './AmbientMotionLayer';
import { DesktopCursorGlow } from './DesktopCursorGlow';
import { HeroSection } from './HeroSection';
import { IntroReveal } from './IntroReveal';
import { Navbar } from './Navbar';

const BelowFoldPortfolio = lazy(() =>
  import('./BelowFoldPortfolio').then((mod) => ({
    default: mod.BelowFoldPortfolio,
  })),
);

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
  const { enableScrollReveal } = useSpatialMotion();
  const [mountBelowFold, setMountBelowFold] = useState(() => Boolean(pendingSectionId));
  const [eagerSections, setEagerSections] = useState(() => Boolean(pendingSectionId));

  useEffect(() => {
    if (mountBelowFold) return;

    let cancelled = false;
    let timerId = 0;
    let idleId = 0;

    type WindowWithIdle = Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const win = window as WindowWithIdle;

    const triggerMount = () => {
      if (cancelled) return;
      cancelled = true;
      window.clearTimeout(timerId);
      if (idleId && win.cancelIdleCallback) {
        win.cancelIdleCallback(idleId);
      }
      window.removeEventListener('scroll', triggerMount);
      window.removeEventListener('wheel', triggerMount);
      window.removeEventListener('pointerdown', triggerMount);
      window.removeEventListener('touchstart', triggerMount);
      window.removeEventListener('keydown', triggerMount);
      window.removeEventListener('load', scheduleAfterLoad);
      setMountBelowFold(true);
    };

    function scheduleAfterLoad() {
      if (cancelled) return;
      if (win.requestIdleCallback) {
        idleId = win.requestIdleCallback(triggerMount, { timeout: 2200 });
      } else {
        timerId = window.setTimeout(triggerMount, 1800);
      }
    }

    window.addEventListener('scroll', triggerMount, { passive: true, once: true });
    window.addEventListener('wheel', triggerMount, { passive: true, once: true });
    window.addEventListener('pointerdown', triggerMount, { passive: true, once: true });
    window.addEventListener('touchstart', triggerMount, { passive: true, once: true });
    window.addEventListener('keydown', triggerMount, { passive: true, once: true });

    if (document.readyState === 'complete') {
      scheduleAfterLoad();
    } else {
      window.addEventListener('load', scheduleAfterLoad, { once: true });
      timerId = window.setTimeout(triggerMount, 2800);
    }

    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
      if (idleId && win.cancelIdleCallback) {
        win.cancelIdleCallback(idleId);
      }
      window.removeEventListener('scroll', triggerMount);
      window.removeEventListener('wheel', triggerMount);
      window.removeEventListener('pointerdown', triggerMount);
      window.removeEventListener('touchstart', triggerMount);
      window.removeEventListener('keydown', triggerMount);
      window.removeEventListener('load', scheduleAfterLoad);
    };
  }, [mountBelowFold]);

  useEffect(() => {
    if (pendingSectionId) {
      setMountBelowFold(true);
      setEagerSections(true);
    }
  }, [pendingSectionId]);

  useEffect(() => {
    if (!enableScrollReveal) return;

    let cancelled = false;
    let lastWidth = window.innerWidth;
    let onResize: (() => void) | null = null;

    import('../lib/gsap').then(({ ensureGsapRegistered, scheduleScrollTriggerRefresh }) => {
      if (cancelled) return;
      ensureGsapRegistered();

      onResize = () => {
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
    });

    return () => {
      cancelled = true;
      if (onResize) {
        window.removeEventListener('resize', onResize);
      }
    };
  }, [enableScrollReveal]);

  useEffect(() => {
    if (!pendingSectionId) return;

    let attempts = 0;
    let rafId = 0;
    let cancelled = false;
    const sectionToLand = pendingSectionId;
    const useInstant = instantSectionScroll;

    const triggerRefresh = (delayMs: number) => {
      if (!enableScrollReveal) return;
      import('../lib/gsap').then(({ scheduleScrollTriggerRefresh }) => {
        if (!cancelled) {
          scheduleScrollTriggerRefresh(delayMs);
        }
      });
    };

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
            triggerRefresh(120);
          });
        } else {
          triggerRefresh(300);
        }
        return;
      }
      attempts += 1;
      if (attempts < 120) {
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
  }, [pendingSectionId, instantSectionScroll, onSectionScrolled, enableScrollReveal]);

  return (
    <>
      <IntroReveal />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-[#B84700] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#FFFFFF]"
      >
        Skip to content
      </a>

      <AmbientMotionLayer />
      <DesktopCursorGlow />
      <Navbar onReturnHome={onReturnLanding} />

      <main id="main-content" className="relative z-10">
        <HeroSection />
        {mountBelowFold && (
          <Suspense fallback={null}>
            <BelowFoldPortfolio
              onReturnHome={onReturnLanding}
              onNavigateRoute={onNavigateRoute}
              eager={eagerSections}
            />
          </Suspense>
        )}
      </main>
    </>
  );
}
