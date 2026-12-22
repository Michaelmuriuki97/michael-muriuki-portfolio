import { useEffect, useState } from 'react';
import { RefreshCw, WifiOff, X } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export function PWAStatusBanner() {
  const isOnline = useOnlineStatus();
  const [needRefresh, setNeedRefresh] = useState(false);
  const [dismissedUpdate, setDismissedUpdate] = useState(false);
  const [updateHandler, setUpdateHandler] = useState<
    ((reloadPage?: boolean) => Promise<void>) | null
  >(null);

  useEffect(() => {
    const handleNeedRefresh = (event: Event) => {
      const detail = (event as CustomEvent<{ updateSW: (reloadPage?: boolean) => Promise<void> }>)
        .detail;
      if (detail?.updateSW) {
        setUpdateHandler(() => detail.updateSW);
        setNeedRefresh(true);
        setDismissedUpdate(false);
      }
    };

    window.addEventListener('mm-pwa-update-available', handleNeedRefresh);
    return () => window.removeEventListener('mm-pwa-update-available', handleNeedRefresh);
  }, []);

  const showUpdate = needRefresh && !dismissedUpdate;
  const showOffline = !isOnline;

  if (!showUpdate && !showOffline) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 top-[max(4.75rem,calc(env(safe-area-inset-top)+4.5rem))] z-50 flex flex-col items-center gap-2 px-3 sm:px-6"
    >
      {showOffline && (
        <div className="pointer-events-auto flex items-center gap-2 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-primary)] px-4 py-2 text-xs font-medium text-[var(--fg-primary)]">
          <WifiOff className="h-3.5 w-3.5 shrink-0 text-[#B84700]" aria-hidden="true" />
          <span>You’re offline — showing saved content.</span>
        </div>
      )}

      {showUpdate && (
        <div className="pointer-events-auto flex items-center gap-3 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-primary)] px-4 py-2 text-xs text-[var(--fg-primary)]">
          <RefreshCw className="h-3.5 w-3.5 shrink-0 text-[#B84700]" aria-hidden="true" />
          <span className="font-medium">New version available</span>
          <button
            type="button"
            onClick={() => {
              if (updateHandler) {
                void updateHandler(true);
              } else {
                window.location.reload();
              }
            }}
            className="action-link action-primary min-h-[30px] rounded-xl px-3 py-1 text-xs font-semibold"
          >
            Update
          </button>
          <button
            type="button"
            onClick={() => setDismissedUpdate(true)}
            aria-label="Dismiss update notice"
            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-[var(--fg-secondary)] transition-colors hover:bg-[var(--btn-icon-hover-bg)] hover:text-[var(--fg-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fg-primary)]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
