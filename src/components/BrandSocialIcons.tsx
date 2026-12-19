import { useId } from 'react';

interface BrandIconProps {
  className?: string;
}

export function WhatsAppColorIcon({ className = 'h-5 w-5' }: BrandIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="11" fill="#25D366" />
      <path
        d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z"
        fill="#FFFFFF"
      />
      <path
        d="M6.3 17.7l.75-2.74a6.45 6.45 0 1 1 2.4 2.38L6.3 17.7z"
        stroke="#FFFFFF"
        strokeWidth="1.25"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

export function GitHubColorIcon({ className = 'h-5 w-5' }: BrandIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="11" fill="#24292F" stroke="#F0F6FC" strokeOpacity="0.22" strokeWidth="1" />
      <path
        d="M12 4.8C8.02 4.8 4.8 8.03 4.8 12.02c0 3.19 2.06 5.89 4.92 6.85.36.07.49-.16.49-.35 0-.17-.01-.74-.01-1.35-2 .44-2.42-.85-2.42-.85-.33-.83-.8-1.05-.8-1.05-.65-.45.05-.44.05-.44.72.05 1.1.74 1.1.74.64 1.1 1.68.78 2.09.6.06-.47.25-.78.45-.96-1.6-.18-3.28-.8-3.28-3.57 0-.79.28-1.43.74-1.94-.07-.18-.32-.92.07-1.91 0 0 .6-.19 1.98.74a6.83 6.83 0 0 1 3.6 0c1.38-.93 1.98-.74 1.98-.74.39.99.14 1.73.07 1.91.46.51.74 1.15.74 1.94 0 2.78-1.69 3.39-3.29 3.57.26.22.49.66.49 1.33 0 .96-.01 1.74-.01 1.98 0 .19.13.42.5.35a7.21 7.21 0 0 0 4.91-6.85c0-3.99-3.22-7.22-7.2-7.22z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function InstagramColorIcon({ className = 'h-5 w-5' }: BrandIconProps) {
  const uid = useId().replace(/:/g, '');
  const gradId = `ig-grad-${uid}`;
  const glowId = `ig-glow-${uid}`;

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <radialGradient id={gradId} cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#FDF497" />
          <stop offset="8%" stopColor="#FDF497" />
          <stop offset="42%" stopColor="#FD5949" />
          <stop offset="68%" stopColor="#D6249F" />
          <stop offset="100%" stopColor="#285AEB" />
        </radialGradient>
        <radialGradient id={glowId} cx="75%" cy="12%" r="90%">
          <stop offset="0%" stopColor="#6549D5" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#6549D5" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="1.5" y="1.5" width="21" height="21" rx="6" fill={`url(#${gradId})`} />
      <rect x="1.5" y="1.5" width="21" height="21" rx="6" fill={`url(#${glowId})`} />
      <rect
        x="5.75"
        y="5.75"
        width="12.5"
        height="12.5"
        rx="3.75"
        stroke="#FFFFFF"
        strokeWidth="1.7"
      />
      <circle cx="12" cy="12" r="3.1" stroke="#FFFFFF" strokeWidth="1.7" />
      <circle cx="15.75" cy="8.25" r="0.95" fill="#FFFFFF" />
    </svg>
  );
}

export function GmailColorIcon({ className = 'h-5 w-5' }: BrandIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path d="M2 7.5V18a1.5 1.5 0 0 0 1.5 1.5H6V11.3L2 8.2v-.7z" fill="#4285F4" />
      <path d="M22 7.5V18a1.5 1.5 0 0 1-1.5 1.5H18V11.3l4-3.1v-.7z" fill="#34A853" />
      <path d="M18 11.3V6l-6 4.6L6 6v5.3l6 4.5 6-4.5z" fill="#EA4335" />
      <path
        d="M18 6l2.45-1.85A1.3 1.3 0 0 1 22.5 5.2v2.45L18 11.3V6z"
        fill="#FBBC04"
      />
      <path
        d="M6 6L3.55 4.15A1.3 1.3 0 0 0 1.5 5.2v2.45L6 11.3V6z"
        fill="#C5221F"
      />
    </svg>
  );
}
