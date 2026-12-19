import { useTheme } from '../context/ThemeContext';

interface BrandLogoProps {
  variant?: 'mark' | 'lockup';
  layout?: 'horizontal' | 'stacked';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  tone?: 'light' | 'dark' | 'auto';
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
  tone = 'auto',
  className = '',
}: BrandLogoProps) {
  const { theme } = useTheme();
  const effectiveTone = tone === 'auto' ? (theme === 'dark' ? 'light' : 'dark') : tone;

  const layoutClasses =
    layout === 'stacked'
      ? 'flex-col items-center justify-center gap-5 sm:gap-6 text-center'
      : 'items-center gap-2 sm:gap-3';

  const wingL = effectiveTone === 'dark' ? '#000000' : '#FFFFFF';
  const wingR = effectiveTone === 'dark' ? '#262626' : '#D4D4D4';
  const blade = '#737373';
  const textColor = effectiveTone === 'dark' ? 'text-[#000000]' : 'text-[#FFFFFF]';

  return (
    <span className={`inline-flex max-w-full ${layoutClasses} ${className}`}>
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`${MARK_SIZE_CLASSES[size]} shrink-0`}
      >
        <path
          d="M17 11 L56.5 48.5 L49.5 55.2 L26.2 33.5 V71.8 L17 79.8 Z"
          fill={wingL}
        />
        <path
          d="M53.5 66.5 L58.5 60.8 L62.5 64.5 L96 28 V90.6 H86.5 V51.5 L62.5 76.5 Z"
          fill={wingR}
        />
        <path
          d="M4 96 C36 69 68 38 96 4.2 V20.2 C67 51 35 76 4 96 Z"
          fill={blade}
        />
      </svg>

      {variant === 'lockup' && (
        <span
          className={`font-display font-bold truncate sm:whitespace-nowrap ${textColor} ${TEXT_SIZE_CLASSES[size]}`}
        >
          MICHAEL MURIUKI
        </span>
      )}
    </span>
  );
}
