import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import {
  disableAnalytics,
  initializeAnalyticsIfConsented,
  isAnalyticsConfigured,
} from '../lib/analytics';

export const CONSENT_STORAGE_KEY = 'mm_portfolio_cookie_consent_v1';
export const OPTIONAL_FUNCTIONAL_STORAGE_KEYS = [
  'mm-theme',
  'mm_portfolio_language',
] as const;

const CONSENT_VERSION = 1;

export type ConsentMethod = 'accept_all' | 'reject_optional' | 'custom';

export interface CookieConsentState {
  version: number;
  essential: true;
  analytics: boolean;
  functional: boolean;
  updatedAt: string;
  method: ConsentMethod;
}

interface ConsentContextValue {
  consent: CookieConsentState | null;
  analyticsConsent: boolean;
  functionalConsent: boolean;
  analyticsConfigured: boolean;
  bannerVisible: boolean;
  preferencesOpen: boolean;
  acceptAll: () => void;
  rejectOptional: () => void;
  savePreferences: (analytics: boolean, functional: boolean) => void;
  openPreferences: () => void;
  closePreferences: () => void;
}

const ConsentContext = createContext<ConsentContextValue | undefined>(undefined);

function clearOptionalFunctionalStorage() {
  if (typeof window === 'undefined') return;
  for (const key of OPTIONAL_FUNCTIONAL_STORAGE_KEYS) {
    try {
      window.localStorage.removeItem(key);
    } catch {
      // Ignore storage access errors
    }
  }
}

function parseStoredConsent(raw: string | null): CookieConsentState | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<CookieConsentState>;
    if (
      parsed &&
      typeof parsed === 'object' &&
      parsed.version === CONSENT_VERSION &&
      parsed.essential === true &&
      typeof parsed.analytics === 'boolean' &&
      typeof parsed.updatedAt === 'string' &&
      (parsed.method === 'accept_all' ||
        parsed.method === 'reject_optional' ||
        parsed.method === 'custom')
    ) {
      const functional =
        typeof parsed.functional === 'boolean'
          ? parsed.functional
          : parsed.method === 'accept_all';
      return {
        version: CONSENT_VERSION,
        essential: true,
        analytics: parsed.analytics,
        functional,
        updatedAt: parsed.updatedAt,
        method: parsed.method,
      };
    }
    return null;
  } catch {
    return null;
  }
}

function readInitialConsent(): CookieConsentState | null {
  if (typeof window === 'undefined') return null;
  try {
    return parseStoredConsent(window.localStorage.getItem(CONSENT_STORAGE_KEY));
  } catch {
    return null;
  }
}

export function hasFunctionalConsentStored(): boolean {
  const stored = readInitialConsent();
  return stored?.functional === true;
}

function persistConsent(state: CookieConsentState) {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private browsing restrictions
  }
}

export function ConsentProvider({ children }: { children: ReactNode }) {
  const [consent, setConsent] = useState<CookieConsentState | null>(readInitialConsent);
  const [bannerVisible, setBannerVisible] = useState(true);
  const [preferencesOpen, setPreferencesOpen] = useState(false);

  const analyticsConsent = consent?.analytics === true;
  const functionalConsent = consent?.functional === true;
  const analyticsConfigured = isAnalyticsConfigured();

  useEffect(() => {
    if (analyticsConsent) {
      initializeAnalyticsIfConsented(true);
    } else {
      disableAnalytics();
    }
  }, [analyticsConsent]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onStorage = (event: StorageEvent) => {
      if (event.key === CONSENT_STORAGE_KEY) {
        setConsent(parseStoredConsent(event.newValue));
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const writeConsent = useCallback(
    (analytics: boolean, functional: boolean, method: ConsentMethod) => {
      const nextState: CookieConsentState = {
        version: CONSENT_VERSION,
        essential: true,
        analytics,
        functional,
        updatedAt: new Date().toISOString(),
        method,
      };
      persistConsent(nextState);
      setConsent(nextState);
      setPreferencesOpen(false);
      setBannerVisible(false);
      if (analytics) {
        initializeAnalyticsIfConsented(true);
      } else {
        disableAnalytics();
      }
      if (!functional) {
        clearOptionalFunctionalStorage();
      }
    },
    [],
  );

  const acceptAll = useCallback(() => {
    writeConsent(true, true, 'accept_all');
  }, [writeConsent]);

  const rejectOptional = useCallback(() => {
    writeConsent(false, false, 'reject_optional');
  }, [writeConsent]);

  const savePreferences = useCallback(
    (analytics: boolean, functional: boolean) => {
      writeConsent(analytics, functional, 'custom');
    },
    [writeConsent],
  );

  const openPreferences = useCallback(() => {
    setPreferencesOpen(true);
  }, []);

  const closePreferences = useCallback(() => {
    setPreferencesOpen(false);
  }, []);

  return (
    <ConsentContext.Provider
      value={{
        consent,
        analyticsConsent,
        functionalConsent,
        analyticsConfigured,
        bannerVisible,
        preferencesOpen,
        acceptAll,
        rejectOptional,
        savePreferences,
        openPreferences,
        closePreferences,
      }}
    >
      {children}
    </ConsentContext.Provider>
  );
}

export function useConsent(): ConsentContextValue {
  const ctx = useContext(ConsentContext);
  if (!ctx) {
    throw new Error('useConsent must be used within a ConsentProvider');
  }
  return ctx;
}
