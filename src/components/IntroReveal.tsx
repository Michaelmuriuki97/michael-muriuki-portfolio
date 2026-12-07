import { useEffect, useState } from 'react';
import { useSpatialMotion } from '../hooks/useSpatialMotion';

/**
 * Non-obscuring top spatial horizon light sweep on initial desktop page load.
 * Uses compositor CSS transforms so no motion runtime is required above the fold.
 */
export function IntroReveal() {
  const { enableScrollReveal } = useSpatialMotion();
  const [expanded, setExpanded] = useState(false);
  const [done, setDone] = useState(!enableScrollReveal);

  useEffect(() => {
    if (!enableScrollReveal) {
      setDone(true);
      return;
    }
    const rafId = requestAnimationFrame(() => setExpanded(true));
    const timer = window.setTimeout(() => setDone(true), 800);
    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(timer);
    };
  }, [enableScrollReveal]);

  if (!enableScrollReveal || done) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 right-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-[#4A071F] via-[#8063B5] to-[#D9D9E0] transition-transform duration-700 ease-out ${
        expanded ? 'scale-x-100' : 'scale-x-0'
      }`}
    />
  );
}
