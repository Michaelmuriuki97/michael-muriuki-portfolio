import { useEffect, useRef } from 'react';
import { useSpatialMotion } from '../hooks/useSpatialMotion';

const AMBIENT_PARTICLES = [
  { id: 'p1', left: '9%', top: '14%', size: 2, delay: '0s', duration: '11s', color: 'bg-[#D9D9E0]/45' },
  { id: 'p2', left: '28%', top: '21%', size: 2.5, delay: '1.8s', duration: '13s', color: 'bg-[#8063B5]/55' },
  { id: 'p3', left: '47%', top: '12%', size: 2, delay: '3.2s', duration: '10s', color: 'bg-white/40' },
  { id: 'p4', left: '72%', top: '18%', size: 2.5, delay: '2.4s', duration: '12s', color: 'bg-[#C81D4E]/50' },
  { id: 'p5', left: '88%', top: '34%', size: 2, delay: '0.9s', duration: '14s', color: 'bg-[#D9D9E0]/40' },
  { id: 'p6', left: '19%', top: '64%', size: 2, delay: '4.1s', duration: '12s', color: 'bg-[#8063B5]/45' },
  { id: 'p7', left: '63%', top: '72%', size: 2.5, delay: '1.2s', duration: '11s', color: 'bg-[#D9D9E0]/40' },
  { id: 'p8', left: '84%', top: '82%', size: 2, delay: '2.8s', duration: '13s', color: 'bg-[#C81D4E]/45' },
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
            y: -140,
            rotation: 28,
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
            y: -85,
            rotation: -20,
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
      {/* Subtle static architectural perspective grid (masked cleanly on desktop/tablet) */}
      <div className="spatial-grid-overlay absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]" />

      {/* Refined obsidian-burgundy atmospheric background */}
      <div
        className="absolute -top-40 left-[12%] h-[520px] w-[520px] rounded-full opacity-50 md:h-[680px] md:w-[680px] md:opacity-55"
        style={{
          background:
            'radial-gradient(circle, rgba(74, 7, 31, 0.44) 0%, rgba(41, 8, 19, 0.16) 45%, transparent 72%)',
        }}
      />
      <div
        className="hidden md:block absolute top-[32%] -right-32 h-[640px] w-[640px] rounded-full opacity-45"
        style={{
          background:
            'radial-gradient(circle, rgba(128, 99, 181, 0.22) 0%, rgba(41, 8, 19, 0.08) 48%, transparent 72%)',
        }}
      />
      <div
        className="hidden md:block absolute -bottom-40 left-[8%] h-[600px] w-[600px] rounded-full opacity-45"
        style={{
          background:
            'radial-gradient(circle, rgba(74, 7, 31, 0.34) 0%, transparent 70%)',
        }}
      />

      {/* Fine ambient spatial particles (compositor-safe, subtle opacity) */}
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

      {/* Small floating architectural glass facets on desktop fine-pointer devices only */}
      {enableParallax && (
        <>
          <div className="ambient-facet-near absolute left-[6%] top-[22%] hidden h-20 w-20 rounded-2xl border border-white/[0.09] bg-gradient-to-br from-white/[0.04] to-transparent shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] lg:block" />
          <div className="ambient-facet-far absolute right-[7%] top-[18%] hidden h-12 w-12 rounded-xl border border-[#8063B5]/25 bg-[#8063B5]/[0.04] lg:block" />
          <div className="ambient-facet-far absolute right-[8%] top-[58%] hidden h-28 w-28 rounded-full border border-[#8063B5]/20 lg:block" />
          <div className="ambient-facet-near absolute left-[14%] top-[76%] hidden h-16 w-16 rounded-xl border border-[#4A071F]/45 bg-[#4A071F]/15 lg:block" />
        </>
      )}
    </div>
  );
}
