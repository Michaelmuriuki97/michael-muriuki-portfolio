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
        d="M16.95 14.22c-.27-.14-1.6-.79-1.85-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.15-.42-2.18-1.35-.8-.72-1.35-1.6-1.5-1.88-.16-.27-.02-.42.12-.55.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.01-.22-.53-.45-.46-.61-.47h-.52c-.18 0-.48.07-.72.34-.25.27-.95.93-.95 2.26 0 1.33.97 2.62 1.1 2.8.14.18 1.91 2.91 4.62 4.09.65.28 1.15.44 1.54.57.65.2 1.24.18 1.7.11.52-.08 1.6-.65 1.83-1.28.23-.63.23-1.17.16-1.28-.07-.11-.25-.18-.52-.32z"
        fill="#FFFFFF"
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
      className={`${className} text-[#181717] dark:text-[#FFFFFF]`}
    >
      <path
        d="M12 2.5C6.75 2.5 2.5 6.76 2.5 12.02c0 4.21 2.72 7.77 6.5 9.03.48.09.65-.21.65-.46 0-.23-.01-.98-.01-1.78-2.64.57-3.2-1.12-3.2-1.12-.43-1.1-1.06-1.39-1.06-1.39-.86-.59.07-.58.07-.58.95.07 1.45.98 1.45.98.85 1.45 2.22 1.03 2.76.79.09-.62.33-1.03.6-1.27-2.11-.24-4.33-1.06-4.33-4.7 0-1.04.37-1.89.98-2.56-.1-.24-.43-1.21.09-2.52 0 0 .8-.26 2.61.98a9.02 9.02 0 0 1 4.76 0c1.81-1.24 2.61-.98 2.61-.98.52 1.31.19 2.28.09 2.52.61.67.98 1.52.98 2.56 0 3.65-2.22 4.46-4.34 4.69.34.29.65.87.65 1.75 0 1.27-.01 2.29-.01 2.6 0 .25.17.56.66.46a9.52 9.52 0 0 0 6.49-9.03C21.5 6.76 17.25 2.5 12 2.5z"
        fill="currentColor"
      />
    </svg>
  );
}

export function InstagramColorIcon({ className = 'h-5 w-5' }: BrandIconProps) {
  const gradId = `ig-brand-grad-${useId().replace(/:/g, '')}`;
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
          <stop offset="5%" stopColor="#FDF497" />
          <stop offset="45%" stopColor="#FD5949" />
          <stop offset="60%" stopColor="#D6249F" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect x="2" y="2" width="20" height="20" rx="5.5" fill={`url(#${gradId})`} />
      <rect
        x="5.75"
        y="5.75"
        width="12.5"
        height="12.5"
        rx="3.75"
        stroke="#FFFFFF"
        strokeWidth="1.6"
      />
      <circle cx="12" cy="12" r="3" stroke="#FFFFFF" strokeWidth="1.6" />
      <circle cx="15.8" cy="8.2" r="0.95" fill="#FFFFFF" />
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
      <path
        d="M3 18.25V8.5l4.2 3.15v7.6H4a1 1 0 0 1-1-1z"
        fill="#4285F4"
      />
      <path
        d="M21 18.25V8.5l-4.2 3.15v7.6H20a1 1 0 0 0 1-1z"
        fill="#34A853"
      />
      <path
        d="M16.8 11.65V5.75L12 9.35 7.2 5.75v5.9L12 15.25l4.8-3.6z"
        fill="#EA4335"
      />
      <path
        d="M3 8.5V6.6a1.85 1.85 0 0 1 2.96-1.48L7.2 6.05v5.6L3 8.5z"
        fill="#C5221F"
      />
      <path
        d="M21 8.5V6.6a1.85 1.85 0 0 0-2.96-1.48l-1.24.93v5.6L21 8.5z"
        fill="#FBBC05"
      />
    </svg>
  );
}
