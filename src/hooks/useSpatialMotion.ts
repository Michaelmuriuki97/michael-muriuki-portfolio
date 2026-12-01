import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

export interface SpatialMotionConfig {
  reducedMotion: boolean;
  isDesktopFinePointer: boolean;
  enableParallax: boolean;
  enableScrollReveal: boolean;
}

const DESKTOP_FINE_POINTER_QUERY = '(min-width: 1024px) and (pointer: fine)';

function checkDesktopFinePointer(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return (
    window.innerWidth >= 1024 &&
    window.matchMedia(DESKTOP_FINE_POINTER_QUERY).matches
  );
}

/**
 * Provides reactive motion capabilities so desktop fine-pointer environments
 * receive rich continuous scroll-linked animations and 3D depth while mobile/tablet
 * touch viewports and reduced-motion users keep immediate, native browser scrolling.
 */
export function useSpatialMotion(): SpatialMotionConfig {
  const reducedMotion = usePrefersReducedMotion();
  const [isDesktopFinePointer, setIsDesktopFinePointer] = useState<boolean>(
    checkDesktopFinePointer,
  );

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia(DESKTOP_FINE_POINTER_QUERY);
    const sync = () => {
      const next = checkDesktopFinePointer();
      setIsDesktopFinePointer((prev) => (prev === next ? prev : next));
    };
    sync();
    mq.addEventListener('change', sync);
    window.addEventListener('resize', sync, { passive: true });
    return () => {
      mq.removeEventListener('change', sync);
      window.removeEventListener('resize', sync);
    };
  }, []);

  return {
    reducedMotion,
    isDesktopFinePointer,
    enableParallax: !reducedMotion && isDesktopFinePointer,
    enableScrollReveal: !reducedMotion && isDesktopFinePointer,
  };
}
