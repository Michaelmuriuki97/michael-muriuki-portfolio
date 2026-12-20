import type { DevelopmentCategoryId } from './professionalDevelopment';
import type { InsightCategoryId } from './insightsArticles';

export interface NavItem {
  id: string;
  label: string;
}

export interface ExpertiseCategory {
  id: 'technology' | 'ai' | 'healthcare' | 'professional';
  title: string;
  subtitle: string;
  focusArea: string;
  skills: string[];
}

export interface TradingFocusPillar {
  id: 'analysis' | 'markets' | 'risk' | 'technology';
  title: string;
  subtitle: string;
  focusArea: string;
  points: string[];
}

export interface TradingJournalShowcaseContent {
  eyebrow: string;
  category: string;
  title: string;
  description: string;
  connectionNote: string;
  focusLabel: string;
  focusItems: string[];
  ctaLabel: string;
  previewBadge: string;
  previewUrl: string;
  previewPortalLabel: string;
  previewHeadline: string;
  previewTagline: string;
  previewActionLabel: string;
  previewAccessNote: string;
  previewModules: string[];
}

export interface TradingSectionContent {
  sectionLabel: string;
  heading: string;
  subtitle: string;
  intro: string;
  allFilterLabel: string;
  chart: {
    symbol: string;
    timeframe: string;
    illustrativeTag: string;
    disclaimer: string;
    hoverPrompt: string;
    openLabel: string;
    highLabel: string;
    lowLabel: string;
    closeLabel: string;
    sessionLabel: string;
    entryLabel: string;
    stopLossLabel: string;
    takeProfitLabel: string;
    riskRewardLabel: string;
    riskGuidelineLabel: string;
    toggles: {
      bos: string;
      choch: string;
      ob: string;
      fvg: string;
      liquidity: string;
      setup: string;
    };
  };
  featuredJournal: TradingJournalShowcaseContent;
  pillars: TradingFocusPillar[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  fullTitle?: string;
  tagline: string;
  domain: string;
  stage: string;
  liveUrl?: string;
  image: string;
  imageAlt: string;
  screenshot?: string;
  screenshotAlt?: string;
  summary: string;
  problemStatement: string;
  objectives: string[];
  highlights: {
    label: string;
    detail: string;
  }[];
  developmentProcess: string[];
  architectureNotes: string[];
  accomplishments: string[];
  technologies: string[];
}

export interface JourneyMilestone {
  id: string;
  phase: string;
  discipline: string;
  title: string;
  summary: string;
  focusPoints: string[];
}

export interface TechStackItem {
  id: string;
  name: string;
  category: 'Frontend' | 'Backend & Data' | 'Systems & AI' | 'Delivery';
  role: string;
}

export interface EditorialNote {
  id: string;
  title: string;
  discipline: string;
  excerpt: string;
}

export interface BeyondGalleryItem {
  id: string;
  image: string;
  imageAlt: string;
  theme: string;
  caption: string;
}

export const CONTACT_INFO = {
  brandName: 'MICHAEL MURIUKI',
  firstName: 'Michael',
  lastName: 'Muriuki',
  phoneDisplay: '+254 797 746 839',
  phoneHref: 'tel:+254797746839',
  whatsappNumber: '+254797746839',
  whatsappUrl: 'https://wa.me/254797746839',
  email: 'michaelmuriuki707@gmail.com',
  instagramHandle: '_the._michaels',
  instagramUrl: 'https://www.instagram.com/_the._michaels/',
  githubUrl: 'https://github.com/Michaelmuriuki97',
  portraitSrc: '/assets/aistudio/1795952125785_35e909a1.jpg',
  /**
   * Set to the public PDF path (e.g. '/assets/cv/Michael-Muriuki-CV.pdf') once uploaded
   * to enable one-click CV download. When empty, a "Request CV" action opens contact pre-filled.
   */
  cvUrl: '',
};

export interface LocalizedPortfolioContent {
  navItems: NavItem[];
  navCta: string;
  hero: {
    kicker: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    stageLabel: string;
    stageAction: string;
    globeResetKenyaBtn: string;
    kenyaRegionTag: string;
    kenyaTitle: string;
    kenyaLocation: string;
    kenyaCaption: string;
    pillars: { label: string; value: string }[];
  };
  discoverFilm: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    playLabel: string;
    captionLabel: string;
    durationLabel: string;
    loadingLabel: string;
    videoAriaLabel: string;
    errorFallback: string;
    openDirectLabel: string;
  };
  about: {
    sectionLabel: string;
    heading: string;
    scopeTag: string;
    paragraphs: string[];
    philosophyLabel: string;
    philosophyQuote: string;
    explorationsLabel: string;
    disciplines: string[];
    portraitCaptionRole: string;
    cvDownloadBtn: string;
    cvRequestBtn: string;
    cvPrefillSubject: string;
  };
  expertise: {
    sectionLabel: string;
    heading: string;
    allLabel: string;
    categories: ExpertiseCategory[];
  };
  trading: TradingSectionContent;
  projects: {
    sectionLabel: string;
    heading: string;
    intro: string;
    exploreProjectLabel: string;
    viewProjectBtn: string;
    liveWebsiteBtn: string;
    livePreviewLabel: string;
    spatialConceptLabel: string;
    modalProblemHeading: string;
    modalObjectivesHeading: string;
    modalFeaturesHeading: string;
    modalProcessHeading: string;
    modalArchitectureHeading: string;
    modalAccomplishmentsHeading: string;
    modalTechHeading: string;
    modalStatusHeading: string;
    modalDiscussBtn: string;
    modalDiscussSubjectPrefix: string;
    items: ProjectItem[];
  };
  journey: {
    sectionLabel: string;
    heading: string;
    focusAreasLabel: string;
    milestones: JourneyMilestone[];
  };
  stack: {
    sectionLabel: string;
    heading: string;
    filters: { id: 'All' | TechStackItem['category']; label: string }[];
    items: TechStackItem[];
  };
  codeShowcase: {
    sectionLabel: string;
    heading: string;
    subheading: string;
    copyBtn: string;
    copiedBtn: string;
    activeLinePrefix: string;
    samples: {
      id: string;
      filename: string;
      language: string;
      domain: string;
      code: string;
      steps: {
        id: string;
        stepLabel: string;
        title: string;
        description: string;
        startLine: number;
        endLine: number;
      }[];
    }[];
  };
  beyond: {
    marqueeText: string;
    sectionLabel: string;
    heading: string;
    photoCaptionTag: string;
    photoQuote: string;
    studioLabel: string;
    studioTitle: string;
    studioTag: string;
    galleryDisclaimer: string;
    gallery: BeyondGalleryItem[];
    notes: EditorialNote[];
  };
  contact: {
    sectionLabel: string;
    heading: string;
    intro: string;
    phoneLabel: string;
    callBtn: string;
    emailLabel: string;
    copyBtn: string;
    copyPhoneBtn: string;
    copiedBtn: string;
    openMailBtn: string;
    instagramLabel: string;
    whatsappLabel: string;
    githubLabel: string;
    prefill: {
      eyebrow: string;
      description: string;
      emailBtn: string;
      whatsappBtn: string;
      copyMessageBtn: string;
      copiedMessageBtn: string;
      dismissLabel: string;
      cvBody: string;
      defaultBodyPrefix: string;
    };
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      subjectLabel: string;
      subjectPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      validationHint: string;
      submitBtn: string;
      submittingBtn: string;
      errName: string;
      errEmail: string;
      errSubject: string;
      errMessage: string;
      errSummary: string;
      errNetwork: string;
      successFallback: string;
    };
  };
  landing: {
    navLinks: { label: string; sectionId: string }[];
    enterNavCta: string;
    eyebrow: string;
    headline: string;
    supportingText: string;
    primaryCta: string;
    secondaryCta: string;
    visualTitle: string;
    visualCaption: string;
    pillars: string[];
    footerNote: string;
    rightsReserved: string;
  };
  development: {
    sectionLabel: string;
    heading: string;
    subtitle: string;
    filterAriaLabel: string;
    allLabel: string;
    statusCompleted: string;
    statusInProgress: string;
    datePending: string;
    placeholderTag: string;
    verificationNote: string;
    viewCertificateBtn: string;
    categories: Record<DevelopmentCategoryId, string>;
  };
  insights: {
    sectionLabel: string;
    heading: string;
    subtitle: string;
    filterAriaLabel: string;
    allLabel: string;
    searchLabel: string;
    searchPlaceholder: string;
    clearSearchLabel: string;
    clearFiltersBtn: string;
    emptyState: string;
    draftNotice: string;
    draftDateLabel: string;
    statusDraft: string;
    statusPublished: string;
    readTimeSuffix: string;
    readDraftBtn: string;
    readArticleBtn: string;
    backToListBtn: string;
    closeReaderLabel: string;
    referencesHeading: string;
    categories: Record<InsightCategoryId, string>;
  };
  footer: {
    tagline: string;
    rightsReserved: string;
  };
}
