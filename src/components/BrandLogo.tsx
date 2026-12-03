import { useId } from 'react';

interface BrandLogoProps {
  variant?: 'mark' | 'lockup';
  layout?: 'horizontal' | 'stacked';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const MARK_SIZE_CLASSES = {
  sm: 'h-7 w-7 sm:h-8 sm:w-8',
  md: 'h-9 w-9',
  lg: 'h-16 w-16 sm:h-[76px] sm:w-[76px]',
  xl: 'h-20 w-20 sm:h-24 sm:w-24 md:h-28 md:w-28',
} as const;

const TEXT_SIZE_CLASSES = {
  sm: 'text-[13px] tracking-[0.06em] sm:text-sm sm:tracking-[0.18em]',
  md: 'text-sm tracking-[0.18em] sm:text-base sm:tracking-[0.2em]',
  lg: 'text-base tracking-[0.22em] sm:text-lg sm:tracking-[0.26em]',
  xl: 'text-base tracking-[0.26em] sm:text-xl sm:tracking-[0.3em] md:text-2xl md:tracking-[0.34em]',
} as const;

export function BrandLogo({
  variant = 'lockup',
  layout = 'horizontal',
  size = 'sm',
  className = '',
}: BrandLogoProps) {
  const uid = useId().replace(/:/g, '');
  const silverLId = `mm-silver-l-${uid}`;
  const silverRId = `mm-silver-r-${uid}`;
  const bladeId = `mm-blade-${uid}`;
  const shadowId = `mm-shadow-${uid}`;

  const layoutClasses =
    layout === 'stacked'
      ? 'flex-col items-center justify-center gap-5 sm:gap-6 text-center'
      : 'items-center gap-2 sm:gap-3';

  return (
    <span className={`inline-flex max-w-full ${layoutClasses} ${className}`}>
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`${MARK_SIZE_CLASSES[size]} shrink-0`}
      >
        <defs>
          <linearGradient id={silverLId} x1="17" y1="11" x2="56" y2="79" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="45%" stopColor="#E5E6EC" />
            <stop offset="100%" stopColor="#A8AAB6" />
          </linearGradient>
          <linearGradient id={silverRId} x1="53" y1="28" x2="96" y2="91" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F7F7FA" />
            <stop offset="55%" stopColor="#D7D8E2" />
            <stop offset="100%" stopColor="#9A9CA8" />
          </linearGradient>
          <linearGradient id={bladeId} x1="4" y1="96" x2="96" y2="4" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3B1158" />
            <stop offset="50%" stopColor="#6B2A94" />
            <stop offset="100%" stopColor="#521B76" />
          </linearGradient>
          <filter id={shadowId} x="-12%" y="-12%" width="128%" height="128%">
            <feDropShadow dx="1.5" dy="2.5" stdDeviation="2.2" floodColor="#000000" floodOpacity="0.58" />
          </filter>
        </defs>

        <g filter={`url(#${shadowId})`}>
          <path
            d="M17 11 L56.5 48.5 L49.5 55.2 L26.2 33.5 V71.8 L17 79.8 Z"
            fill={`url(#${silverLId})`}
            stroke="#FFFFFF"
            strokeOpacity="0.35"
            strokeWidth="0.6"
            strokeLinejoin="miter"
          />

          <path
            d="M53.5 66.5 L58.5 60.8 L62.5 64.5 L96 28 V90.6 H86.5 V51.5 L62.5 76.5 Z"
            fill={`url(#${silverRId})`}
            stroke="#FFFFFF"
            strokeOpacity="0.3"
            strokeWidth="0.6"
            strokeLinejoin="miter"
          />

          <path
            d="M4 96 C36 69 68 38 96 4.2 V20.2 C67 51 35 76 4 96 Z"
            fill={`url(#${bladeId})`}
            stroke="#A574D8"
            strokeOpacity="0.4"
            strokeWidth="0.5"
            strokeLinejoin="miter"
          />
        </g>
      </svg>

      {variant === 'lockup' && (
        <span
          className={`font-display font-bold text-silver-luminous truncate sm:whitespace-nowrap ${TEXT_SIZE_CLASSES[size]}`}
        >
          MICHAEL MURIUKI
        </span>
      )}
    </span>
  );
}
