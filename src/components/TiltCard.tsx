import { ReactNode, useRef, useState } from 'react';
import { useSpatialMotion } from '../hooks/useSpatialMotion';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTiltDeg?: number;
  specular?: boolean;
}

export function TiltCard({
  children,
  className = '',
  maxTiltDeg = 6,
  specular = true,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const { enableParallax } = useSpatialMotion();
  const [hoverTransform, setHoverTransform] = useState<string | undefined>(undefined);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enableParallax) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    if (specular) {
      el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
      el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
    }

    const rotateY = (px - 0.5) * (maxTiltDeg * 2);
    const rotateX = (0.5 - py) * (maxTiltDeg * 2);
    setHoverTransform(
      `perspective(1200px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.01, 1.01, 1.01)`,
    );
  };

  const handleMouseLeave = () => {
    if (hoverTransform) {
      setHoverTransform(undefined);
    }
  };

  if (!enableParallax) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={hoverTransform ? { transform: hoverTransform } : undefined}
      className={`transition-transform duration-200 ease-out ${
        specular ? 'specular-surface' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}
