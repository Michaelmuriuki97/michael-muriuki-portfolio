import { ReactNode, useRef } from 'react';
import { useSpatialMotion } from '../hooks/useSpatialMotion';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

export function MagneticButton({
  children,
  className = '',
  strength = 0.22,
}: MagneticButtonProps) {
  const { enableParallax } = useSpatialMotion();
  const ref = useRef<HTMLDivElement | null>(null);

  const hasDisplayClass = /\b(hidden|block|inline-block|inline-flex|flex|grid)\b/.test(
    className,
  );
  const resolvedClassName = `${hasDisplayClass ? '' : 'inline-block '}${className}`.trim();

  if (!enableParallax) {
    return <div className={resolvedClassName}>{children}</div>;
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    const tx = Math.max(-10, Math.min(10, dx * strength));
    const ty = Math.max(-8, Math.min(8, dy * strength));
    el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0)`;
  };

  const handlePointerLeave = () => {
    if (ref.current) {
      ref.current.style.transform = 'translate3d(0px, 0px, 0)';
    }
  };

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`${resolvedClassName} transition-transform duration-200 ease-out will-change-transform`}
    >
      {children}
    </div>
  );
}
