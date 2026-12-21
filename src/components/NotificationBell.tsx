import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Bell, BellRing, ExternalLink, X } from 'lucide-react';
import { Language, useLanguage } from '../context/LanguageContext';
import type { Announcement } from '../lib/announcements';
import { scrollToSectionById } from '../lib/scroll';

const READ_STORAGE_KEY = 'portfolio_read_announcements_v1';
const BROWSER_ALERTS_KEY = 'portfolio_browser_alerts_enabled_v1';

interface NotificationCopy {
  bellLabel: string;
  bellUnreadLabel: string;
  heading: string;
  closeLabel: string;
  markAllRead: string;
  emptyTitle: string;
  emptyBody: string;
  loading: string;
  errorText: string;
  categoryProject: string;
  categoryAnnouncement: string;
  openLinkFallback: string;
  enableAlerts: string;
  alertsEnabled: string;
  alertsBlocked: string;
  unreadLabel: string;
}

const COPY_BY_LANG: Record<Language, NotificationCopy> = {
  en: {
    bellLabel: 'Updates and announcements',
    bellUnreadLabel: 'Updates and announcements, unread items available',
    heading: 'Updates',
    closeLabel: 'Close updates panel',
    markAllRead: 'Mark all read',
    emptyTitle: 'No updates yet',
    emptyBody: 'New announcements and project updates will appear here live.',
    loading: 'Loading updates...',
    errorText: 'Could not load updates right now.',
    categoryProject: 'Project update',
    categoryAnnouncement: 'Announcement',
    openLinkFallback: 'View update',
    enableAlerts: 'Enable live alerts',
    alertsEnabled: 'Live alerts on',
    alertsBlocked: 'Browser alerts blocked',
    unreadLabel: 'Unread',
  },
  sw: {
    bellLabel: 'Taarifa na matangazo',
    bellUnreadLabel: 'Taarifa na matangazo, kuna mapya ambayo hayajasomwa',
    heading: 'Taarifa',
    closeLabel: 'Funga dirisha la taarifa',
    markAllRead: 'Weka yote yamesomwa',
    emptyTitle: 'Hakuna taarifa bado',
    emptyBody: 'Matangazo mapya na masasisho ya miradi yataonekana hapa moja kwa moja.',
    loading: 'Inapakia taarifa...',
    errorText: 'Haikuwezekana kupakia taarifa kwa sasa.',
    categoryProject: 'Sasisho la mradi',
    categoryAnnouncement: 'Tangazo',
    openLinkFallback: 'Fungua taarifa',
    enableAlerts: 'Washa arifa za moja kwa moja',
    alertsEnabled: 'Arifa zimewashwa',
    alertsBlocked: 'Arifa zimezuiwa kwenye kivinjari',
    unreadLabel: 'Haijasomwa',
  },
  fr: {
    bellLabel: 'Mises à jour et annonces',
    bellUnreadLabel: 'Mises à jour et annonces non lues disponibles',
    heading: 'Mises à jour',
    closeLabel: 'Fermer le panneau des mises à jour',
    markAllRead: 'Tout marquer lu',
    emptyTitle: 'Aucune mise à jour',
    emptyBody: 'Les nouvelles annonces et évolutions de projets apparaîtront ici en direct.',
    loading: 'Chargement...',
    errorText: 'Impossible de charger les mises à jour pour le moment.',
    categoryProject: 'Projet',
    categoryAnnouncement: 'Annonce',
    openLinkFallback: 'Voir la mise à jour',
    enableAlerts: 'Activer les alertes en direct',
    alertsEnabled: 'Alertes en direct actives',
    alertsBlocked: 'Alertes bloquées par le navigateur',
    unreadLabel: 'Non lu',
  },
  es: {
    bellLabel: 'Actualizaciones y anuncios',
    bellUnreadLabel: 'Actualizaciones y anuncios sin leer disponibles',
    heading: 'Actualizaciones',
    closeLabel: 'Cerrar panel de actualizaciones',
    markAllRead: 'Marcar todo leído',
    emptyTitle: 'Sin actualizaciones aún',
    emptyBody: 'Los nuevos anuncios y avances de proyectos aparecerán aquí en vivo.',
    loading: 'Cargando...',
    errorText: 'No se pudieron cargar las actualizaciones ahora mismo.',
    categoryProject: 'Proyecto',
    categoryAnnouncement: 'Anuncio',
    openLinkFallback: 'Ver actualización',
    enableAlerts: 'Activar alertas en vivo',
    alertsEnabled: 'Alertas en vivo activas',
    alertsBlocked: 'Alertas bloqueadas en el navegador',
    unreadLabel: 'Sin leer',
  },
};

function readStoredIds(): string[] {
  try {
    const raw = window.localStorage.getItem(READ_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((id): id is string => typeof id === 'string').slice(-100);
  } catch {
    return [];
  }
}

function saveStoredIds(ids: Set<string>) {
  try {
    window.localStorage.setItem(READ_STORAGE_KEY, JSON.stringify(Array.from(ids).slice(-100)));
  } catch {
    // Ignore storage quota or private mode restrictions
  }
}

function formatDate(ms: number, language: Language): string {
  if (!ms) return '';
  const localeMap: Record<Language, string> = {
    en: 'en-GB',
    sw: 'sw-KE',
    fr: 'fr-FR',
    es: 'es-ES',
  };
  try {
    return new Intl.DateTimeFormat(localeMap[language], {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(new Date(ms));
  } catch {
    return '';
  }
}

function supportsBrowserNotifications(): boolean {
  return typeof window !== 'undefined' && 'Notification' in window;
}

export function NotificationBell() {
  const { language } = useLanguage();
  const copy = COPY_BY_LANG[language];

  const [isOpen, setIsOpen] = useState(false);
  const [items, setItems] = useState<Announcement[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [readIds, setReadIds] = useState<Set<string>>(() =>
    typeof window === 'undefined' ? new Set() : new Set(readStoredIds()),
  );
  const [alertsSupported] = useState<boolean>(supportsBrowserNotifications);
  const [alertsPermission, setAlertsPermission] = useState<NotificationPermission | 'unsupported'>(
    () => (supportsBrowserNotifications() ? window.Notification.permission : 'unsupported'),
  );
  const [alertsOptedIn, setAlertsOptedIn] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.localStorage.getItem(BROWSER_ALERTS_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const containerRef = useRef<HTMLDivElement | null>(null);
  const bellButtonRef = useRef<HTMLButtonElement | null>(null);
  const startedRef = useRef(false);
  const unsubscribeRef = useRef<(() => void) | null>(null);
  const hydratedRef = useRef(false);
  const knownIdsRef = useRef<Set<string>>(new Set());
  const alertsActiveRef = useRef(false);
  alertsActiveRef.current = alertsSupported && alertsPermission === 'granted' && alertsOptedIn;

  const mountedRef = useRef(true);

  const startLiveSubscription = useCallback(() => {
    if (startedRef.current || !mountedRef.current) return;
    startedRef.current = true;
    setIsLoading(true);
    setHasError(false);

    Promise.all([import('../lib/firebase'), import('../lib/announcements')])
      .then(([{ testConnection }, { subscribePublishedAnnouncements }]) => {
        if (!mountedRef.current) {
          startedRef.current = false;
          return;
        }
        void testConnection();
        const unsub = subscribePublishedAnnouncements(
          (nextItems) => {
            if (!mountedRef.current) return;
            if (!hydratedRef.current) {
              hydratedRef.current = true;
              knownIdsRef.current = new Set(nextItems.map((i) => i.id));
            } else {
              for (const item of nextItems) {
                if (!knownIdsRef.current.has(item.id)) {
                  knownIdsRef.current.add(item.id);
                  if (alertsActiveRef.current && supportsBrowserNotifications()) {
                    try {
                      new window.Notification(item.title, {
                        body: item.summary,
                        tag: item.id,
                      });
                    } catch {
                      // Ignore environments that block direct Notification construction
                    }
                  }
                }
              }
            }

            setItems(nextItems);
            setIsLoading(false);
            setHasError(false);
          },
          () => {
            if (unsubscribeRef.current) {
              unsubscribeRef.current();
              unsubscribeRef.current = null;
            }
            startedRef.current = false;
            if (!mountedRef.current) return;
            setIsLoading(false);
            setHasError(true);
          },
        );
        if (!mountedRef.current) {
          unsub();
          startedRef.current = false;
          return;
        }
        unsubscribeRef.current = unsub;
      })
      .catch(() => {
        startedRef.current = false;
        if (!mountedRef.current) return;
        setIsLoading(false);
        setHasError(true);
      });
  }, []);

  // Defer live listener setup until browser idle time so initial page rendering stays instant
  useEffect(() => {
    mountedRef.current = true;
    type WindowWithIdle = Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const win = window as WindowWithIdle;
    let idleId = 0;
    let timerId = 0;

    if (win.requestIdleCallback) {
      idleId = win.requestIdleCallback(startLiveSubscription, { timeout: 2200 });
    } else {
      timerId = window.setTimeout(startLiveSubscription, 1400);
    }

    return () => {
      mountedRef.current = false;
      startedRef.current = false;
      window.clearTimeout(timerId);
      if (idleId && win.cancelIdleCallback) {
        win.cancelIdleCallback(idleId);
      }
      if (unsubscribeRef.current) {
        unsubscribeRef.current();
        unsubscribeRef.current = null;
      }
    };
  }, [startLiveSubscription]);

  // Dismiss on Escape or outside pointer click
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        window.setTimeout(() => bellButtonRef.current?.focus(), 20);
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const unreadCount = useMemo(
    () => items.reduce((count, item) => (readIds.has(item.id) ? count : count + 1), 0),
    [items, readIds],
  );

  const markAsRead = (id: string) => {
    setReadIds((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      saveStoredIds(next);
      return next;
    });
  };

  const markAllRead = () => {
    const next = new Set(readIds);
    for (const item of items) {
      next.add(item.id);
    }
    setReadIds(next);
    saveStoredIds(next);
  };

  const handleToggleBrowserAlerts = async () => {
    if (!supportsBrowserNotifications()) return;

    if (alertsOptedIn && alertsPermission === 'granted') {
      setAlertsOptedIn(false);
      try {
        window.localStorage.setItem(BROWSER_ALERTS_KEY, 'false');
      } catch {
        // Ignore storage error
      }
      return;
    }

    if (window.Notification.permission === 'denied') {
      setAlertsPermission('denied');
      return;
    }

    try {
      const result = await window.Notification.requestPermission();
      setAlertsPermission(result);
      const enabled = result === 'granted';
      setAlertsOptedIn(enabled);
      try {
        window.localStorage.setItem(BROWSER_ALERTS_KEY, enabled ? 'true' : 'false');
      } catch {
        // Ignore storage error
      }
    } catch {
      setAlertsPermission(window.Notification.permission);
    }
  };

  const handleOpenToggle = () => {
    startLiveSubscription();
    setIsOpen((prev) => !prev);
  };

  const handleInternalLink = (id: string, url: string) => {
    markAsRead(id);
    if (url.startsWith('#')) {
      const sectionId = url.slice(1);
      setIsOpen(false);
      scrollToSectionById(sectionId);
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={bellButtonRef}
        type="button"
        onClick={handleOpenToggle}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        aria-controls="portfolio-updates-panel"
        aria-label={unreadCount > 0 ? copy.bellUnreadLabel : copy.bellLabel}
        className="action-icon relative"
      >
        <Bell className="h-[18px] w-[18px]" aria-hidden="true" />
        {unreadCount > 0 && (
          <span
            aria-hidden="true"
            className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#B84700]"
          />
        )}
      </button>

      {isOpen && (
        <section
          id="portfolio-updates-panel"
          role="dialog"
          aria-modal="false"
          aria-labelledby="portfolio-updates-heading"
          className="fixed inset-x-3 top-[72px] z-50 flex max-h-[min(76dvh,480px)] flex-col overflow-hidden rounded-[20px] border border-[var(--border-strong)] bg-[#FFFFFF] text-[#000000] dark:bg-[#000000] dark:text-[#FFFFFF] sm:inset-x-auto sm:absolute sm:right-0 sm:top-[calc(100%+0.625rem)] sm:w-[360px]"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[#FFFFFF] px-4 py-3 dark:bg-[#000000]">
            <h2
              id="portfolio-updates-heading"
              className="font-display text-sm font-semibold tracking-tight text-[var(--fg-primary)]"
            >
              {copy.heading}
            </h2>

            <div className="flex items-center gap-1.5">
              {unreadCount > 0 && (
                <button
                  type="button"
                  onClick={markAllRead}
                  className="action-link action-subtle min-h-[34px] px-2.5 py-1 text-[12px] font-medium whitespace-nowrap"
                >
                  {copy.markAllRead}
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  window.setTimeout(() => bellButtonRef.current?.focus(), 20);
                }}
                aria-label={copy.closeLabel}
                className="action-icon -mr-1 min-h-[36px] min-w-[36px]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto bg-[#FFFFFF] px-3 py-3 dark:bg-[#000000]">
            {isLoading && items.length === 0 ? (
              <p className="px-2 py-6 text-center text-xs text-[var(--fg-secondary)]">
                {copy.loading}
              </p>
            ) : hasError && items.length === 0 ? (
              <p className="px-2 py-6 text-center text-xs text-[var(--fg-secondary)]">
                {copy.errorText}
              </p>
            ) : items.length === 0 ? (
              <div className="px-3 py-8 text-center">
                <p className="text-sm font-medium text-[var(--fg-primary)]">{copy.emptyTitle}</p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--fg-secondary)]">
                  {copy.emptyBody}
                </p>
              </div>
            ) : (
              <ul className="space-y-2">
                {items.map((item) => {
                  const isUnread = !readIds.has(item.id);
                  const dateText = formatDate(item.createdAtMs || item.updatedAtMs, language);
                  const isExternal =
                    item.linkUrl.startsWith('http://') || item.linkUrl.startsWith('https://');
                  const isInternalHash = item.linkUrl.startsWith('#');

                  return (
                    <li key={item.id}>
                      <article
                        onClick={() => markAsRead(item.id)}
                        className={`rounded-[16px] border px-3.5 py-3 transition-colors duration-150 ${
                          isUnread
                            ? 'border-[#B84700]/45 bg-[#F7F7F7] dark:bg-[#101012]'
                            : 'border-[var(--border-subtle)] bg-[#FFFFFF] dark:bg-[#08080A]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`text-[11px] font-semibold tracking-[0.06em] uppercase ${
                              item.category === 'project'
                                ? 'text-[#B84700] dark:text-[#F07832]'
                                : 'text-[var(--fg-muted)]'
                            }`}
                          >
                            {item.category === 'project'
                              ? copy.categoryProject
                              : copy.categoryAnnouncement}
                          </span>
                          <div className="flex items-center gap-2 shrink-0">
                            {dateText && (
                              <time
                                dateTime={new Date(item.createdAtMs || item.updatedAtMs).toISOString()}
                                className="font-mono text-[11px] text-[var(--fg-muted)]"
                              >
                                {dateText}
                              </time>
                            )}
                            {isUnread && (
                              <span
                                aria-label={copy.unreadLabel}
                                className="h-2 w-2 rounded-full bg-[#B84700]"
                              />
                            )}
                          </div>
                        </div>

                        <h3 className="mt-1.5 text-[13.5px] font-semibold leading-snug text-[var(--fg-primary)]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--fg-secondary)]">
                          {item.summary}
                        </p>

                        {item.linkUrl && (
                          <div className="mt-2.5">
                            {isInternalHash ? (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleInternalLink(item.id, item.linkUrl);
                                }}
                                className="action-link action-subtle min-h-[34px] px-2.5 py-1 text-xs font-medium text-[#B84700] dark:text-[#F07832]"
                              >
                                <span>{item.linkLabel || copy.openLinkFallback}</span>
                              </button>
                            ) : (
                              <a
                                href={item.linkUrl}
                                target={isExternal ? '_blank' : undefined}
                                rel={isExternal ? 'noopener noreferrer' : undefined}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  markAsRead(item.id);
                                }}
                                className="action-link action-subtle min-h-[34px] px-2.5 py-1 text-xs font-medium text-[#B84700] dark:text-[#F07832]"
                              >
                                <span>{item.linkLabel || copy.openLinkFallback}</span>
                                {isExternal && (
                                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                )}
                              </a>
                            )}
                          </div>
                        )}
                      </article>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {/* Optional browser alerts footer (only when browser supports Notification API) */}
          {alertsSupported && (
            <div className="border-t border-[var(--border-subtle)] bg-[#FFFFFF] px-4 py-2.5 dark:bg-[#000000]">
              <button
                type="button"
                onClick={() => void handleToggleBrowserAlerts()}
                disabled={alertsPermission === 'denied'}
                className="action-link action-secondary min-h-[38px] w-full justify-center text-xs font-medium"
              >
                <BellRing className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {alertsPermission === 'denied'
                    ? copy.alertsBlocked
                    : alertsOptedIn && alertsPermission === 'granted'
                      ? copy.alertsEnabled
                      : copy.enableAlerts}
                </span>
              </button>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
