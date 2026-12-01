import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { useSpatialMotion } from '../hooks/useSpatialMotion';

/**
 * Non-obscuring top spatial horizon light sweep on initial desktop page load.
 * Never covers hero typography or fades text out, and skips mobile touch load.
 */
export function IntroReveal() {
  const { enableScrollReveal } = useSpatialMotion();
  const [done, setDone] = useState(!enableScrollReveal);

  useEffect(() => {
    if (!enableScrollReveal) {
      setDone(true);
      return;
    }
    const timer = window.setTimeout(() => setDone(true), 800);
    return () => window.clearTimeout(timer);
  }, [enableScrollReveal]);

  if (!enableScrollReveal || done) return null;

  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
      className="pointer-events-none fixed left-0 right-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-[#4A071F] via-[#8063B5] to-[#D9D9E0]"
    />
  );
}
