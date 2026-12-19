import { useEffect, useRef } from 'react';
import { useSpatialMotion } from '../hooks/useSpatialMotion';

const AMBIENT_PARTICLES = [
  { id: 'p1', left: '9%', top: '14%', size: 2, delay: '0s', duration: '11s', color: 'bg-black/15 dark:bg-white/25' },
  { id: 'p2', left: '28%', top: '21%', size: 2, delay: '1.8s', duration: '13s', color: 'bg-black/10 dark:bg-white/15' },
  { id: 'p3', left: '47%', top: '12%', size: 2, delay: '3.2s', duration: '10s', color: 'bg-black/12 dark:bg-white/20' },
  { id: 'p4', left: '72%', top: '18%', size: 2, delay: '2.4s', duration: '12s', color: 'bg-black/10 dark:bg-white/15' },
  { id: 'p5', left: '88%', top: '34%', size: 2, delay: '0.9s', duration: '14s', color: 'bg-black/12 dark:bg-white/20' },
  { id: 'p6', left: '19%', top: '64%', size: 2, delay: '4.1s', duration: '12s', color: 'bg-black/10 dark:bg-white/15' },
  { id: 'p7', left: '63%', top: '72%', size: 2, delay: '1.2s', duration: '11s', color: 'bg-black/12 dark:bg-white/20' },
  { id: 'p8', left: '84%', top: '82%', size: 2, delay: '2.8s', duration: '13s', color: 'bg-black/10 dark:bg-white/15' },
];

export function AmbientMotionLayer() {
  const { enableParallax, reducedMotion } = useSpatialMotion();
  const layerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!enableParallax || !layerRef.current) return;

    let cancelled = false;
    let revertCtx: (() => void) | undefined;

    import('../lib/gsap').then(({ ensureGsapRegistered, gsap }) => {
      if (cancelled || !layerRef.current) return;
      ensureGsapRegistered();
      const ctx = gsap.context(() => {
        const nearFacets = gsap.utils.toArray<HTMLElement>('.ambient-facet-near');
        const farFacets = gsap.utils.toArray<HTMLElement>('.ambient-facet-far');

        if (nearFacets.length > 0) {
          gsap.to(nearFacets, {
            y: -120,
            rotation: 18,
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              start: 0,
              end: 'max',
              scrub: 0.65,
            },
          });
        }

        if (farFacets.length > 0) {
          gsap.to(farFacets, {
            y: -72,
            rotation: -14,
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              start: 0,
              end: 'max',
              scrub: 0.65,
            },
          });
        }
      }, layerRef);

      revertCtx = () => ctx.revert();
    });

    return () => {
      cancelled = true;
      revertCtx?.();
    };
  }, [enableParallax]);

  return (
    <div
      ref={layerRef}
      style={{ contain: 'strict' }}
      className="pointer-events-none fixed inset-0 z-0 hidden overflow-hidden md:block"
      aria-hidden="true"
    >
      {/* Ultra-subtle architectural grid */}
      <div className="spatial-grid-overlay absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_80%)]" />

      {/* Quiet monochrome floating particles */}
      {!reducedMotion &&
        AMBIENT_PARTICLES.map((particle) => (
          <span
            key={particle.id}
            className={`animate-float-drift absolute hidden rounded-full md:block ${particle.color}`}
            style={{
              left: particle.left,
              top: particle.top,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              animationDelay: particle.delay,
              animationDuration: particle.duration,
            }}
          />
        ))}

      {/* Minimal neutral hairline geometric markers on desktop */}
      {enableParallax && (
        <>
          <div className="ambient-facet-near absolute left-[6%] top-[24%] hidden h-16 w-16 rounded-sm border border-black/[0.06] dark:border-white/[0.06] lg:block" />
          <div className="ambient-facet-far absolute right-[8%] top-[58%] hidden h-24 w-24 rounded-full border border-black/[0.05] dark:border-white/[0.05] lg:block" />
        </>
      )}
    </div>
  );
}
