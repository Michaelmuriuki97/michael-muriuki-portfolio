import { ReactNode, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { useSpatialMotion } from '../hooks/useSpatialMotion';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

function DesktopMagneticWrapper({
  children,
  className,
  strength,
}: {
  children: ReactNode;
  className: string;
  strength: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 280, damping: 22, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 280, damping: 22, mass: 0.4 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    rawX.set(Math.max(-10, Math.min(10, dx * strength)));
    rawY.set(Math.max(-8, Math.min(8, dy * strength)));
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function MagneticButton({
  children,
  className = '',
  strength = 0.22,
}: MagneticButtonProps) {
  const { enableParallax } = useSpatialMotion();

  const hasDisplayClass = /\b(hidden|block|inline-block|inline-flex|flex|grid)\b/.test(
    className,
  );
  const resolvedClassName = `${hasDisplayClass ? '' : 'inline-block '}${className}`.trim();

  if (!enableParallax) {
    return <div className={resolvedClassName}>{children}</div>;
  }

  return (
    <DesktopMagneticWrapper className={resolvedClassName} strength={strength}>
      {children}
    </DesktopMagneticWrapper>
  );
}
