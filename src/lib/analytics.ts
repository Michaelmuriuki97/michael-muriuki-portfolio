const GA_SCRIPT_ID = 'mm-ga-gtag-script';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    [key: string]: unknown;
  }
}

const DEFAULT_GA_MEASUREMENT_ID = 'G-33CWW8PTL0';

export function getGaMeasurementId(): string {
  const raw = import.meta.env.VITE_GA_MEASUREMENT_ID;
  if (typeof raw === 'string') {
    const cleaned = raw.trim().replace(/^["']+/, '').replace(/["']+$/, '').trim();
    if (cleaned && /^G-[A-Z0-9]{4,20}$/i.test(cleaned)) {
      return cleaned;
    }
  }
  return DEFAULT_GA_MEASUREMENT_ID;
}

export function isAnalyticsConfigured(): boolean {
  return Boolean(getGaMeasurementId());
}

function expireCookie(name: string) {
  const host = window.location.hostname;
  const domainParts = host.split('.');
  const candidateDomains = new Set<string>(['', host, `.${host}`]);
  if (domainParts.length >= 2) {
    candidateDomains.add(`.${domainParts.slice(-2).join('.')}`);
  }

  for (const domain of candidateDomains) {
    const domainAttr = domain ? `; domain=${domain}` : '';
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domainAttr}; SameSite=Lax`;
  }
}

export function clearAnalyticsCookies() {
  if (typeof document === 'undefined') return;
  const cookies = document.cookie ? document.cookie.split(';') : [];
  for (const entry of cookies) {
    const eqIdx = entry.indexOf('=');
    const name = (eqIdx >= 0 ? entry.slice(0, eqIdx) : entry).trim();
    if (
      name === '_ga' ||
      name === '_gid' ||
      name.startsWith('_ga_') ||
      name.startsWith('_gat')
    ) {
      expireCookie(name);
    }
  }
}

export function disableAnalytics() {
  if (typeof window === 'undefined') return;
  const measurementId = getGaMeasurementId();
  if (measurementId) {
    window[`ga-disable-${measurementId}`] = true;
  }
  const existingScript = document.getElementById(GA_SCRIPT_ID);
  if (existingScript) {
    existingScript.remove();
  }
  clearAnalyticsCookies();
}

export function initializeAnalyticsIfConsented(analyticsConsent: boolean): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }

  const measurementId = getGaMeasurementId();
  if (!analyticsConsent || !measurementId) {
    disableAnalytics();
    return false;
  }

  window[`ga-disable-${measurementId}`] = false;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag() {
      // Google gtag.js requires pushing the native `arguments` (IArguments) object
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments);
    };
  }

  if (!document.getElementById(GA_SCRIPT_ID)) {
    const script = document.createElement('script');
    script.id = GA_SCRIPT_ID;
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
    document.head.appendChild(script);

    const isHttps = window.location.protocol === 'https:';
    window.gtag('js', new Date());
    window.gtag('config', measurementId, {
      anonymize_ip: true,
      send_page_view: false,
      ...(isHttps ? { cookie_flags: 'SameSite=Lax;Secure' } : {}),
    });
  }

  return true;
}

export function trackPageView(
  pagePath: string,
  pageTitle: string,
  analyticsConsent: boolean,
): boolean {
  if (typeof window === 'undefined') return false;
  if (!initializeAnalyticsIfConsented(analyticsConsent)) {
    return false;
  }
  if (typeof window.gtag !== 'function') {
    return false;
  }

  window.gtag('event', 'page_view', {
    page_path: pagePath,
    page_title: pageTitle,
    page_location: window.location.href,
  });
  return true;
}

export function trackAnalyticsEvent(
  eventName: string,
  params: Record<string, string | number | boolean>,
  analyticsConsent: boolean,
): boolean {
  if (typeof window === 'undefined' || !analyticsConsent) return false;
  if (!initializeAnalyticsIfConsented(analyticsConsent)) {
    return false;
  }
  if (typeof window.gtag !== 'function') {
    return false;
  }

  window.gtag('event', eventName, params);
  return true;
}
