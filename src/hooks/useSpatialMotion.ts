import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

export interface SpatialMotionConfig {
  reducedMotion: boolean;
  isDesktopFinePointer: boolean;
  enableParallax: boolean;
}

/**
 * Provides reactive motion preferences so desktop fine-pointer environments
 * receive rich continuous scroll-linked parallax and 3D depth while mobile
 * touch devices and reduced-motion users keep lightweight native scrolling.
 */
export function useSpatialMotion(): SpatialMotionConfig {
  const reducedMotion = usePrefersReducedMotion();
  const [isDesktopFinePointer, setIsDesktopFinePointer] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(min-width: 1024px) and (pointer: fine)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(min-width: 1024px) and (pointer: fine)');
    const onChange = (event: MediaQueryListEvent) => {
      setIsDesktopFinePointer(event.matches);
    };
    setIsDesktopFinePointer(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return {
    reducedMotion,
    isDesktopFinePointer,
    enableParallax: !reducedMotion && isDesktopFinePointer,
  };
}
