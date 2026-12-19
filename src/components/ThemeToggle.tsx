import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface ThemeToggleProps {
  className?: string;
  tone?: 'auto' | 'light';
}

export function ThemeToggle({ className = '', tone = 'auto' }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';
  const label = isDark ? 'Switch to light theme' : 'Switch to dark theme';
  const colorClasses =
    tone === 'light'
      ? 'text-white/80 hover:text-white'
      : 'text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className={`action-icon h-10 w-10 min-h-[40px] min-w-[40px] sm:min-h-[44px] sm:min-w-[44px] ${colorClasses} transition-colors ${className}`}
    >
      {isDark ? (
        <Sun className="h-[18px] w-[18px]" aria-hidden="true" />
      ) : (
        <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
      )}
    </button>
  );
}
