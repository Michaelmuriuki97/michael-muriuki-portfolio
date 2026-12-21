import { Language } from '../context/LanguageContext';

export type AppRoute =
  | 'landing'
  | 'portfolio'
  | 'privacy-policy'
  | 'terms-and-conditions'
  | 'cookie-policy'
  | 'admin'
  | 'not-found';

export const CANONICAL_ORIGIN = 'https://michael-muriuki-portfolio.pages.dev';
export const CANONICAL_OG_IMAGE = `${CANONICAL_ORIGIN}/assets/photos/software-workspace.jpg`;

export const ROUTE_PATHS: Record<AppRoute, string> = {
  landing: '/',
  portfolio: '/portfolio',
  'privacy-policy': '/privacy-policy',
  'terms-and-conditions': '/terms-and-conditions',
  'cookie-policy': '/cookie-policy',
  admin: '/admin',
  'not-found': '/404',
};

export interface RouteSeoMeta {
  title: string;
  description: string;
  canonicalUrl?: string;
  robots: string;
  ogType: 'website' | 'profile' | 'article';
}

const LANDING_TITLES: Record<Language, string> = {
  en: 'Michael Muriuki: Technology, AI & Pharmaceutical Sciences',
  sw: 'Michael Muriuki: Teknolojia, Akili Bandia na Sayansi ya Famasia',
  fr: 'Michael Muriuki : Technologie, IA et Sciences Pharmaceutiques',
  es: 'Michael Muriuki: Tecnología, IA y Ciencias Farmacéuticas',
};

const PORTFOLIO_TITLES: Record<Language, string> = {
  en: 'Portfolio of Michael Muriuki: Software, AI & Pharmacy',
  sw: 'Wasifu wa Michael Muriuki: Uhandisi wa Programu, AI na Famasia ya Kliniki',
  fr: 'Portfolio de Michael Muriuki : Génie Logiciel, IA et Pharmacie Clinique',
  es: 'Portafolio de Michael Muriuki: Ingeniería de Software, IA y Farmacia Clínica',
};

const LANDING_DESCRIPTIONS: Record<Language, string> = {
  en: 'Personal portfolio of Michael Muriuki covering software engineering, artificial intelligence systems, clinical technology and pharmaceutical sciences.',
  sw: 'Wasifu binafsi wa Michael Muriuki kuhusu uhandisi wa programu, mifumo ya akili bandia, famasia ya kliniki, OpportunityBridge na Polypharm ADE.',
  fr: 'Portfolio personnel de Michael Muriuki consacré au génie logiciel, aux systèmes d’intelligence artificielle, à la pharmacie clinique, à OpportunityBridge et à Polypharm ADE.',
  es: 'Portafolio personal de Michael Muriuki sobre ingeniería de software, inteligencia artificial, farmacia clínica, OpportunityBridge y Polypharm ADE.',
};

const PORTFOLIO_DESCRIPTIONS: Record<Language, string> = {
  en: 'Explore Michael Muriuki’s multidisciplinary portfolio featuring OpportunityBridge, Polypharm ADE clinical support, Michael’s Trading Journal and applied AI workflows from Nairobi, Kenya.',
  sw: 'Chunguza wasifu wa Michael Muriuki unaoangazia OpportunityBridge, msaada wa kitabibu wa Polypharm ADE, na mifumo ya AI kutoka Nairobi, Kenya.',
  fr: 'Découvrez le portfolio multidisciplinaire de Michael Muriuki : OpportunityBridge, aide clinique Polypharm ADE et systèmes d’IA appliquée depuis Nairobi, Kenya.',
  es: 'Explora el portafolio multidisciplinario de Michael Muriuki: OpportunityBridge, soporte clínico Polypharm ADE y sistemas de IA aplicada desde Nairobi, Kenia.',
};

const OG_LOCALE_BY_LANG: Record<Language, string> = {
  en: 'en_US',
  sw: 'sw_KE',
  fr: 'fr_FR',
  es: 'es_ES',
};

const DEFAULT_ROBOTS =
  'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

export function getRouteSeoMeta(route: AppRoute, language: Language): RouteSeoMeta {
  switch (route) {
    case 'portfolio':
      return {
        title: PORTFOLIO_TITLES[language] ?? PORTFOLIO_TITLES.en,
        description: PORTFOLIO_DESCRIPTIONS[language] ?? PORTFOLIO_DESCRIPTIONS.en,
        canonicalUrl: `${CANONICAL_ORIGIN}/portfolio`,
        robots: DEFAULT_ROBOTS,
        ogType: 'profile',
      };
    case 'privacy-policy':
      return {
        title: 'Privacy Policy: Michael Muriuki',
        description:
          'Privacy Policy for Michael Muriuki’s portfolio under the Kenya Data Protection Act, 2019, covering hosting, data handling, analytics readiness and visitor rights.',
        canonicalUrl: `${CANONICAL_ORIGIN}/privacy-policy`,
        robots: DEFAULT_ROBOTS,
        ogType: 'website',
      };
    case 'terms-and-conditions':
      return {
        title: 'Terms and Conditions: Michael Muriuki',
        description:
          'Terms and Conditions for Michael Muriuki’s portfolio website, covering permitted use, intellectual property, project demonstrations and Kenyan governing law.',
        canonicalUrl: `${CANONICAL_ORIGIN}/terms-and-conditions`,
        robots: DEFAULT_ROBOTS,
        ogType: 'website',
      };
    case 'cookie-policy':
      return {
        title: 'Cookie Policy: Michael Muriuki',
        description:
          'Cookie Policy explaining essential browser storage, consent-gated Google Analytics preparation and privacy preference controls on Michael Muriuki’s portfolio.',
        canonicalUrl: `${CANONICAL_ORIGIN}/cookie-policy`,
        robots: DEFAULT_ROBOTS,
        ogType: 'website',
      };
    case 'admin':
      return {
        title: 'Updates Manager: Michael Muriuki',
        description: 'Private updates administration page.',
        robots: 'noindex, nofollow',
        ogType: 'website',
      };
    case 'not-found':
      return {
        title: 'Page Not Found (404): Michael Muriuki',
        description: 'The requested page could not be found on Michael Muriuki’s portfolio.',
        robots: 'noindex, nofollow',
        ogType: 'website',
      };
    case 'landing':
    default:
      return {
        title: LANDING_TITLES[language] ?? LANDING_TITLES.en,
        description: LANDING_DESCRIPTIONS[language] ?? LANDING_DESCRIPTIONS.en,
        canonicalUrl: `${CANONICAL_ORIGIN}/`,
        robots: DEFAULT_ROBOTS,
        ogType: 'website',
      };
  }
}

function upsertMetaByName(name: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute('name', name);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertMetaByProperty(property: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[property="${property}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute('property', property);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function applyRouteSeoMetadata(route: AppRoute, language: Language) {
  const meta = getRouteSeoMeta(route, language);
  document.documentElement.lang = language;
  document.title = meta.title;

  const existingCanonicals = Array.from(
    document.querySelectorAll<HTMLLinkElement>('link[rel="canonical"]'),
  );
  if (meta.canonicalUrl) {
    let canonical = existingCanonicals[0];
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    for (let i = 1; i < existingCanonicals.length; i += 1) {
      existingCanonicals[i].remove();
    }
    canonical.href = meta.canonicalUrl;
  } else {
    existingCanonicals.forEach((el) => el.remove());
  }

  upsertMetaByName('description', meta.description);
  upsertMetaByName('robots', meta.robots);

  const ogUrl = meta.canonicalUrl ?? `${CANONICAL_ORIGIN}/`;
  upsertMetaByProperty('og:type', meta.ogType);
  upsertMetaByProperty('og:locale', OG_LOCALE_BY_LANG[language] ?? 'en_US');
  upsertMetaByProperty('og:url', ogUrl);
  upsertMetaByProperty('og:title', meta.title);
  upsertMetaByProperty('og:description', meta.description);
  upsertMetaByProperty('og:image', CANONICAL_OG_IMAGE);
  upsertMetaByProperty('og:image:secure_url', CANONICAL_OG_IMAGE);

  upsertMetaByName('twitter:url', ogUrl);
  upsertMetaByName('twitter:title', meta.title);
  upsertMetaByName('twitter:description', meta.description);
  upsertMetaByName('twitter:image', CANONICAL_OG_IMAGE);
}
