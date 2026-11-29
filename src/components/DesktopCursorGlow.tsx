import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export function DesktopCursorGlow() {
  const glowRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    if (typeof window === 'undefined' || !window.matchMedia('(pointer: fine)').matches) {
      return;
    }

    const node = glowRef.current;
    if (!node) return;

    let rafId = 0;
    let targetX = -500;
    let targetY = -500;

    const handleMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          node.style.transform = `translate3d(${targetX - 220}px, ${targetY - 220}px, 0)`;
          node.style.opacity = '1';
          rafId = 0;
        });
      }
    };

    const handleLeave = () => {
      node.style.opacity = '0';
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-10 hidden h-[440px] w-[440px] rounded-full opacity-0 transition-opacity duration-300 lg:block"
      style={{
        background:
          'radial-gradient(circle, rgba(128, 99, 181, 0.08) 0%, rgba(74, 7, 31, 0.06) 38%, transparent 72%)',
      }}
    />
  );
}
