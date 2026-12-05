import { Language } from '../context/LanguageContext';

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
  video: string;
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
  instagramUrl: 'https://www.instagram.com/_the._michaels/?next=%2Fusers%2Fself',
  githubUrl: 'https://github.com/',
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
    copiedBtn: string;
    openMailBtn: string;
    instagramLabel: string;
    whatsappLabel: string;
    githubLabel: string;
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
  footer: {
    tagline: string;
    rightsReserved: string;
  };
}

export const PORTFOLIO_CONTENT: Record<Language, LocalizedPortfolioContent> = {
  en: {
    navItems: [
      { id: 'home', label: 'Home' },
      { id: 'about', label: 'About' },
      { id: 'expertise', label: 'Expertise' },
      { id: 'trading', label: 'Trading' },
      { id: 'projects', label: 'Projects' },
      { id: 'journey', label: 'Journey' },
      { id: 'contact', label: 'Contact' },
    ],
    navCta: 'Collaborate',
    hero: {
      kicker: 'Personal Portfolio & Digital Identity',
      headline: 'Building Ideas. Engineering Possibilities. Creating Impact.',
      subheadline:
        'Exploring the intersection of technology, healthcare, artificial intelligence, innovation and human potential.',
      primaryCta: 'Explore Portfolio',
      secondaryCta: 'Contact Michael',
      stageLabel: 'Global Opportunities across 20 Hubs',
      stageAction: 'Focus Kenya',
      globeResetKenyaBtn: 'Center Kenya',
      kenyaRegionTag: 'Origin & Home Base, East Africa',
      kenyaTitle: 'Kenya',
      kenyaLocation: 'Nairobi, 1.29° S, 36.82° E',
      kenyaCaption: 'Rooted in Kenya, connecting local talent and clinical innovation with global opportunities.',
      pillars: [
        { label: 'Engineering', value: 'Full-Stack Architecture' },
        { label: 'Intelligence', value: 'AI & Automation Systems' },
        { label: 'Healthcare', value: 'Pharmaceutical Sciences' },
        { label: 'Direction', value: 'Human-Centered Impact' },
      ],
    },
    discoverFilm: {
      eyebrow: 'Portfolio Walkthrough',
      heading: 'Discover My Journey',
      subtitle: 'Technology. Artificial Intelligence. Pharmaceutical Sciences.',
      playLabel: 'Play portfolio film',
      captionLabel: 'Cinematic Walkthrough',
      durationLabel: '01:48 HD',
      loadingLabel: 'Loading film...',
      videoAriaLabel: 'Discover My Journey, Michael Muriuki Portfolio Film',
      errorFallback: 'Unable to stream inline right now. You can open the film directly below.',
      openDirectLabel: 'Watch Film Directly',
    },
    about: {
      sectionLabel: 'About Michael Muriuki',
      heading:
        'A multidisciplinary practice bridging code, intelligence and clinical care.',
      scopeTag: 'Technology, AI & Pharmaceutical Sciences',
      paragraphs: [
        'Michael Muriuki works across software engineering, artificial intelligence and pharmaceutical sciences, bringing analytical precision from clinical healthcare together with modern product architecture.',
        'Driven by continuous learning and entrepreneurial curiosity, his work focuses on translating complex domain problems into resilient digital platforms, clinical decision support tools and intelligent workflows.',
      ],
      philosophyLabel: 'Personal Philosophy',
      philosophyQuote:
        'Meaningful engineering begins with clarity of purpose: designing systems where clinical rigor, intelligent software and human dignity elevate one another.',
      explorationsLabel: 'Core Areas of Exploration',
      disciplines: [
        'Technology & Software Development',
        'Artificial Intelligence & Automation',
        'Healthcare & Pharmaceutical Sciences',
        'Innovation & Entrepreneurship',
        'Systems Problem-Solving',
        'Continuous Growth',
      ],
      portraitCaptionRole: 'Pharmaceutical Sciences, Software & AI',
      cvDownloadBtn: 'Download CV (PDF)',
      cvRequestBtn: 'Request CV',
      cvPrefillSubject: 'CV Request: Michael Muriuki',
    },
    expertise: {
      sectionLabel: 'Expertise & Capabilities',
      heading: 'Domain depth across software, AI and clinical sciences.',
      allLabel: 'All Domains',
      categories: [
        {
          id: 'technology',
          title: 'Technology',
          subtitle:
            'Full-stack systems engineered for clarity, speed and longevity',
          focusArea: 'Software Engineering',
          skills: [
            'Web development',
            'Frontend engineering',
            'Backend development',
            'Database management',
            'API integration',
            'Software architecture',
          ],
        },
        {
          id: 'ai',
          title: 'Artificial Intelligence',
          subtitle: 'Applied intelligence woven into real-world human workflows',
          focusArea: 'Intelligent Systems',
          skills: [
            'AI automation',
            'AI-powered applications',
            'LLM integrations',
            'Intelligent systems',
            'Workflow automation',
          ],
        },
        {
          id: 'healthcare',
          title: 'Healthcare & Pharmaceutical Sciences',
          subtitle: 'Evidence-led clinical reasoning and medication safety',
          focusArea: 'Clinical Domain',
          skills: [
            'Clinical pharmacy',
            'Pharmacology',
            'Pharmaceutical research',
            'Clinical decision support',
            'Medication safety',
          ],
        },
        {
          id: 'professional',
          title: 'Innovation & Research',
          subtitle:
            'Structured execution from first-principles research to delivery',
          focusArea: 'Inquiry & Synthesis',
          skills: [
            'Critical thinking',
            'Research',
            'Problem-solving',
            'Project management',
            'Innovation',
          ],
        },
      ],
    },
    trading: {
      sectionLabel: 'Trading & Financial Markets',
      heading:
        'Understanding the markets through technical analysis, disciplined risk management and continuous learning.',
      subtitle:
        'Understanding the markets through technical analysis, disciplined risk management and continuous learning.',
      intro:
        'Alongside software engineering and clinical sciences, I actively study and engage with global financial markets, focusing on Forex pairs and Gold (XAUUSD). My approach centers on reading price structure objectively, preserving capital through measured position sizing, and building custom analytical tools to refine discipline over time.',
      allFilterLabel: 'All Focus Areas',
      chart: {
        symbol: 'XAUUSD',
        timeframe: 'H1 Structure',
        illustrativeTag: 'Illustrative Market Analysis',
        disclaimer:
          'Illustrative educational study of XAUUSD market structure and risk planning, not live market pricing or verified trading performance.',
        hoverPrompt: 'Inspect any candle for OHLC price action and structural context',
        openLabel: 'Open',
        highLabel: 'High',
        lowLabel: 'Low',
        closeLabel: 'Close',
        sessionLabel: 'Session',
        entryLabel: 'Entry',
        stopLossLabel: 'Stop Loss',
        takeProfitLabel: 'Take Profit',
        riskRewardLabel: 'Planned Ratio',
        riskGuidelineLabel: 'Learning Guideline: 1–2% max risk per trade',
        toggles: {
          bos: 'BOS',
          choch: 'CHoCH',
          ob: 'Order Blocks',
          fvg: 'FVG',
          liquidity: 'Liquidity',
          setup: 'S/R & Setup',
        },
      },
      featuredJournal: {
        eyebrow: 'Featured Trading Technology',
        category: 'Trading Technology & Performance Tracking',
        title: "Michael's Trading Journal",
        description:
          'A personal trading journal platform designed to organize trading activity, document trade decisions, monitor performance and support continuous improvement.',
        connectionNote:
          'Chart analysis only tells half the story. Moving from XAUUSD and Forex structure study into a dedicated MT5 journaling workflow helps capture the exact rationale, risk plan, and execution context behind each setup for disciplined post-trade review.',
        focusLabel: 'Technology Focus',
        focusItems: [
          'Trading analytics',
          'Trade tracking',
          'Performance monitoring',
          'Structured record keeping',
        ],
        ctaLabel: 'Explore Trading Journal',
        previewBadge: 'Illustrative Interface Preview',
        previewUrl: 'https://trading-journal-kappa-six.vercel.app/',
        previewPortalLabel: 'MT5 TRADING PORTFOLIO',
        previewHeadline: 'PIP MINIMALIST',
        previewTagline: 'Your trades. Your data. Your journal.',
        previewActionLabel: 'Open Portfolio',
        previewAccessNote: 'Private authenticated MT5 workspace',
        previewModules: [
          'Trade Log',
          'Decision Notes',
          'Risk Parameters',
          'Session Review',
        ],
      },
      pillars: [
        {
          id: 'analysis',
          title: 'Technical Market Analysis',
          subtitle: 'Reading institutional order flow, structural shifts and price imbalances',
          focusArea: 'Price Action & SMC',
          points: [
            'Smart Money Concepts (SMC)',
            'Break of Structure (BOS)',
            'Change of Character (CHoCH)',
            'Order Blocks (OB)',
            'Fair Value Gaps (FVG)',
            'Liquidity identification and liquidity sweeps',
            'Support and Resistance',
            'Market structure and price action',
          ],
        },
        {
          id: 'markets',
          title: 'Financial Markets',
          subtitle: 'Focused execution across liquid currency pairs and precious metals',
          focusArea: 'Forex & Gold (XAUUSD)',
          points: [
            'Forex market analysis',
            'Gold trading (XAUUSD)',
            'Understanding market volatility',
            'London and New York trading sessions',
            'Multi-timeframe analysis',
          ],
        },
        {
          id: 'risk',
          title: 'Risk Management',
          subtitle: 'Structured downside protection and repeatable trade planning',
          focusArea: 'Capital Preservation',
          points: [
            'Risk-to-reward analysis',
            'Position sizing and lot-size calculations',
            'ATR-based volatility assessment',
            'Stop-loss and take-profit planning',
            'Capital preservation',
            'Disciplined 1–2% risk per trade as a learning guideline, not a guaranteed outcome',
          ],
        },
        {
          id: 'technology',
          title: 'Trading Technology',
          subtitle: 'Engineering analytical workflows, journals and structured market tools',
          focusArea: 'Systems & Tooling',
          points: [
            'MetaTrader 5 (MT5)',
            'Trading journal development',
            'Trade analysis and performance tracking',
            'Technical indicator experimentation',
            'Michael SMC High-Probability Range Engine (custom tool concept)',
          ],
        },
      ],
    },
    projects: {
      sectionLabel: 'Selected Work',
      heading: 'Projects & Innovation',
      intro:
        'A collection of projects exploring technology, healthcare innovation, financial markets and intelligent automation.',
      exploreProjectLabel: 'Explore project',
      viewProjectBtn: 'View Project Details',
      liveWebsiteBtn: 'Live Website',
      livePreviewLabel: 'App Interface Preview',
      spatialConceptLabel: 'Spatial Concept',
      modalProblemHeading: 'Problem Addressed',
      modalObjectivesHeading: 'Project Objectives',
      modalFeaturesHeading: 'Core Features',
      modalProcessHeading: 'Approach & Methodology',
      modalArchitectureHeading: 'System Architecture',
      modalAccomplishmentsHeading: 'Verified Outcomes',
      modalTechHeading: 'Relevant Technologies',
      modalStatusHeading: 'Current Project Status',
      modalDiscussBtn: 'Discuss This Project',
      modalDiscussSubjectPrefix: 'Project Inquiry:',
      items: [
        {
          id: 'trading-financial-markets',
          index: '01',
          title: 'Trading & Financial Markets',
          fullTitle:
            "Michael's Trading Journal (PIP MINIMALIST) & XAUUSD Structural Analysis",
          tagline:
            'Exploring financial markets through technical analysis, Smart Money Concepts, risk management and trading technology.',
          domain: 'Trading Technology & Financial Markets',
          stage: 'Live Trading Journal · Illustrative XAUUSD Study',
          liveUrl: 'https://trading-journal-kappa-six.vercel.app/',
          image: '/src/assets/images/project_ai_automation_1795929490892.jpg',
          imageAlt:
            'Illustrative XAUUSD market structure analysis and dark obsidian trading interface visualization',
          summary:
            "An integrated view of my practical engagement with Forex and Gold (XAUUSD) alongside Michael's Trading Journal (PIP MINIMALIST)—a dedicated MT5 platform built to organize trading activity, document trade decisions, monitor performance and support continuous improvement.",
          problemStatement:
            'Discretionary market analysis loses consistency when entries, risk parameters, and post-trade reflections stay scattered across unlinked screenshots instead of a structured review workflow.',
          objectives: [
            'Analyze Forex and Gold (XAUUSD) objectively through Smart Money Concepts (BOS, CHoCH, Order Blocks, Fair Value Gaps, Liquidity sweeps) and Support/Resistance.',
            'Protect capital with disciplined position sizing, ATR-based volatility assessment, and a 1–2% max risk per trade learning guideline.',
            "Centralize trade logging, decision notes, and structured record keeping inside Michael's Trading Journal (PIP MINIMALIST) for MT5.",
          ],
          highlights: [
            {
              label: "Michael's Trading Journal",
              detail:
                'Live MT5 trading portfolio web app organizing trading activity, decision rationale, and structured post-trade evaluation.',
            },
            {
              label: 'XAUUSD & Market Structure',
              detail:
                'Multi-timeframe London and New York session focus reading liquidity sweeps, structural shifts, and risk-to-reward setups.',
            },
            {
              label: 'Disciplined Risk Framework',
              detail:
                'Lot-size planning, stop-loss and take-profit mapping, and a 1–2% risk-per-trade capital preservation guideline.',
            },
            {
              label: 'Custom Range Engine Concept',
              detail:
                'Ongoing tooling exploration including the Michael SMC High-Probability Range Engine concept and indicator experiments.',
            },
          ],
          developmentProcess: [
            'Studied XAUUSD and major Forex pairs across London and New York liquidity windows using multi-timeframe structure.',
            'Standardized pre-trade planning around defined entry, stop-loss, take-profit, and ATR volatility context.',
            'Built PIP MINIMALIST (trading-journal-kappa-six.vercel.app) as a private authenticated MT5 journaling interface.',
            'Connected post-trade review directly back to technical structure setups for ongoing iteration.',
          ],
          architectureNotes: [
            'Authenticated MT5 trading journal web interface (PIP MINIMALIST) hosted on Vercel',
            'Illustrative XAUUSD H1 structural visualization (CHoCH, BOS, OB, FVG, Liquidity & Setup)',
            'Conceptual trading automation R&D: Michael SMC High-Probability Range Engine',
          ],
          accomplishments: [
            "Shipped Michael's Trading Journal (PIP MINIMALIST) live at trading-journal-kappa-six.vercel.app.",
            'Unified technical analysis education, risk-management discipline, and custom trade-tracking technology.',
            'Maintained transparent educational boundaries—presenting illustrative market studies without fabricated returns or balances.',
          ],
          technologies: [
            'MetaTrader 5 (MT5)',
            'XAUUSD · Forex',
            'Smart Money Concepts',
            'Trading Analytics',
            'Risk Management',
            'Vercel',
          ],
        },
        {
          id: 'polypharm-ade',
          index: '02',
          title: 'Polypharm ADE',
          fullTitle:
            'Smart Clinical Support System for Preventing Adverse Drug Events Among Elderly Patients on Polypharmacy.',
          tagline:
            'A smart clinical support system focused on identifying and preventing adverse drug events associated with polypharmacy.',
          domain: 'Clinical Decision Support & Geriatric Pharmacotherapy',
          stage: 'Live Clinical Prototype',
          liveUrl: 'https://polypharm-ade.vercel.app/',
          image: '/src/assets/images/project_polypharm_ade_1795929490381.jpg',
          imageAlt:
            'Precision scientific 3D visualization of optical glass lenses and clinical equilibrium instruments',
          screenshot: '/assets/aistudio/Screenshot_2026_1129_090418_ea49bee7.jpg',
          screenshotAlt:
            'Polypharm ADE live clinical support interface showing Smart Clinical Support System hero view',
          summary:
            'A clinical decision-support project focused on improving medication safety among elderly patients through polypharmacy risk assessment, geriatric pharmacotherapy review and clinical intelligence.',
          problemStatement:
            'Older adults managing multiple concurrent prescriptions face elevated risk of preventable Adverse Drug Events when prescribing reviews remain manual and fragmented.',
          objectives: [
            'Reduce preventable Adverse Drug Events (ADEs) among elderly patients managing complex multi-drug regimens.',
            'Translate established geriatric pharmacotherapy guidelines, including AGS Beers Criteria and STOPP/START criteria, into structured digital screening workflows.',
            'Surface transparent, clinician-readable risk alerts and deprescribing considerations without obscuring clinical judgment.',
          ],
          highlights: [
            {
              label: 'Clinical Decision Support & ADE Prevention',
              detail:
                'Structured medication review workflows supporting adverse drug event prevention and identifying potentially inappropriate prescriptions.',
            },
            {
              label: 'Beers Criteria & STOPP/START Criteria',
              detail:
                'Rule-aligned clinical logic grounded in AGS Beers Criteria and STOPP/START geriatric pharmacotherapy frameworks.',
            },
            {
              label: 'Medication Safety & Geriatric Pharmacotherapy',
              detail:
                'Focused on polypharmacy risk assessment, drug-drug interaction awareness and deprescribing clarity for elderly patients.',
            },
            {
              label: 'Clinical Intelligence',
              detail:
                'Designed to augment clinician judgment with transparent, traceable reasoning and structured risk alerts.',
            },
          ],
          developmentProcess: [
            'Reviewed geriatric clinical pharmacology principles and structured Beers Criteria and STOPP/START rules for programmatic evaluation.',
            'Separated pharmacological rule validation from UI presentation so clinical logic remains auditable and maintainable.',
            'Designed a focused, mobile-installable clinical web interface tailored for fast review workflows.',
            'Published an interactive research prototype to Vercel for clinical demonstration and iterative feedback.',
          ],
          architectureNotes: [
            'Evidence-aligned Beers & STOPP/START pharmacological rule engine',
            'Structured patient regimen intake and adverse drug event flagging interface',
            'Modular backend validation separating clinical rules from presentation',
          ],
          accomplishments: [
            'Deployed a live interactive clinical decision-support prototype at polypharm-ade.vercel.app.',
            'Bridged pharmaceutical sciences and full-stack software engineering into a focused geriatric medication safety tool.',
            'Implemented Progressive Web App (PWA) installability and streamlined navigation for mobile and desktop clinical review.',
          ],
          technologies: [
            'Clinical Pharmacy',
            'Beers Criteria',
            'STOPP/START',
            'Medication Safety',
            'Python',
            'FastAPI',
            'React',
            'Vercel',
          ],
        },
        {
          id: 'opportunity-bridge',
          index: '03',
          title: 'OpportunityBridge',
          tagline:
            'A platform designed to connect people with opportunities and simplify opportunity discovery and management.',
          domain: 'Platform Architecture & Global Discovery',
          stage: 'Live Web Application',
          liveUrl: 'https://theopportunitybridge.vercel.app/',
          image: '/src/assets/images/project_opportunity_bridge_1795929489180.jpg',
          imageAlt:
            'Spatial architectural visualization of a translucent glass bridge connecting illuminated platforms',
          screenshot: '/assets/aistudio/Screenshot_2026_1129_090317_0ddf86b1.jpg',
          screenshotAlt:
            'OpportunityBridge live mobile interface showing scholarship, career, funding and learning discovery',
          summary:
            'OpportunityBridge is a live digital opportunity platform built to lower discovery friction and connect people with scholarships, careers, grants, internships and learning pathways through an accessible, modern web experience.',
          problemStatement:
            'High-value scholarships, fellowships, grants and early-career pathways are scattered across fragmented portals that are difficult to navigate reliably on mobile devices.',
          objectives: [
            'Centralize fragmented scholarship, career, grant, internship and learning pathways in one intuitive discovery portal.',
            'Eliminate navigation clutter with fast category filtering and clear entry points for creating a free account or exploring opportunities immediately.',
            'Deliver responsive ergonomics that remain legible and responsive on low-bandwidth mobile screens as well as desktop displays.',
          ],
          highlights: [
            {
              label: 'Platform Concept',
              detail:
                'Curated discovery flows organized around clarity, relevance and borderless access to opportunities.',
            },
            {
              label: 'Product & UX',
              detail:
                'Accessible dark-mode-first interface patterns built for intuitive navigation across mobile and desktop.',
            },
            {
              label: 'Technical & Database Architecture',
              detail:
                'Modular API layer paired with relational PostgreSQL schema design for structured querying and reliable state.',
            },
            {
              label: 'Live Deployment',
              detail:
                'Deployed on Vercel with responsive web ergonomics and clear pathway categorization.',
            },
          ],
          developmentProcess: [
            'Mapped key seeker pain points around fragmented opportunity boards and designed clear pathway categories (Scholarships, Careers, Funding, Learning).',
            'Designed a high-contrast editorial visual language pairing crisp typography with focused primary actions.',
            'Built modular React & TypeScript frontend views connected to typed API contracts and PostgreSQL relational data structures.',
            'Iterated through mobile-first viewport verification and deployed continuously to Vercel production hosting.',
          ],
          architectureNotes: [
            'Component-driven React & TypeScript frontend architecture',
            'Structured relational database modeling in PostgreSQL',
            'Clean RESTful API contracts built with Python and FastAPI',
          ],
          accomplishments: [
            'Shipped a live, publicly accessible production web application hosted at theopportunitybridge.vercel.app.',
            'Unified scholarships, international jobs, grants, internships and learning discovery into a single coherent experience.',
            'Implemented responsive mobile and desktop layouts with light/dark theme ergonomics and clear onboarding flows.',
          ],
          technologies: [
            'TypeScript',
            'React',
            'Next.js',
            'Python',
            'FastAPI',
            'PostgreSQL',
            'Vercel',
          ],
        },
        {
          id: 'ai-automation-systems',
          index: '04',
          title: 'AI Automation',
          tagline:
            'Exploring intelligent workflows, AI-powered applications, automation systems and agentic technologies.',
          domain: 'AI Automation & Agentic Systems',
          stage: 'Implemented Workflows · Ongoing Experiments & Future Concepts',
          image: '/src/assets/images/project_ai_automation_1795929490892.jpg',
          imageAlt:
            'Interlocking translucent frosted glass prisms with fine silver data pathways on dark stone',
          summary:
            'Focused engineering and exploration in AI automation, intelligent workflows, and software automation. Implemented work includes live server-side Gemini streaming assistants and schema-validated API orchestration, distinctly separated from ongoing agentic experiments and future domain concepts.',
          problemStatement:
            'Unstructured manual information triage slows down domain workflows while raw unvalidated model outputs cannot be trusted directly inside sensitive applications.',
          objectives: [
            'Implemented: Pair probabilistic LLM reasoning with deterministic schema validation, rate limiting, and server-side API boundaries.',
            'Ongoing Experiments: Prototype multi-step intelligent workflows for knowledge synthesis, task routing, and structured data extraction.',
            'Future Concepts: Explore domain-bound agentic applications with explicit human-in-the-loop verification checkpoints.',
          ],
          highlights: [
            {
              label: 'Implemented: AI-Powered Systems',
              detail:
                'Production-ready Gemini SSE streaming endpoint with origin checks, sliding-window rate limits, and grounded context.',
            },
            {
              label: 'Implemented: Software Automation',
              detail:
                'TypeScript and Python/FastAPI service integrations enforcing strict JSON-schema input and output contracts.',
            },
            {
              label: 'Ongoing Experiment: Intelligent Workflows',
              detail:
                'Active prototyping of event-driven triage, document synthesis, and structured pipeline orchestration.',
            },
            {
              label: 'Future Concept: Agentic Applications',
              detail:
                'Exploratory architectures for supervised multi-step agents supporting clinical research and workflow automation.',
            },
          ],
          developmentProcess: [
            'Implemented: Built deterministic API contracts and server-side streaming handlers bridging React interfaces and LLM models.',
            'Implemented: Added strict schema validation, fallback model handling, and origin/rate-limit guardrails.',
            'Ongoing R&D: Testing multi-step routing prototypes with explicit human approval checkpoints before action execution.',
          ],
          architectureNotes: [
            'Implemented: Server-side SSE Gemini API orchestration with JSON-schema contracts',
            'Implemented: Composable Python, FastAPI & TypeScript workflow modules',
            'Ongoing / Conceptual: Supervised agentic routing blueprints for domain automation',
          ],
          accomplishments: [
            'Implemented live portfolio AI assistant streaming cleanly via server-side API endpoints without exposing keys.',
            'Established reusable architectural blueprints separating verified production integrations from experimental agentic concepts.',
          ],
          technologies: [
            'LLM Integrations',
            'AI Workflows',
            'Python',
            'FastAPI',
            'TypeScript',
            'Software Automation',
          ],
        },
      ],
    },
    journey: {
      sectionLabel: 'My Journey',
      heading:
        'An evolving trajectory from clinical sciences to intelligent systems.',
      focusAreasLabel: 'Key Focus Areas',
      milestones: [
        {
          id: 'foundation',
          phase: 'Stage 01',
          discipline: 'Pharmaceutical Sciences',
          title: 'Clinical & Pharmacological Foundation',
          summary:
            'Built deep grounding in pharmacology, clinical pharmacy, medication safety and evidence-based research methodologies.',
          focusPoints: [
            'Pharmacology',
            'Clinical Pharmacy',
            'Pharmaceutical Research',
          ],
        },
        {
          id: 'engineering',
          phase: 'Stage 02',
          discipline: 'Software Engineering',
          title: 'Full-Stack Web & Systems Architecture',
          summary:
            'Expanded into modern frontend engineering, backend API design, relational databases and scalable web architecture.',
          focusPoints: [
            'Frontend & UI Systems',
            'Backend APIs',
            'Database Design',
          ],
        },
        {
          id: 'intelligence',
          phase: 'Stage 03',
          discipline: 'Artificial Intelligence',
          title: 'AI Systems & Intelligent Automation',
          summary:
            'Explored LLM integrations, workflow automation and human-centered intelligent systems solving real operational problems.',
          focusPoints: [
            'LLM Integrations',
            'Workflow Automation',
            'Data-Driven Systems',
          ],
        },
        {
          id: 'ventures',
          phase: 'Stage 04',
          discipline: 'Product & Clinical Innovation',
          title: 'OpportunityBridge & Polypharm ADE',
          summary:
            'Synthesized technology and domain rigor into flagship initiatives spanning opportunity access and geriatric medication safety.',
          focusPoints: [
            'OpportunityBridge',
            'Polypharm ADE',
            'Clinical Decision Support',
          ],
        },
        {
          id: 'horizon',
          phase: 'Stage 05',
          discipline: 'Future Ambition',
          title: 'Advancing Healthcare, AI & Human Potential',
          summary:
            'Continuing to architect impactful platforms and clinical intelligence systems that scale thoughtful design and real-world utility.',
          focusPoints: [
            'HealthTech Innovation',
            'Spatial Interfaces',
            'Research Collaboration',
          ],
        },
      ],
    },
    stack: {
      sectionLabel: 'Technology Stack',
      heading: 'Core languages, frameworks and platforms.',
      filters: [
        { id: 'All', label: 'All' },
        { id: 'Frontend', label: 'Frontend' },
        { id: 'Backend & Data', label: 'Backend & Data' },
        { id: 'Systems & AI', label: 'Systems & AI' },
        { id: 'Delivery', label: 'Delivery' },
      ],
      items: [
        { id: 'html5', name: 'HTML5', category: 'Frontend', role: 'Semantic Document Structure' },
        { id: 'css3', name: 'CSS3', category: 'Frontend', role: 'Spatial Layout & Motion' },
        { id: 'javascript', name: 'JavaScript', category: 'Frontend', role: 'Interactive Web Runtime' },
        { id: 'typescript', name: 'TypeScript', category: 'Frontend', role: 'Type-Safe Engineering' },
        { id: 'react', name: 'React', category: 'Frontend', role: 'Component Architecture' },
        { id: 'nextjs', name: 'Next.js', category: 'Frontend', role: 'Full-Stack Web Framework' },
        { id: 'python', name: 'Python', category: 'Backend & Data', role: 'Backend & Clinical Logic' },
        { id: 'fastapi', name: 'FastAPI', category: 'Backend & Data', role: 'High-Speed Typed APIs' },
        { id: 'postgresql', name: 'PostgreSQL', category: 'Backend & Data', role: 'Relational Data Integrity' },
        { id: 'github', name: 'GitHub', category: 'Delivery', role: 'Version Control & Workflows' },
        { id: 'vercel', name: 'Vercel', category: 'Delivery', role: 'Edge Deployment & Hosting' },
        { id: 'ai-tools', name: 'AI Tooling', category: 'Systems & AI', role: 'LLMs & Intelligent Pipelines' },
      ],
    },
    codeShowcase: {
      sectionLabel: 'Architecture in Code',
      heading: 'Structured engineering across clinical and intelligent systems.',
      subheading:
        'Representative modules across clinical decision support, global opportunity discovery and schema-safe AI orchestration.',
      copyBtn: 'Copy Snippet',
      copiedBtn: 'Copied',
      activeLinePrefix: 'Active Lines',
      samples: [
        {
          id: 'polypharm-engine',
          filename: 'polypharm_ade.py',
          language: 'Python / FastAPI',
          domain: 'Geriatric Pharmacotherapy',
          code: `from dataclasses import dataclass
from typing import List

@dataclass(frozen=True)
class RegimenRisk:
    medication: str
    criterion: str
    severity: str
    recommendation: str

def evaluate_polypharmacy(medications: List[str], patient_age: int) -> List[RegimenRisk]:
    if patient_age < 65:
        return []

    flags: List[RegimenRisk] = []
    normalized = {drug.strip().lower() for drug in medications}

    if {"amitriptyline", "diphenhydramine"} & normalized:
        flags.append(RegimenRisk(
            medication="Anticholinergic Burden",
            criterion="AGS Beers 2023",
            severity="HIGH",
            recommendation="Evaluate safer non-anticholinergic alternative."
        ))

    if {"warfarin", "ibuprofen"}.issubset(normalized):
        flags.append(RegimenRisk(
            medication="Warfarin + NSAID",
            criterion="STOPP/START",
            severity="CRITICAL",
            recommendation="High GI bleeding risk; review analgesic regimen."
        ))
    return flags`,
          steps: [
            {
              id: 'typed-model',
              stepLabel: 'Step 01',
              title: 'Immutable Clinical Output Schema',
              description:
                'Every flagged medication interaction returns a frozen, traceable RegimenRisk record referencing its guideline source.',
              startLine: 4,
              endLine: 9,
            },
            {
              id: 'geriatric-guard',
              stepLabel: 'Step 02',
              title: 'Geriatric Age & Regimen Normalization',
              description:
                'Screens elderly patient cohorts (65+) and normalizes medication names before rule evaluation.',
              startLine: 11,
              endLine: 16,
            },
            {
              id: 'beers-check',
              stepLabel: 'Step 03',
              title: 'AGS Beers Criteria Rule Screening',
              description:
                'Detects high-anticholinergic agents associated with delirium, falls and preventable adverse drug events.',
              startLine: 18,
              endLine: 24,
            },
            {
              id: 'stopp-interaction',
              stepLabel: 'Step 04',
              title: 'STOPP/START Interaction Flagging',
              description:
                'Identifies high-risk drug combinations such as concurrent anticoagulants and NSAIDs with actionable deprescribing notes.',
              startLine: 26,
              endLine: 33,
            },
          ],
        },
        {
          id: 'opportunity-query',
          filename: 'opportunity_bridge.ts',
          language: 'TypeScript / React',
          domain: 'Global Discovery Engine',
          code: `export interface Opportunity {
  id: string;
  country: string;
  category: 'Scholarship' | 'Career' | 'Grant' | 'Internship';
  remoteEligible: boolean;
  deadlineIso: string;
}

export function matchGlobalPathways(
  items: Opportunity[],
  targetRegion: string,
  category?: Opportunity['category']
): Opportunity[] {
  const now = Date.now();
  return items
    .filter((item) => Date.parse(item.deadlineIso) > now)
    .filter((item) =>
      targetRegion === 'Global'
        ? true
        : item.country === targetRegion || item.remoteEligible
    )
    .filter((item) => (!category ? true : item.category === category))
    .sort((a, b) => Date.parse(a.deadlineIso) - Date.parse(b.deadlineIso));
}`,
          steps: [
            {
              id: 'opp-contract',
              stepLabel: 'Step 01',
              title: 'Strict Opportunity Type Contract',
              description:
                'Defines strongly typed opportunity categories, country markers, remote eligibility and ISO deadlines.',
              startLine: 1,
              endLine: 7,
            },
            {
              id: 'deadline-filter',
              stepLabel: 'Step 02',
              title: 'Active Window Filtering',
              description:
                'Automatically excludes expired fellowships and grants so seekers only browse open pathways.',
              startLine: 14,
              endLine: 16,
            },
            {
              id: 'region-bridge',
              stepLabel: 'Step 03',
              title: 'Kenya-to-Global Region Matching',
              description:
                'Matches applicants from Kenya and worldwide across in-country roles and borderless remote opportunities.',
              startLine: 17,
              endLine: 21,
            },
            {
              id: 'chrono-sort',
              stepLabel: 'Step 04',
              title: 'Urgency-First Deadline Ordering',
              description:
                'Ranks matching pathways by nearest closing date so applicants never miss high-priority windows.',
              startLine: 22,
              endLine: 24,
            },
          ],
        },
        {
          id: 'ai-orchestrator',
          filename: 'clinical_ai_pipeline.ts',
          language: 'TypeScript / AI Systems',
          domain: 'Schema-Validated AI',
          code: `export interface SynthesisPacket {
  summary: string;
  riskSignals: string[];
  requiresClinicianSignoff: boolean;
}

export async function runGuardedSynthesis(
  rawClinicalNotes: string
): Promise<SynthesisPacket> {
  const sanitized = rawClinicalNotes.trim().slice(0, 4000);
  const structured = await invokeStructuredModel(sanitized);

  if (!Array.isArray(structured.riskSignals)) {
    throw new Error('Schema contract violation: riskSignals missing');
  }

  return {
    summary: structured.summary,
    riskSignals: structured.riskSignals,
    requiresClinicianSignoff: true,
  };
}`,
          steps: [
            {
              id: 'packet-type',
              stepLabel: 'Step 01',
              title: 'Human-in-the-Loop Output Contract',
              description:
                'Enforces an explicit clinician sign-off flag on every AI-assisted synthesis response.',
              startLine: 1,
              endLine: 5,
            },
            {
              id: 'input-bounds',
              stepLabel: 'Step 02',
              title: 'Deterministic Input Guardrails',
              description:
                'Trims and bounds incoming payload length before invoking downstream model orchestration.',
              startLine: 7,
              endLine: 11,
            },
            {
              id: 'schema-assert',
              stepLabel: 'Step 03',
              title: 'Runtime Schema Validation',
              description:
                'Rejects malformed probabilistic output immediately rather than propagating invalid state to UI views.',
              startLine: 13,
              endLine: 15,
            },
            {
              id: 'safe-handoff',
              stepLabel: 'Step 04',
              title: 'Auditable Clinical Handoff',
              description:
                'Returns verified signals with human oversight locked in as an architectural invariant.',
              startLine: 17,
              endLine: 22,
            },
          ],
        },
      ],
    },
    beyond: {
      marqueeText:
        'technology | clinical sciences | artificial intelligence | spatial architecture | human potential',
      sectionLabel: 'Beyond the Code',
      heading: 'Intellectual curiosity, creative craft and continuous inquiry.',
      photoCaptionTag: 'Perspective: Form & Function',
      photoQuote:
        '“Thoughtful software shares the quiet permanence of good architecture.”',
      studioLabel: 'Creative Direction',
      studioTitle: 'Intentional Depth, Precision Light',
      studioTag: 'Studio Ethos',
      galleryDisclaimer:
        'Visual concept studies representing architecture, science, geography and spatial light.',
      gallery: [
        {
          id: 'kenya-horizons',
          video: '/assets/videos/kenya_horizons.mp4',
          image: '/src/assets/images/kenya_nairobi_horizon_1795935344137.jpg',
          imageAlt: 'Twilight horizon of Nairobi representing Kenyan innovation and perspective',
          theme: 'Kenya & Horizons',
          caption: 'East African rootedness framing global technical ambition.',
        },
        {
          id: 'spatial-architecture',
          video: '/assets/videos/spatial_architecture.mp4',
          image: '/src/assets/images/beyond_the_code_editorial_1795929491064.jpg',
          imageAlt: 'Dark architectural pavilion of stone and glass with warm burgundy lighting',
          theme: 'Architecture & Design',
          caption: 'Proportion, tactile surfaces and quiet spatial restraint.',
        },
        {
          id: 'scientific-inquiry',
          video: '/assets/videos/scientific_research.mp4',
          image: '/src/assets/images/project_polypharm_ade_1795929490381.jpg',
          imageAlt: 'Optical glass lenses and clinical equilibrium visualization',
          theme: 'Scientific Research',
          caption: 'Methodical pharmacology discipline informing software precision.',
        },
        {
          id: 'creative-light',
          video: '/assets/videos/spatial_creativity.mp4',
          image: '/src/assets/images/spatial_environment_backdrop_1795929492397.jpg',
          imageAlt: 'Burgundy and subtle violet light caustics across dark slate',
          theme: 'Spatial Creativity',
          caption: 'Controlled light, atmosphere and material depth.',
        },
      ],
      notes: [
        {
          id: 'inquiry',
          title: 'First-Principles Curiosity',
          discipline: 'Research Mindset',
          excerpt:
            'Asking deeper questions across disciplines, whether studying drug-drug interactions in older adults or designing clean system boundaries.',
        },
        {
          id: 'architecture',
          title: 'Spatial & Visual Craft',
          discipline: 'Design Sensibility',
          excerpt:
            'Studying architectural proportion, lighting and tactile glass interfaces to make complex digital tools calm and intuitive.',
        },
        {
          id: 'growth',
          title: 'Lifelong Synthesis',
          discipline: 'Human Potential',
          excerpt:
            'Treating every project as a disciplined studio practice that combines scientific rigor, creative exploration and steady iteration.',
        },
      ],
    },
    contact: {
      sectionLabel: 'Contact',
      heading:
        'Have an idea worth building? Let’s create something meaningful.',
      intro:
        'Open to conversations around software engineering, clinical decision support, AI workflow systems and purposeful collaborations.',
      phoneLabel: 'Phone / Direct Line',
      callBtn: 'Call Now',
      emailLabel: 'Direct Email',
      copyBtn: 'Copy Address',
      copiedBtn: 'Copied',
      openMailBtn: 'Open Mail App',
      instagramLabel: 'Instagram',
      whatsappLabel: 'WhatsApp',
      githubLabel: 'GitHub',
      form: {
        nameLabel: 'Full Name',
        namePlaceholder: 'Your name',
        emailLabel: 'Email Address',
        emailPlaceholder: 'you@example.com',
        subjectLabel: 'Subject',
        subjectPlaceholder: 'Project inquiry, collaboration, or research',
        messageLabel: 'Message',
        messagePlaceholder:
          'Share context about what you are building or exploring...',
        validationHint: 'Validated server-side delivery',
        submitBtn: 'Send Message',
        submittingBtn: 'Sending...',
        errName: 'Please enter your full name.',
        errEmail: 'Please enter a valid email address.',
        errSubject: 'Please enter a short subject.',
        errMessage: 'Please share a brief message (10+ characters).',
        errSummary: 'Please check the highlighted fields before sending.',
        errNetwork: 'Network issue while sending. Please email michaelmuriuki707@gmail.com directly.',
        successFallback: 'Thank you. Your message has been received.',
      },
    },
    landing: {
      navLinks: [
        { label: 'About', sectionId: 'about' },
        { label: 'Projects', sectionId: 'projects' },
        { label: 'Contact', sectionId: 'contact' },
      ],
      enterNavCta: 'Portfolio',
      eyebrow: 'Welcome from Nairobi, Kenya',
      headline: 'Building Ideas. Engineering Possibilities. Creating Impact.',
      supportingText:
        'A multidisciplinary professional exploring the intersection of technology, artificial intelligence, pharmaceutical sciences and innovation.',
      primaryCta: 'ENTER PORTFOLIO',
      secondaryCta: 'EXPLORE MY WORK',
      visualTitle: 'Global Spatial Identity',
      visualCaption:
        'Nairobi origin connected to global technology and clinical research hubs',
      pillars: [
        'Technology',
        'Artificial Intelligence',
        'Pharmaceutical Sciences',
        'Innovation',
      ],
      footerNote: 'Digital Identity & Multidisciplinary Portfolio',
      rightsReserved: 'All rights reserved.',
    },
    footer: {
      tagline: 'Building Ideas. Engineering Possibilities. Creating Impact.',
      rightsReserved: 'All rights reserved.',
    },
  },
  sw: {
    navItems: [
      { id: 'home', label: 'Mwanzo' },
      { id: 'about', label: 'Kuhusu' },
      { id: 'expertise', label: 'Utaalamu' },
      { id: 'trading', label: 'Masoko' },
      { id: 'projects', label: 'Miradi' },
      { id: 'journey', label: 'Safari' },
      { id: 'contact', label: 'Wasiliana' },
    ],
    navCta: 'Shirikiana',
    hero: {
      kicker: 'Wasifu Binafsi na Utambulisho wa Kidijitali',
      headline: 'Kujenga Mawazo. Kuunda Uwezekano. Kuleta Matokeo.',
      subheadline:
        'Kuchunguza makutano ya teknolojia, afya, akili bandia, ubunifu na uwezo wa binadamu.',
      primaryCta: 'Tazama Miradi',
      secondaryCta: 'Wasiliana na Michael',
      stageLabel: 'Fursa za Kimataifa katika Vituo 20',
      stageAction: 'Lenga Kenya',
      globeResetKenyaBtn: 'Onyesha Kenya',
      kenyaRegionTag: 'Asili na Makazi, Afrika Mashariki',
      kenyaTitle: 'Kenya',
      kenyaLocation: 'Nairobi, 1.29° S, 36.82° E',
      kenyaCaption: 'Kutoka Kenya, tukiunganisha vipaji vya nyumbani na ubunifu wa kliniki na fursa za kimataifa.',
      pillars: [
        { label: 'Uhandisi', value: 'Mifumo Kamili ya Programu' },
        { label: 'Akili Bandia', value: 'AI na Mifumo ya Kiotomatiki' },
        { label: 'Afya', value: 'Sayansi ya Famasia' },
        { label: 'Mwelekeo', value: 'Matokeo Yenye Manufaa' },
      ],
    },
    discoverFilm: {
      eyebrow: 'Filamu ya Wasifu',
      heading: 'Gundua Safari Yangu',
      subtitle: 'Teknolojia. Akili Bandia. Sayansi ya Famasia.',
      playLabel: 'Cheza filamu ya wasifu',
      captionLabel: 'Mwonekano wa Kisinema',
      durationLabel: '01:48 HD',
      loadingLabel: 'Inapakia filamu...',
      videoAriaLabel: 'Gundua Safari Yangu, Filamu ya Wasifu wa Michael Muriuki',
      errorFallback: 'Imeshindikana kucheza video moja kwa moja hapa. Fungua kiungo hapa chini.',
      openDirectLabel: 'Tazama Filamu Moja kwa Moja',
    },
    about: {
      sectionLabel: 'Kuhusu Michael Muriuki',
      heading:
        'Utaalamu mtambuka unaounganisha programu, akili bandia na huduma ya kitabibu.',
      scopeTag: 'Teknolojia, AI na Sayansi ya Famasia',
      paragraphs: [
        'Michael Muriuki anafanya kazi katika makutano ya uhandisi wa programu, akili bandia na sayansi ya famasia, akiunganisha umakini wa kisayansi wa afya ya kliniki na usanifu wa kisasa wa bidhaa za kidijitali.',
        'Akiongozwa na kiu ya kujifunza daima na ubunifu wa kijasiriamali, kazi zake hulenga kutafsiri changamoto changamano kuwa majukwaa imara ya kidijitali, mifumo ya usaidizi wa maamuzi ya kitabibu na mtiririko bora wa kazi.',
      ],
      philosophyLabel: 'Falsafa Binafsi',
      philosophyQuote:
        'Uhandisi wenye maana huanza na uwazi wa lengo: kubuni mifumo ambapo umakini wa kitabibu, programu janja na heshima ya binadamu vinaimarishana.',
      explorationsLabel: 'Maeneo Makuu ya Uchunguzi',
      disciplines: [
        'Teknolojia na Uhandisi wa Programu',
        'Akili Bandia na Uotomatishaji',
        'Afya na Sayansi ya Famasia',
        'Ubunifu na Ujasiriamali',
        'Utatuzi wa Changamoto za Mifumo',
        'Ukuaji Endelevu',
      ],
      portraitCaptionRole: 'Sayansi ya Famasia, Programu na AI',
      cvDownloadBtn: 'Pakua Wasifu (CV)',
      cvRequestBtn: 'Omba Wasifu (CV)',
      cvPrefillSubject: 'Ombi la Wasifu (CV): Michael Muriuki',
    },
    expertise: {
      sectionLabel: 'Utaalamu na Uwezo',
      heading: 'Uzoefu wa kina katika programu, AI na sayansi ya kliniki.',
      allLabel: 'Nyanja Zote',
      categories: [
        {
          id: 'technology',
          title: 'Teknolojia',
          subtitle:
            'Mifumo kamili iliyoundwa kwa uwazi, kasi na uimara wa muda mrefu',
          focusArea: 'Uhandisi wa Programu',
          skills: [
            'Uundaji wa tovuti',
            'Uhandisi wa mwonekano (Frontend)',
            'Uhandisi wa seva (Backend)',
            'Usimamizi wa hifadhidata',
            'Uunganishaji wa API',
            'Usanifu wa mifumo ya programu',
          ],
        },
        {
          id: 'ai',
          title: 'Akili Bandia (AI)',
          subtitle: 'Akili tumizi iliyofungamanishwa na kazi halisi za binadamu',
          focusArea: 'Mifumo Janja',
          skills: [
            'Uotomatishaji kwa AI',
            'Programu zinazotumia AI',
            'Uunganishaji wa mifumo ya LLM',
            'Mifumo ya kiakili',
            'Uboreshaji wa mtiririko wa kazi',
          ],
        },
        {
          id: 'healthcare',
          title: 'Afya na Sayansi ya Famasia',
          subtitle: 'Uchambuzi wa kitabibu unaozingatia ushahidi na usalama wa dawa',
          focusArea: 'Utaalamu wa Kliniki',
          skills: [
            'Famasia ya kliniki',
            'Famokolojia (Pharmacology)',
            'Utafiti wa dawa',
            'Usaidizi wa maamuzi ya kitabibu',
            'Usalama wa matumizi ya dawa',
          ],
        },
        {
          id: 'professional',
          title: 'Ubunifu na Utafiti',
          subtitle:
            'Utekelezaji wenye mpangilio kuanzia utafiti wa msingi hadi ukamilishaji',
          focusArea: 'Utafiti na Ubunifu',
          skills: [
            'Fikra tunduizi',
            'Utafiti',
            'Utatuzi wa matatizo',
            'Usimamizi wa miradi',
            'Ubunifu',
          ],
        },
      ],
    },
    trading: {
      sectionLabel: 'Biashara na Masoko ya Fedha',
      heading:
        'Kuelewa masoko kupitia uchambuzi wa kiufundi, usimamizi makini wa hatari na kujifunza endelevu.',
      subtitle:
        'Kuelewa masoko kupitia uchambuzi wa kiufundi, usimamizi makini wa hatari na kujifunza endelevu.',
      intro:
        'Sambamba na uhandisi wa programu na sayansi ya kliniki, ninajifunza na kufuatilia kwa karibu masoko ya fedha duniani, hususan sarafu za kigeni (Forex) na Dhahabu (XAUUSD). Mwelekeo wangu unazingatia kusoma muundo wa bei kwa uwazi, kulinda mtaji kupitia ukokotoaji wa ukubwa wa nafasi, na kubuni zana za uchambuzi wa masoko.',
      allFilterLabel: 'Nyanja Zote',
      chart: {
        symbol: 'XAUUSD',
        timeframe: 'Muundo wa H1',
        illustrativeTag: 'Uchambuzi wa Mfano wa Soko',
        disclaimer:
          'Mchoro huu ni wa mafunzo na mfano wa muundo wa soko la XAUUSD pekee, si bei halisi ya soko la sasa au matokeo yaliyothibitishwa ya biashara.',
        hoverPrompt: 'Gusa au pitisha kishale kwenye mshumaa wowote kuona bei ya OHLC na muktadha',
        openLabel: 'Fungua',
        highLabel: 'Juu',
        lowLabel: 'Chini',
        closeLabel: 'Funga',
        sessionLabel: 'Kipindi',
        entryLabel: 'Kuingia',
        stopLossLabel: 'Stop Loss',
        takeProfitLabel: 'Take Profit',
        riskRewardLabel: 'Uwiano wa Mpango',
        riskGuidelineLabel: 'Mwongozo wa Kujifunza: Hatari ya 1–2% kwa biashara',
        toggles: {
          bos: 'BOS',
          choch: 'CHoCH',
          ob: 'Order Blocks',
          fvg: 'FVG',
          liquidity: 'Ukwasi',
          setup: 'S/R na Mpango',
        },
      },
      featuredJournal: {
        eyebrow: 'Teknolojia Maalum ya Biashara',
        category: 'Teknolojia ya Biashara na Ufuatiliaji wa Utendaji',
        title: "Michael's Trading Journal",
        description:
          'Jukwaa binafsi la jarida la biashara lililoundwa kupanga shughuli za biashara, kuweka kumbukumbu za maamuzi, kufuatilia utendaji na kusaidia uboreshaji endelevu.',
        connectionNote:
          'Uchambuzi wa chati za XAUUSD na Forex huunganishwa moja kwa moja na mfumo huu wa jarida la MT5 ili kunasa sababu za kuingia sokoni, mpango wa hatari, na tathmini ya baada ya biashara.',
        focusLabel: 'Mwelekeo wa Teknolojia',
        focusItems: [
          'Uchanganuzi wa biashara',
          'Ufuatiliaji wa biashara',
          'Ufuatiliaji wa utendaji',
          'Uhifadhi wa kumbukumbu kwa mpangilio',
        ],
        ctaLabel: 'Explore Trading Journal',
        previewBadge: 'Muonekano wa Kielelezo',
        previewUrl: 'https://trading-journal-kappa-six.vercel.app/',
        previewPortalLabel: 'MT5 TRADING PORTFOLIO',
        previewHeadline: 'PIP MINIMALIST',
        previewTagline: 'Your trades. Your data. Your journal.',
        previewActionLabel: 'Open Portfolio',
        previewAccessNote: 'Mfumo binafsi ulio na uthibitishaji wa MT5',
        previewModules: [
          'Orodha ya Biashara',
          'Maelezo ya Maamuzi',
          'Vigezo vya Hatari',
          'Tathmini ya Kipindi',
        ],
      },
      pillars: [
        {
          id: 'analysis',
          title: 'Uchambuzi wa Kiufundi wa Soko',
          subtitle: 'Kusoma mtiririko wa maagizo, mabadiliko ya muundo na mapengo ya bei',
          focusArea: 'Muundo wa Bei na SMC',
          points: [
            'Smart Money Concepts (SMC)',
            'Break of Structure (BOS)',
            'Change of Character (CHoCH)',
            'Order Blocks (OB)',
            'Fair Value Gaps (FVG)',
            'Utambuzi wa ukwasi na mifyonzo ya ukwasi',
            'Usaidizi na Upinzani (Support & Resistance)',
            'Muundo wa soko na mwendo wa bei',
          ],
        },
        {
          id: 'markets',
          title: 'Masoko ya Fedha',
          subtitle: 'Uchambuzi makini katika jozi za sarafu na dhahabu',
          focusArea: 'Forex na Dhahabu (XAUUSD)',
          points: [
            'Uchambuzi wa soko la Forex',
            'Biashara ya Dhahabu (XAUUSD)',
            'Kuelewa mabadiliko ya kasi ya soko',
            'Vipindi vya biashara vya London na New York',
            'Uchambuzi wa vipindi vingi vya muda',
          ],
        },
        {
          id: 'risk',
          title: 'Usimamizi wa Hatari',
          subtitle: 'Ulinzi wa mtaji wenye nidhamu na mipango thabiti ya hatari',
          focusArea: 'Ulinzi wa Mtaji',
          points: [
            'Uchambuzi wa uwiano wa hatari na faida',
            'Ukokotoaji wa ukubwa wa nafasi na lot-size',
            'Tathmini ya kasi ya bei kupitia ATR',
            'Upangaji wa Stop-Loss na Take-Profit',
            'Ulinzi wa mtaji',
            'Nidhamu ya hatari ya 1–2% kwa biashara kama mwongozo wa kujifunza, si ahadi ya matokeo',
          ],
        },
        {
          id: 'technology',
          title: 'Teknolojia ya Biashara',
          subtitle: 'Kuunda mifumo ya kumbukumbu za biashara na zana za uchambuzi',
          focusArea: 'Mifumo na Zana',
          points: [
            'MetaTrader 5 (MT5)',
            'Uundaji wa jarida la biashara',
            'Uchambuzi na ufuatiliaji wa mwenendo wa biashara',
            'Majaribio ya viashiria vya kiufundi',
            'Ubunifu wa zana binafsi ikiwemo dhana ya Michael SMC High-Probability Range Engine',
          ],
        },
      ],
    },
    projects: {
      sectionLabel: 'Kazi Teule',
      heading: 'Miradi na Ubunifu',
      intro:
        'Mkusanyiko wa miradi inayochunguza teknolojia, ubunifu wa afya, masoko ya fedha na uotomatishaji janja.',
      exploreProjectLabel: 'Gundua mradi',
      viewProjectBtn: 'Maelezo ya Mradi',
      liveWebsiteBtn: 'Tovuti Halisi',
      livePreviewLabel: 'Mwonekano wa Programu',
      spatialConceptLabel: 'Taswira ya Anga',
      modalProblemHeading: 'Tatizo Linaloshughulikiwa',
      modalObjectivesHeading: 'Malengo ya Mradi',
      modalFeaturesHeading: 'Vipengele Muhimu',
      modalProcessHeading: 'Mbinu na Mchakato',
      modalArchitectureHeading: 'Usanifu wa Mfumo',
      modalAccomplishmentsHeading: 'Matokeo Halisi',
      modalTechHeading: 'Teknolojia Husika',
      modalStatusHeading: 'Hali ya Sasa ya Mradi',
      modalDiscussBtn: 'Jadili Mradi Huu',
      modalDiscussSubjectPrefix: 'Swali la Mradi:',
      items: [
        {
          id: 'trading-financial-markets',
          index: '01',
          title: 'Trading & Financial Markets',
          fullTitle:
            "Michael's Trading Journal (PIP MINIMALIST) na Uchambuzi wa XAUUSD",
          tagline:
            'Jarida binafsi la MT5, chati ya kielelezo ya XAUUSD, na usimamizi makini wa hatari katika masoko ya Forex na Dhahabu.',
          domain: 'Teknolojia ya Biashara na Masoko ya Fedha',
          stage: 'Jarida Halisi Mtandaoni · Chati ya Kielelezo ya XAUUSD',
          liveUrl: 'https://trading-journal-kappa-six.vercel.app/',
          image: '/src/assets/images/project_ai_automation_1795929490892.jpg',
          imageAlt:
            'Taswira ya uchambuzi wa muundo wa soko la XAUUSD na mfumo wa jarida la biashara',
          summary:
            "Muunganiko wa uzoefu wangu wa kiutendaji katika masoko ya Forex na Dhahabu (XAUUSD) pamoja na Michael's Trading Journal (PIP MINIMALIST)—jukwaa la MT5 lililoundwa kupanga shughuli za biashara, kuweka kumbukumbu za maamuzi, kufuatilia utendaji na kusaidia uboreshaji endelevu.",
          problemStatement:
            'Uchambuzi wa soko hukosa uthabiti iwapo maamuzi ya kuingia sokoni, vigezo vya hatari na tathmini ya baada ya biashara havihifadhiwi katika mfumo mmoja uliopangwa.',
          objectives: [
            'Kuchambua Forex na Dhahabu (XAUUSD) kwa Smart Money Concepts (BOS, CHoCH, Order Blocks, Fair Value Gaps, Liquidity sweeps) na Support/Resistance.',
            'Kulinda mtaji kwa ukubwa sahihi wa nafasi, tathmini ya mtikisiko wa ATR, na mwongozo wa kujifunza wa hatari ya 1–2% kwa biashara.',
            "Kuhifadhi kumbukumbu za biashara na maelezo ya maamuzi ndani ya Michael's Trading Journal (PIP MINIMALIST) kwa ajili ya MT5.",
          ],
          highlights: [
            {
              label: "Michael's Trading Journal",
              detail:
                'Programu ya mtandaoni ya MT5 inayopanga biashara, sababu za maamuzi, na tathmini ya baada ya biashara.',
            },
            {
              label: 'XAUUSD na Muundo wa Soko',
              detail:
                'Uchambuzi wa vipindi vya London na New York kwa kuzingatia ukwasi, mabadiliko ya muundo, na uwiano wa hatari kwa faida.',
            },
            {
              label: 'Nidhamu ya Usimamizi wa Hatari',
              detail:
                'Mpango wa stop-loss, take-profit, ukubwa wa lot, na mwongozo wa kuhifadhi mtaji wa 1–2%.',
            },
            {
              label: 'Dhana ya Range Engine',
              detail:
                'Majaribio endelevu ya zana ikijumuisha dhana ya Michael SMC High-Probability Range Engine.',
            },
          ],
          developmentProcess: [
            'Kuchunguza XAUUSD na jozi kuu za Forex katika vipindi vya London na New York kupitia uchambuzi wa vipindi vingi vya muda.',
            'Kupanga kila fursa kwa vigezo vilivyo wazi vya entry, stop-loss, take-profit na ATR.',
            'Kujenga PIP MINIMALIST (trading-journal-kappa-six.vercel.app) kama jarida binafsi la MT5 lililo na uthibitishaji.',
            'Kuunganisha tathmini ya baada ya biashara na uchambuzi wa muundo wa soko.',
          ],
          architectureNotes: [
            'Kiolesura cha wavuti chenye uthibitishaji cha jarida la MT5 (PIP MINIMALIST) kwenye Vercel',
            'Chati ya kielelezo ya XAUUSD H1 (CHoCH, BOS, OB, FVG, Ukwasi na Mpango)',
            'Ubunifu wa dhana ya zana: Michael SMC High-Probability Range Engine',
          ],
          accomplishments: [
            "Kuchapisha Michael's Trading Journal (PIP MINIMALIST) mtandaoni kwenye trading-journal-kappa-six.vercel.app.",
            'Kuunganisha uchambuzi wa kiufundi, nidhamu ya hatari, na teknolojia ya ufuatiliaji wa biashara.',
            'Kuweka mipaka ya uwazi wa kielimu bila kubuni takwimu za faida au salio.',
          ],
          technologies: [
            'MetaTrader 5 (MT5)',
            'XAUUSD · Forex',
            'Smart Money Concepts',
            'Trading Analytics',
            'Risk Management',
            'Vercel',
          ],
        },
        {
          id: 'polypharm-ade',
          index: '02',
          title: 'Polypharm ADE',
          fullTitle:
            'Smart Clinical Support System for Preventing Adverse Drug Events Among Elderly Patients on Polypharmacy.',
          tagline:
            'Mfumo Janja wa Usaidizi wa Kitabibu wa Kuzuia Madhara ya Dawa kwa Wazee Wanaotumia Dawa Nyingi.',
          domain: 'Usaidizi wa Maamuzi ya Kitabibu na Tiba ya Wazee',
          stage: 'Mfumo wa Kliniki Mtandaoni',
          liveUrl: 'https://polypharm-ade.vercel.app/',
          image: '/src/assets/images/project_polypharm_ade_1795929490381.jpg',
          imageAlt:
            'Taswira ya kisayansi ya 3D ya lenzi za kioo na vifaa vya uwiano wa kitabibu',
          screenshot: '/assets/aistudio/Screenshot_2026_1129_090418_ea49bee7.jpg',
          screenshotAlt:
            'Mwonekano wa simu wa mfumo wa kliniki wa Polypharm ADE',
          summary:
            'Mradi wa usaidizi wa maamuzi ya kitabibu unaolenga kuimarisha usalama wa dawa kwa wazee kupitia tathmini ya hatari za matumizi ya dawa nyingi (polypharmacy) na akili ya kliniki.',
          problemStatement:
            'Wazee wanaotumia dawa nyingi kwa wakati mmoja hukabiliwa na hatari kubwa ya madhara yanayoweza kuepukika endapo ukaguzi wa dawa unafanyika kwa njia za kawaida pekee.',
          objectives: [
            'Kusaidia kuzuia madhara ya dawa (ADEs) yanayoweza kuepukika kwa wazee wanaotumia dawa nyingi kwa wakati mmoja.',
            'Kubadilisha miongozo ya kitabibu ya AGS Beers Criteria na STOPP/START kuwa mtiririko wa kidijitali wa ukaguzi.',
            'Kutoa tahadhari zilizo wazi na zinazofuatiliwa ili kumsaidia mtaalamu wa afya kufanya maamuzi salama.',
          ],
          highlights: [
            {
              label: 'Usaidizi wa Kliniki na Kuzuia Madhara ya Dawa',
              detail:
                'Mtiririko wa ukaguzi wa dawa unaosaidia kuzuia madhara ya dawa (ADEs) na kubaini maagizo hatarishi.',
            },
            {
              label: 'Vigezo vya Beers na STOPP/START',
              detail:
                'Mantiki ya kitabibu inayozingatia viwango vya kimataifa vya Beers Criteria na STOPP/START.',
            },
            {
              label: 'Usalama wa Dawa na Tiba ya Wazee',
              detail:
                'Umakini katika mwingiliano wa dawa, tathmini ya hatari kwa wazee na kupunguza dawa zisizo za lazima.',
            },
            {
              label: 'Akili ya Kliniki',
              detail:
                'Imeundwa kuongeza uwezo wa mtaalamu wa afya kwa hoja zilizo wazi na zinazoweza kufuatiliwa.',
            },
          ],
          developmentProcess: [
            'Kuchambua miongozo ya tiba ya wazee na kupanga kanuni za Beers Criteria na STOPP/START kwa tathmini ya kimfumo.',
            'Kutenganisha mantiki ya sheria za kifamasia na kiolesura cha mtumiaji kwa uhakiki mwepesi.',
            'Kubuni kiolesura kinachoweza kusakinishwa kama programu (PWA) kwa ukaguzi wa haraka.',
            'Kuchapisha mfumo wa majaribio ya kliniki mtandaoni kupitia Vercel.',
          ],
          architectureNotes: [
            'Injini ya tathmini ya sheria za kifamasia za Beers na STOPP/START',
            'Kiolesura kilichopangwa cha kuingiza orodha ya dawa na kuonyesha tahadhari za ADE',
            'Utenganishaji safi wa kanuni za kitabibu na mwonekano wa mtumiaji',
          ],
          accomplishments: [
            'Kuchapisha mfumo wa usaidizi wa kliniki mtandaoni kwenye polypharm-ade.vercel.app.',
            'Kuunganisha sayansi ya famasia na uhandisi wa programu katika zana ya usalama wa dawa kwa wazee.',
            'Kuwezesha usakinishaji wa programu (PWA) na mwonekano safi kwenye simu na kompyuta.',
          ],
          technologies: [
            'Clinical Pharmacy',
            'Beers Criteria',
            'STOPP/START',
            'Medication Safety',
            'Python',
            'FastAPI',
            'React',
            'Vercel',
          ],
        },
        {
          id: 'opportunity-bridge',
          index: '03',
          title: 'OpportunityBridge',
          tagline:
            'Jukwaa la kidijitali linalowaunganisha watu na fursa kupitia uzoefu wa kisasa na rahisi kufikiwa.',
          domain: 'Usanifu wa Jukwaa na Ugunduzi wa Fursa',
          stage: 'Programu Inayotumika Mtandaoni',
          liveUrl: 'https://theopportunitybridge.vercel.app/',
          image: '/src/assets/images/project_opportunity_bridge_1795929489180.jpg',
          imageAlt:
            'Taswira ya 3D ya daraja la kioo linalounganisha majukwaa mawili yenye mwanga',
          screenshot: '/assets/aistudio/Screenshot_2026_1129_090317_0ddf86b1.jpg',
          screenshotAlt:
            'Mwonekano wa simu wa tovuti halisi ya OpportunityBridge',
          summary:
            'OpportunityBridge ni jukwaa la kidijitali linalorahisisha upatikanaji wa udhamini wa masomo, ajira za kimataifa, ruzuku, mafunzo kwa vitendo na fursa za kujifunza kupitia kiolesura cha kisasa.',
          problemStatement:
            'Fursa muhimu za masomo, ajira na ruzuku zimetawanyika katika tovuti nyingi zisizo na mpangilio mzuri kwa watumiaji wa simu.',
          objectives: [
            'Kukusanya fursa za masomo, ajira, ruzuku na mafunzo katika lango moja lenye mpangilio rahisi.',
            'Kupunguza usumbufu wa utafutaji kwa kuweka makundi yaliyo wazi na njia ya haraka ya kufungua akaunti.',
            'Kuhakikisha kiolesura kinasomeka kwa urahisi kwenye simu na kompyuta.',
          ],
          highlights: [
            {
              label: 'Dhana ya Jukwaa',
              detail:
                'Mtiririko wa ugunduzi uliopangwa kwa uwazi, umuhimu na usawa wa kufikia fursa.',
            },
            {
              label: 'Bidhaa na Uzoefu wa Mtumiaji',
              detail:
                'Mwonekano tulivu wa kisasa ulioundwa kwa urahisi wa matumizi kwenye kompyuta na simu.',
            },
            {
              label: 'Usanifu wa Kiufundi na Hifadhidata',
              detail:
                'Tabaka la API linaloshirikiana na hifadhidata ya PostgreSQL kwa uhifadhi na utafutaji wa uhakika.',
            },
            {
              label: 'Upatikanaji Mtandaoni',
              detail:
                'Imechapishwa kwenye Vercel ikiwa na mpangilio rahisi wa fursa kwenye vifaa vyote.',
            },
          ],
          developmentProcess: [
            'Kuchambua changamoto za watafutaji wa fursa na kupanga makundi makuu (Scholarships, Careers, Funding, Learning).',
            'Kubuni lugha ya mwonekano yenye utofauti wa juu na vitufe vilivyo wazi.',
            'Kujenga vipengele vya React na TypeScript vilivyounganishwa na API za FastAPI na hifadhidata ya PostgreSQL.',
            'Kukagua mwonekano wa simu na kuchapisha jukwaa mtandaoni kupitia Vercel.',
          ],
          architectureNotes: [
            'Muundo wa kiolesura cha React na TypeScript unaojitegemea',
            'Ubunifu wa hifadhidata ya uhusiano katika PostgreSQL',
            'Mikataba safi ya API kwa kutumia Python na FastAPI',
          ],
          accomplishments: [
            'Kukamilisha na kuchapisha programu inayotumika mtandaoni kwenye theopportunitybridge.vercel.app.',
            'Kuunganisha ugunduzi wa masomo, ajira za kimataifa, ruzuku na mafunzo katika mfumo mmoja.',
            'Kuwezesha matumizi rahisi kwenye simu na kompyuta pamoja na chaguo la mwonekano wa giza/mwanga.',
          ],
          technologies: [
            'TypeScript',
            'React',
            'Next.js',
            'Python',
            'FastAPI',
            'PostgreSQL',
            'Vercel',
          ],
        },
        {
          id: 'ai-automation-systems',
          index: '04',
          title: 'AI Automation',
          tagline:
            'Mtiririko wa kazi janja, mifumo inayotumia AI, programu za kiagenti na uotomatishaji wa programu—kwa kutenganisha wazi mifumo iliyotekelezwa na majaribio yanayoendelea.',
          domain: 'Uotomatishaji wa AI na Mifumo ya Kiagenti',
          stage: 'Mifumo Iliyotekelezwa · Majaribio na Dhana Zijazo',
          image: '/src/assets/images/project_ai_automation_1795929490892.jpg',
          imageAlt:
            'Prizimu za kioo zilizounganishwa na njia nyembamba za data za fedha juu ya jiwe jeusi',
          summary:
            'Uhandisi na utafiti katika uotomatishaji wa AI na mtiririko wa kazi janja. Kazi zilizotekelezwa ni pamoja na msaidizi wa Gemini wa kutiririsha majibu na uthibitishaji wa API, zikitenganishwa wazi na majaribio ya kiagenti yanayoendelea.',
          problemStatement:
            'Uchambuzi wa taarifa kwa mkono hupunguza kasi ya kazi huku matokeo ya AI yasiyothibitishwa yakihitaji udhibiti mkali kabla ya kutumika.',
          objectives: [
            'Iliyotekelezwa: Kuunganisha uchambuzi wa LLM na ukaguzi thabiti wa muundo wa data na udhibiti wa maombi.',
            'Majaribio Yanayoendelea: Kujaribu mtiririko janja wa kufupisha nyaraka na kugawa kazi.',
            'Dhana Zijazo: Kubuni programu za kiagenti zinazohitaji idhini ya binadamu katika sekta nyeti.',
          ],
          highlights: [
            {
              label: 'Iliyotekelezwa: Mifumo ya AI',
              detail:
                'Huduma ya Gemini SSE inayotiririsha majibu moja kwa moja kwa usalama wa seva na ulinzi wa kiwango cha maombi.',
            },
            {
              label: 'Iliyotekelezwa: Uotomatishaji wa Programu',
              detail:
                'Moduli za Python/FastAPI na TypeScript zinazohakikisha uthabiti wa data kupitia JSON Schema.',
            },
            {
              label: 'Majaribio: Mtiririko Janja wa Kazi',
              detail:
                'Uratibu wa ufupishaji wa nyaraka na uchakataji wa taarifa uliounganishwa na vyanzo halisi.',
            },
            {
              label: 'Dhana Ijayo: Programu za Kiagenti',
              detail:
                'Miundo ya majaribio ya mawakala wanaofanya hatua nyingi kwa uangalizi wa binadamu.',
            },
          ],
          developmentProcess: [
            'Iliyotekelezwa: Kujenga huduma za API na utiririshaji wa seva kati ya React na miundo ya Gemini.',
            'Iliyotekelezwa: Kuweka mikataba ya JSON Schema na udhibiti wa makosa.',
            'Utafiti Endelevu: Kujaribu mtiririko wa kiagenti wenye hatua ya uthibitisho wa kibinadamu.',
          ],
          architectureNotes: [
            'Iliyotekelezwa: Huduma ya seva ya SSE ya Gemini yenye mikataba ya JSON Schema',
            'Iliyotekelezwa: Moduli za Python, FastAPI na TypeScript',
            'Majaribio/Dhana: Mifumo ya kiagenti yenye uangalizi wa binadamu',
          ],
          accomplishments: [
            'Kutekeleza msaidizi wa AI wa moja kwa moja kwenye tovuti hii kupitia seva salama.',
            'Kutenganisha wazi mifumo iliyokamilika na dhana za baadaye za uotomatishaji.',
          ],
          technologies: [
            'LLM Integrations',
            'AI Workflows',
            'Python',
            'FastAPI',
            'TypeScript',
            'Software Automation',
          ],
        },
      ],
    },
    journey: {
      sectionLabel: 'Safari Yangu',
      heading:
        'Mwelekeo unaokua kutoka sayansi ya kliniki hadi mifumo janja.',
      focusAreasLabel: 'Maeneo Makuu ya Msisitizo',
      milestones: [
        {
          id: 'foundation',
          phase: 'Hatua 01',
          discipline: 'Sayansi ya Famasia',
          title: 'Msingi wa Kliniki na Famokolojia',
          summary:
            'Alijenga msingi thabiti katika famokolojia, famasia ya kliniki, usalama wa dawa na mbinu za utafiti wa kisayansi.',
          focusPoints: [
            'Famokolojia',
            'Famasia ya Kliniki',
            'Utafiti wa Dawa',
          ],
        },
        {
          id: 'engineering',
          phase: 'Hatua 02',
          discipline: 'Uhandisi wa Programu',
          title: 'Usanifu wa Tovuti na Mifumo Kamili',
          summary:
            'Alipanua ujuzi katika uhandisi wa frontend, usanifu wa API, hifadhidata za uhusiano na mifumo imara ya wavuti.',
          focusPoints: [
            'Mifumo ya Frontend na UI',
            'Backend APIs',
            'Usanifu wa Hifadhidata',
          ],
        },
        {
          id: 'intelligence',
          phase: 'Hatua 03',
          discipline: 'Akili Bandia',
          title: 'Mifumo ya AI na Uotomatishaji Janja',
          summary:
            'Alichunguza uunganishaji wa LLM, uotomatishaji wa kazi na mifumo inayolenga binadamu kutatua changamoto halisi.',
          focusPoints: [
            'Uunganishaji wa LLM',
            'Uotomatishaji wa Kazi',
            'Mifumo ya Data',
          ],
        },
        {
          id: 'ventures',
          phase: 'Hatua 04',
          discipline: 'Ubunifu wa Bidhaa na Afya',
          title: 'OpportunityBridge na Polypharm ADE',
          summary:
            'Aliunganisha teknolojia na utaalamu wa kikoa kuunda miradi kinara ya upatikanaji wa fursa na usalama wa dawa kwa wazee.',
          focusPoints: [
            'OpportunityBridge',
            'Polypharm ADE',
            'Usaidizi wa Kliniki',
          ],
        },
        {
          id: 'horizon',
          phase: 'Hatua 05',
          discipline: 'Matarajio ya Baadaye',
          title: 'Kuendeleza Afya, AI na Uwezo wa Binadamu',
          summary:
            'Kuendelea kubuni majukwaa yenye tija na mifumo ya akili ya kitabibu inayopanua ubora wa maisha na ufanisi halisi.',
          focusPoints: [
            'Ubunifu wa HealthTech',
            'Miingiliano ya Anga',
            'Ushirikiano wa Utafiti',
          ],
        },
      ],
    },
    stack: {
      sectionLabel: 'Zana za Teknolojia',
      heading: 'Lugha kuu, mifumo na majukwaa ya ujenzi.',
      filters: [
        { id: 'All', label: 'Zote' },
        { id: 'Frontend', label: 'Frontend' },
        { id: 'Backend & Data', label: 'Backend na Data' },
        { id: 'Systems & AI', label: 'Mifumo na AI' },
        { id: 'Delivery', label: 'Usambazaji' },
      ],
      items: [
        { id: 'html5', name: 'HTML5', category: 'Frontend', role: 'Muundo wa Nyaraka za Wavuti' },
        { id: 'css3', name: 'CSS3', category: 'Frontend', role: 'Mpangilio na Mwendo wa Anga' },
        { id: 'javascript', name: 'JavaScript', category: 'Frontend', role: 'Mwingiliano wa Wavuti' },
        { id: 'typescript', name: 'TypeScript', category: 'Frontend', role: 'Uhandisi Wenye Usalama wa Aina' },
        { id: 'react', name: 'React', category: 'Frontend', role: 'Usanifu wa Vipengele' },
        { id: 'nextjs', name: 'Next.js', category: 'Frontend', role: 'Mfumo Kamili wa Wavuti' },
        { id: 'python', name: 'Python', category: 'Backend & Data', role: 'Mantiki ya Seva na Kliniki' },
        { id: 'fastapi', name: 'FastAPI', category: 'Backend & Data', role: 'API za Kasi na Uhakika' },
        { id: 'postgresql', name: 'PostgreSQL', category: 'Backend & Data', role: 'Uadilifu wa Hifadhidata' },
        { id: 'github', name: 'GitHub', category: 'Delivery', role: 'Udhibiti wa Toleo na Kazi' },
        { id: 'vercel', name: 'Vercel', category: 'Delivery', role: 'Usambazaji wa Haraka Mtandaoni' },
        { id: 'ai-tools', name: 'Zana za AI', category: 'Systems & AI', role: 'LLMs na Mifumo Janja' },
      ],
    },
    codeShowcase: {
      sectionLabel: 'Usanifu wa Msimbo',
      heading: 'Mifano halisi ya msimbo kwa mifumo ya kliniki na akili bandia.',
      subheading:
        'Sehemu halisi za msimbo zinazoonyesha usalama wa dawa kliniki, ugunduzi wa fursa duniani na mifumo ya AI yenye uthibitisho.',
      copyBtn: 'Nakili Msimbo',
      copiedBtn: 'Imenakiliwa',
      activeLinePrefix: 'Mistari Hai',
      samples: [
        {
          id: 'polypharm-engine',
          filename: 'polypharm_ade.py',
          language: 'Python / FastAPI',
          domain: 'Tiba ya Wazee',
          code: `from dataclasses import dataclass
from typing import List

@dataclass(frozen=True)
class RegimenRisk:
    medication: str
    criterion: str
    severity: str
    recommendation: str

def evaluate_polypharmacy(medications: List[str], patient_age: int) -> List[RegimenRisk]:
    if patient_age < 65:
        return []

    flags: List[RegimenRisk] = []
    normalized = {drug.strip().lower() for drug in medications}

    if {"amitriptyline", "diphenhydramine"} & normalized:
        flags.append(RegimenRisk(
            medication="Anticholinergic Burden",
            criterion="AGS Beers 2023",
            severity="HIGH",
            recommendation="Evaluate safer non-anticholinergic alternative."
        ))

    if {"warfarin", "ibuprofen"}.issubset(normalized):
        flags.append(RegimenRisk(
            medication="Warfarin + NSAID",
            criterion="STOPP/START",
            severity="CRITICAL",
            recommendation="High GI bleeding risk; review analgesic regimen."
        ))
    return flags`,
          steps: [
            {
              id: 'typed-model',
              stepLabel: 'Hatua 01',
              title: 'Muundo Thabiti wa Matokeo ya Kliniki',
              description:
                'Kila tahadhari ya dawa hurejesha rekodi rasmi ya RegimenRisk inayoonyesha chanzo cha mwongozo.',
              startLine: 4,
              endLine: 9,
            },
            {
              id: 'geriatric-guard',
              stepLabel: 'Hatua 02',
              title: 'Ukaguzi wa Umri na Orodha ya Dawa',
              description:
                'Hukagua wagonjwa wazee (65+) na kusawazisha majina ya dawa kabla ya uchambuzi.',
              startLine: 11,
              endLine: 16,
            },
            {
              id: 'beers-check',
              stepLabel: 'Hatua 03',
              title: 'Vigezo vya AGS Beers Criteria',
              description:
                'Hubaini dawa zenye mzigo mkubwa wa anticholinergic zinazoongeza hatari ya madhara.',
              startLine: 18,
              endLine: 24,
            },
            {
              id: 'stopp-interaction',
              stepLabel: 'Hatua 04',
              title: 'Tahadhari ya Mwingiliano (STOPP/START)',
              description:
                'Hutambua mchanganyiko hatarishi wa dawa kama warfarin na NSAIDs kwa mapendekezo ya kitabibu.',
              startLine: 26,
              endLine: 33,
            },
          ],
        },
        {
          id: 'opportunity-query',
          filename: 'opportunity_bridge.ts',
          language: 'TypeScript / React',
          domain: 'Ugunduzi wa Fursa',
          code: `export interface Opportunity {
  id: string;
  country: string;
  category: 'Scholarship' | 'Career' | 'Grant' | 'Internship';
  remoteEligible: boolean;
  deadlineIso: string;
}

export function matchGlobalPathways(
  items: Opportunity[],
  targetRegion: string,
  category?: Opportunity['category']
): Opportunity[] {
  const now = Date.now();
  return items
    .filter((item) => Date.parse(item.deadlineIso) > now)
    .filter((item) =>
      targetRegion === 'Global'
        ? true
        : item.country === targetRegion || item.remoteEligible
    )
    .filter((item) => (!category ? true : item.category === category))
    .sort((a, b) => Date.parse(a.deadlineIso) - Date.parse(b.deadlineIso));
}`,
          steps: [
            {
              id: 'opp-contract',
              stepLabel: 'Hatua 01',
              title: 'Mkataba wa Aina za Fursa',
              description:
                'Huainisha fursa kwa makundi, nchi husika, uwezekano wa kazi za mbali na tarehe za mwisho.',
              startLine: 1,
              endLine: 7,
            },
            {
              id: 'deadline-filter',
              stepLabel: 'Hatua 02',
              title: 'Kuchuja Fursa Zilizo Hai',
              description:
                'Huondoa fursa zilizopitwa na muda moja kwa moja ili watumiaji waone fursa zilizo wazi pekee.',
              startLine: 14,
              endLine: 16,
            },
            {
              id: 'region-bridge',
              stepLabel: 'Hatua 03',
              title: 'Muunganiko wa Kenya na Dunia',
              description:
                'Hulinganisha waombaji kutoka Kenya na dunia nzima kwa fursa za ndani na za mtandaoni.',
              startLine: 17,
              endLine: 21,
            },
            {
              id: 'chrono-sort',
              stepLabel: 'Hatua 04',
              title: 'Mpangilio wa Tarehe za Mwisho',
              description:
                'Hupanga fursa kuanzia zile zinazofungwa mapema ili waombaji wasikose nafasi muhimu.',
              startLine: 22,
              endLine: 24,
            },
          ],
        },
        {
          id: 'ai-orchestrator',
          filename: 'clinical_ai_pipeline.ts',
          language: 'TypeScript / Mifumo ya AI',
          domain: 'AI Yenye Uthibitisho',
          code: `export interface SynthesisPacket {
  summary: string;
  riskSignals: string[];
  requiresClinicianSignoff: boolean;
}

export async function runGuardedSynthesis(
  rawClinicalNotes: string
): Promise<SynthesisPacket> {
  const sanitized = rawClinicalNotes.trim().slice(0, 4000);
  const structured = await invokeStructuredModel(sanitized);

  if (!Array.isArray(structured.riskSignals)) {
    throw new Error('Schema contract violation: riskSignals missing');
  }

  return {
    summary: structured.summary,
    riskSignals: structured.riskSignals,
    requiresClinicianSignoff: true,
  };
}`,
          steps: [
            {
              id: 'packet-type',
              stepLabel: 'Hatua 01',
              title: 'Udhibiti wa Mtaalamu wa Afya',
              description:
                'Huweka sharti la lazima la uthibitisho wa daktari au mfamasia katika kila matokeo ya AI.',
              startLine: 1,
              endLine: 5,
            },
            {
              id: 'input-bounds',
              stepLabel: 'Hatua 02',
              title: 'Ulinzi wa Taarifa Zinazoingia',
              description:
                'Husafisha na kupunguza urefu wa maelezo kabla ya kutumwa kwenye mfumo wa uchambuzi.',
              startLine: 7,
              endLine: 11,
            },
            {
              id: 'schema-assert',
              stepLabel: 'Hatua 03',
              title: 'Uthibitisho wa Muundo wa Data',
              description:
                'Hukataa matokeo yasiyofuata muundo sahihi kabla hayajafika kwenye kiolesura cha mtumiaji.',
              startLine: 13,
              endLine: 15,
            },
            {
              id: 'safe-handoff',
              stepLabel: 'Hatua 04',
              title: 'Uwasilishaji Salama',
              description:
                'Hurejesha ishara zilizothibitishwa huku binadamu akibaki msimamizi mkuu wa maamuzi.',
              startLine: 17,
              endLine: 22,
            },
          ],
        },
      ],
    },
    beyond: {
      marqueeText:
        'teknolojia | sayansi ya afya | akili bandia | usanifu wa anga | uwezo wa binadamu',
      sectionLabel: 'Zaidi ya Msimbo',
      heading: 'Udadisi wa kiakili, ufundi wa ubunifu na kujifunza daima.',
      photoCaptionTag: 'Mtazamo: Umbo na Kazi',
      photoQuote:
        '“Programu iliyobuniwa kwa uangalifu hubeba utulivu na uimara wa usanifu bora wa majengo.”',
      studioLabel: 'Mwelekeo wa Ubunifu',
      studioTitle: 'Kina cha Kukusudia, Mwanga Sahihi',
      studioTag: 'Maadili ya Studio',
      galleryDisclaimer:
        'Taswira za dhana zinazowakilisha usanifu, sayansi, jiografia na mwanga wa anga.',
      gallery: [
        {
          id: 'kenya-horizons',
          video: '/assets/videos/kenya_horizons.mp4',
          image: '/src/assets/images/kenya_nairobi_horizon_1795935344137.jpg',
          imageAlt: 'Upeo wa Nairobi jioni ukiwakilisha ubunifu na mtazamo wa Kenya',
          theme: 'Kenya na Mandhari',
          caption: 'Mizizi ya Afrika Mashariki ikichochea ubunifu wa kimataifa.',
        },
        {
          id: 'spatial-architecture',
          video: '/assets/videos/spatial_architecture.mp4',
          image: '/src/assets/images/beyond_the_code_editorial_1795929491064.jpg',
          imageAlt: 'Jengo la kisasa la mawe meusi na kioo chenye mwanga wa rangi ya divai',
          theme: 'Usanifu na Ubunifu',
          caption: 'Uwiano sahihi, nyuso maridadi na utulivu wa kisanifu.',
        },
        {
          id: 'scientific-inquiry',
          video: '/assets/videos/scientific_research.mp4',
          image: '/src/assets/images/project_polypharm_ade_1795929490381.jpg',
          imageAlt: 'Lenzi za kisayansi za kioo na vifaa vya uwiano wa kitabibu',
          theme: 'Utafiti wa Kisayansi',
          caption: 'Nidhamu ya famasia ikiongoza usahihi wa mifumo ya programu.',
        },
        {
          id: 'creative-light',
          video: '/assets/videos/spatial_creativity.mp4',
          image: '/src/assets/images/spatial_environment_backdrop_1795929492397.jpg',
          imageAlt: 'Mionzi laini ya mwanga wa burgundy na urujuani juu ya jiwe jeusi',
          theme: 'Ubunifu wa Anga',
          caption: 'Udhibiti wa mwanga, mazingira tulivu na kina cha kiufundi.',
        },
      ],
      notes: [
        {
          id: 'inquiry',
          title: 'Udadisi wa Misingi Halisi',
          discipline: 'Mtazamo wa Utafiti',
          excerpt:
            'Kuuliza maswali ya kina katika taaluma mbalimbali, iwe ni kuchunguza mwingiliano wa dawa kwa wazee au kubuni mipaka safi ya mifumo.',
        },
        {
          id: 'architecture',
          title: 'Ufundi wa Anga na Mwonekano',
          discipline: 'Hisia za Ubunifu',
          excerpt:
            'Kujifunza uwiano wa usanifu, mwanga na nyuso za kioo ili kufanya zana changamano za kidijitali ziwe tulivu na rahisi kutumia.',
        },
        {
          id: 'growth',
          title: 'Muunganiko wa Maisha Yote',
          discipline: 'Uwezo wa Binadamu',
          excerpt:
            'Kushughulikia kila mradi kama mazoezi ya studio yenye nidhamu yanayochanganya umakini wa kisayansi, ubunifu na maboresho endelevu.',
        },
      ],
    },
    contact: {
      sectionLabel: 'Mawasiliano',
      heading:
        'Una wazo linalostahili kujengwa? Tushirikiane kuunda kitu chenye maana.',
      intro:
        'Niko tayari kwa mazungumzo kuhusu uhandisi wa programu, mifumo ya usaidizi wa maamuzi ya kitabibu, uotomatishaji wa AI na ushirikiano wenye tija.',
      phoneLabel: 'Simu / WhatsApp',
      callBtn: 'Piga Simu',
      emailLabel: 'Barua Pepe (Gmail)',
      copyBtn: 'Nakili Anwani',
      copiedBtn: 'Imenakiliwa',
      openMailBtn: 'Fungua Barua Pepe',
      instagramLabel: 'Instagram',
      whatsappLabel: 'WhatsApp',
      githubLabel: 'GitHub',
      form: {
        nameLabel: 'Jina Kamili',
        namePlaceholder: 'Jina lako',
        emailLabel: 'Barua Pepe',
        emailPlaceholder: 'wewe@mfano.com',
        subjectLabel: 'Mada',
        subjectPlaceholder: 'Swali la mradi, ushirikiano, au utafiti',
        messageLabel: 'Ujumbe',
        messagePlaceholder:
          'Eleza kwa ufupi unachojenga au unachotaka tushirikiane...',
        validationHint: 'Uwasilishaji uliothibitishwa na seva',
        submitBtn: 'Tuma Ujumbe',
        submittingBtn: 'Inatuma...',
        errName: 'Tafadhali weka jina lako kamili.',
        errEmail: 'Tafadhali weka anwani sahihi ya barua pepe.',
        errSubject: 'Tafadhali weka mada fupi.',
        errMessage: 'Tafadhali andika ujumbe mfupi (angalau herufi 10).',
        errSummary: 'Tafadhali kagua sehemu zilizoangaziwa kabla ya kutuma.',
        errNetwork: 'Hitilafu ya mtandao wakati wa kutuma. Tafadhali tuma barua pepe moja kwa moja kwenda michaelmuriuki707@gmail.com.',
        successFallback: 'Asante. Ujumbe wako umepokelewa.',
      },
    },
    landing: {
      navLinks: [
        { label: 'Kuhusu', sectionId: 'about' },
        { label: 'Miradi', sectionId: 'projects' },
        { label: 'Wasiliana', sectionId: 'contact' },
      ],
      enterNavCta: 'Wasifu',
      eyebrow: 'Karibu kutoka Nairobi, Kenya',
      headline: 'Kujenga Mawazo. Kuunda Uwezekano. Kuleta Matokeo.',
      supportingText:
        'Mtaalamu wa nyanja mbalimbali anayechunguza makutano ya teknolojia, akili bandia, sayansi ya famasia na ubunifu.',
      primaryCta: 'INGIA KWENYE WASIFU',
      secondaryCta: 'GUNDUA KAZI ZANGU',
      visualTitle: 'Utambulisho wa Anga wa Kimataifa',
      visualCaption:
        'Asili ya Nairobi ikiunganishwa na vituo vya teknolojia na utafiti wa kliniki duniani',
      pillars: [
        'Teknolojia',
        'Akili Bandia',
        'Sayansi ya Famasia',
        'Ubunifu',
      ],
      footerNote: 'Utambulisho wa Kidijitali na Wasifu wa Nyanja Mbalimbali',
      rightsReserved: 'Haki zote zimehifadhiwa.',
    },
    footer: {
      tagline: 'Kujenga Mawazo. Kuunda Uwezekano. Kuleta Matokeo.',
      rightsReserved: 'Haki zote zimehifadhiwa.',
    },
  },
  fr: {
    navItems: [
      { id: 'home', label: 'Accueil' },
      { id: 'about', label: 'À propos' },
      { id: 'expertise', label: 'Expertise' },
      { id: 'trading', label: 'Trading' },
      { id: 'projects', label: 'Projets' },
      { id: 'journey', label: 'Parcours' },
      { id: 'contact', label: 'Contact' },
    ],
    navCta: 'Collaborer',
    hero: {
      kicker: 'Portfolio Personnel et Identité Numérique',
      headline: 'Bâtir des Idées. Concevoir des Possibilités. Créer un Impact.',
      subheadline:
        "Explorer l'intersection de la technologie, de la santé, de l'intelligence artificielle, de l'innovation et du potentiel humain.",
      primaryCta: 'Explorer le Portfolio',
      secondaryCta: 'Contacter Michael',
      stageLabel: 'Opportunités Mondiales, 20 Pôles',
      stageAction: 'Centrer le Kenya',
      globeResetKenyaBtn: 'Centrer Kenya',
      kenyaRegionTag: 'Origine et Base, Afrique de l’Est',
      kenyaTitle: 'Kenya',
      kenyaLocation: 'Nairobi, 1.29° S, 36.82° E',
      kenyaCaption: 'Ancré au Kenya, reliant les talents locaux et l’innovation clinique aux opportunités mondiales.',
      pillars: [
        { label: 'Ingénierie', value: 'Architecture Full-Stack' },
        { label: 'Intelligence', value: 'Systèmes IA et Automatisation' },
        { label: 'Santé', value: 'Sciences Pharmaceutiques' },
        { label: 'Direction', value: 'Impact Centré sur l’Humain' },
      ],
    },
    discoverFilm: {
      eyebrow: 'Présentation Cinématique',
      heading: 'Découvrir Mon Parcours',
      subtitle: 'Technologie. Intelligence Artificielle. Sciences Pharmaceutiques.',
      playLabel: 'Lire le film du portfolio',
      captionLabel: 'Visite Guidée',
      durationLabel: '01:48 HD',
      loadingLabel: 'Chargement du film...',
      videoAriaLabel: 'Découvrir Mon Parcours, Film Portfolio de Michael Muriuki',
      errorFallback: 'Lecture directe impossible pour le moment. Ouvrez la vidéo ci-dessous.',
      openDirectLabel: 'Ouvrir le Film',
    },
    about: {
      sectionLabel: 'À propos de Michael Muriuki',
      heading:
        'Une pratique multidisciplinaire reliant le code, l’intelligence et les soins cliniques.',
      scopeTag: 'Technologie, IA et Sciences Pharmaceutiques',
      paragraphs: [
        'Michael Muriuki évolue entre le génie logiciel, l’intelligence artificielle et les sciences pharmaceutiques, alliant la précision analytique de la santé clinique à une architecture produit moderne.',
        'Animé par un apprentissage continu et une curiosité entrepreneuriale, son travail vise à transformer des problématiques complexes en plateformes numériques résilientes, outils d’aide à la décision clinique et flux de travail intelligents.',
      ],
      philosophyLabel: 'Philosophie Personnelle',
      philosophyQuote:
        'L’ingénierie porteuse de sens commence par la clarté d’intention : concevoir des systèmes où la rigueur clinique, le logiciel intelligent et la dignité humaine s’élèvent mutuellement.',
      explorationsLabel: 'Domaines Clés d’Exploration',
      disciplines: [
        'Technologie et Développement Logiciel',
        'Intelligence Artificielle et Automatisation',
        'Santé et Sciences Pharmaceutiques',
        'Innovation et Entrepreneuriat',
        'Résolution de Problèmes Systémiques',
        'Progression Continue',
      ],
      portraitCaptionRole: 'Sciences Pharmaceutiques, Logiciel et IA',
      cvDownloadBtn: 'Télécharger le CV (PDF)',
      cvRequestBtn: 'Demander le CV',
      cvPrefillSubject: 'Demande de CV : Michael Muriuki',
    },
    expertise: {
      sectionLabel: 'Expertise et Compétences',
      heading: 'Une maîtrise transversale du logiciel, de l’IA et des sciences cliniques.',
      allLabel: 'Tous les Domaines',
      categories: [
        {
          id: 'technology',
          title: 'Technologie',
          subtitle:
            'Des systèmes full-stack conçus pour la clarté, la rapidité et la pérennité',
          focusArea: 'Génie Logiciel',
          skills: [
            'Développement web',
            'Ingénierie frontend',
            'Développement backend',
            'Gestion de bases de données',
            'Intégration d’API',
            'Architecture logicielle',
          ],
        },
        {
          id: 'ai',
          title: 'Intelligence Artificielle',
          subtitle: 'Une intelligence appliquée intégrée aux flux de travail humains réels',
          focusArea: 'Systèmes Intelligents',
          skills: [
            'Automatisation par IA',
            'Applications propulsées par l’IA',
            'Intégrations de LLM',
            'Systèmes intelligents',
            'Automatisation des processus',
          ],
        },
        {
          id: 'healthcare',
          title: 'Santé et Sciences Pharmaceutiques',
          subtitle: 'Raisonnement clinique fondé sur les preuves et sécurité médicamenteuse',
          focusArea: 'Domaine Clinique',
          skills: [
            'Pharmacie clinique',
            'Pharmacologie',
            'Recherche pharmaceutique',
            'Aide à la décision clinique',
            'Sécurité médicamenteuse',
          ],
        },
        {
          id: 'professional',
          title: 'Innovation et Recherche',
          subtitle:
            'Exécution structurée de la recherche fondamentale jusqu’à la livraison',
          focusArea: 'Recherche et Synthèse',
          skills: [
            'Esprit critique',
            'Recherche',
            'Résolution de problèmes',
            'Gestion de projet',
            'Innovation',
          ],
        },
      ],
    },
    trading: {
      sectionLabel: 'Trading et Marchés Financiers',
      heading:
        'Comprendre les marchés par l’analyse technique, une gestion rigoureuse du risque et un apprentissage continu.',
      subtitle:
        'Comprendre les marchés par l’analyse technique, une gestion rigoureuse du risque et un apprentissage continu.',
      intro:
        'En parallèle du génie logiciel et des sciences cliniques, j’étudie et pratique activement l’analyse des marchés financiers, notamment sur le Forex et l’Or (XAUUSD). Ma démarche repose sur la lecture objective de la structure des prix, la préservation du capital et la création d’outils analytiques dédiés.',
      allFilterLabel: 'Tous les Axes',
      chart: {
        symbol: 'XAUUSD',
        timeframe: 'Structure H1',
        illustrativeTag: 'Analyse de Marché Illustrative',
        disclaimer:
          'Étude pédagogique illustrative de la structure XAUUSD et de la gestion du risque, sans données de marché en direct ni résultats vérifiés.',
        hoverPrompt: 'Survolez ou touchez une bougie pour inspecter l’OHLC et le contexte',
        openLabel: 'Ouv.',
        highLabel: 'Haut',
        lowLabel: 'Bas',
        closeLabel: 'Clôt.',
        sessionLabel: 'Session',
        entryLabel: 'Entrée',
        stopLossLabel: 'Stop Loss',
        takeProfitLabel: 'Take Profit',
        riskRewardLabel: 'Ratio Prévu',
        riskGuidelineLabel: 'Règle d’apprentissage : 1–2 % de risque max par position',
        toggles: {
          bos: 'BOS',
          choch: 'CHoCH',
          ob: 'Order Blocks',
          fvg: 'FVG',
          liquidity: 'Liquidité',
          setup: 'S/R & Plan',
        },
      },
      featuredJournal: {
        eyebrow: 'Technologie de Trading Dédiée',
        category: 'Technologie de Trading & Suivi de Performance',
        title: "Michael's Trading Journal",
        description:
          'Une plateforme personnelle de journal de trading conçue pour organiser l’activité de marché, documenter les décisions, suivre la performance et soutenir l’amélioration continue.',
        connectionNote:
          'L’analyse graphique sur XAUUSD et le Forex s’articule directement avec cet outil de journalisation MT5 afin de consigner la logique de prise de position, la gestion du risque et la revue post-trade.',
        focusLabel: 'Axes Technologiques',
        focusItems: [
          'Analytique de trading',
          'Suivi des positions',
          'Suivi de la performance',
          'Tenue structurée des registres',
        ],
        ctaLabel: 'Explore Trading Journal',
        previewBadge: 'Aperçu d’Interface Illustratif',
        previewUrl: 'https://trading-journal-kappa-six.vercel.app/',
        previewPortalLabel: 'MT5 TRADING PORTFOLIO',
        previewHeadline: 'PIP MINIMALIST',
        previewTagline: 'Your trades. Your data. Your journal.',
        previewActionLabel: 'Open Portfolio',
        previewAccessNote: 'Espace MT5 privé authentifié',
        previewModules: [
          'Registre des Trades',
          'Notes de Décision',
          'Paramètres de Risque',
          'Revue de Session',
        ],
      },
      pillars: [
        {
          id: 'analysis',
          title: 'Analyse Technique des Marchés',
          subtitle: 'Lecture des flux institutionnels, ruptures de structure et déséquilibres',
          focusArea: 'Price Action & SMC',
          points: [
            'Smart Money Concepts (SMC)',
            'Break of Structure (BOS)',
            'Change of Character (CHoCH)',
            'Order Blocks (OB)',
            'Fair Value Gaps (FVG)',
            'Identification et balayage de liquidité',
            'Supports et Résistances',
            'Structure de marché et action des prix',
          ],
        },
        {
          id: 'markets',
          title: 'Marchés Financiers',
          subtitle: 'Analyse ciblée des paires majeures du Forex et de l’Or',
          focusArea: 'Forex & Or (XAUUSD)',
          points: [
            'Analyse du marché des changes (Forex)',
            'Trading de l’Or (XAUUSD)',
            'Compréhension de la volatilité',
            'Sessions de Londres et de New York',
            'Analyse multi-unités de temps',
          ],
        },
        {
          id: 'risk',
          title: 'Gestion du Risque',
          subtitle: 'Protection structurée du capital et planification disciplinée',
          focusArea: 'Préservation du Capital',
          points: [
            'Analyse du ratio risque/rendement',
            'Calcul de taille de position et de lots',
            'Évaluation de la volatilité via l’ATR',
            'Planification du Stop-Loss et du Take-Profit',
            'Préservation du capital',
            'Discipline de 1–2 % de risque par trade comme repère pédagogique, sans garantie de résultat',
          ],
        },
        {
          id: 'technology',
          title: 'Technologie de Trading',
          subtitle: 'Conception de journaux de suivi et d’outils d’analyse de marché',
          focusArea: 'Systèmes & Outils',
          points: [
            'MetaTrader 5 (MT5)',
            'Développement de journal de trading',
            'Analyse et suivi des décisions de trading',
            'Expérimentation d’indicateurs techniques',
            'Développement d’outils personnels dont le concept Michael SMC High-Probability Range Engine',
          ],
        },
      ],
    },
    projects: {
      sectionLabel: 'Travaux Sélectionnés',
      heading: 'Projets & Innovation',
      intro:
        'Une sélection de projets explorant la technologie, l’innovation en santé, les marchés financiers et l’automatisation intelligente.',
      exploreProjectLabel: 'Découvrir le projet',
      viewProjectBtn: 'Voir les Détails',
      liveWebsiteBtn: 'Site Web en Ligne',
      livePreviewLabel: 'Aperçu de l’Interface',
      spatialConceptLabel: 'Concept Spatial',
      modalProblemHeading: 'Problématique Traitée',
      modalObjectivesHeading: 'Objectifs du Projet',
      modalFeaturesHeading: 'Fonctionnalités Clés',
      modalProcessHeading: 'Approche et Méthodologie',
      modalArchitectureHeading: 'Architecture Système',
      modalAccomplishmentsHeading: 'Résultats Vérifiés',
      modalTechHeading: 'Technologies Pertinentes',
      modalStatusHeading: 'Statut Actuel du Projet',
      modalDiscussBtn: 'Discuter de ce Projet',
      modalDiscussSubjectPrefix: 'Demande Projet :',
      items: [
        {
          id: 'trading-financial-markets',
          index: '01',
          title: 'Trading & Financial Markets',
          fullTitle:
            "Michael's Trading Journal (PIP MINIMALIST) & Analyse XAUUSD",
          tagline:
            'Journal de trading MT5 personnel, analyse graphique illustrative XAUUSD et gestion disciplinée du risque sur le Forex et l’Or.',
          domain: 'Technologie de Trading & Marchés Financiers',
          stage: 'Journal en Ligne · Étude Illustrative XAUUSD',
          liveUrl: 'https://trading-journal-kappa-six.vercel.app/',
          image: '/src/assets/images/project_ai_automation_1795929490892.jpg',
          imageAlt:
            'Visualisation illustrative de la structure de marché XAUUSD et de l’interface du journal de trading',
          summary:
            "Une présentation intégrée de mon engagement sur le Forex et l’Or (XAUUSD) et de Michael's Trading Journal (PIP MINIMALIST)—une application MT5 conçue pour organiser l’activité de trading, documenter les décisions et soutenir l’amélioration continue.",
          problemStatement:
            'L’analyse technique manque de continuité lorsque les décisions d’entrée, la gestion du risque et la revue post-trade restent dispersées.',
          objectives: [
            'Analyser le Forex et l’Or (XAUUSD) via les Smart Money Concepts (BOS, CHoCH, Order Blocks, Fair Value Gaps, prises de liquidité) et Support/Résistance.',
            'Protéger le capital grâce au dimensionnement de position, à l’ATR et à une règle d’apprentissage de 1 à 2 % de risque max par trade.',
            "Centraliser la journalisation et les notes de décision dans Michael's Trading Journal (PIP MINIMALIST) pour MT5.",
          ],
          highlights: [
            {
              label: "Michael's Trading Journal",
              detail:
                'Plateforme web MT5 en ligne structurant le suivi des positions, les notes de décision et la revue post-trade.',
            },
            {
              label: 'XAUUSD & Structure de Marché',
              detail:
                'Analyse multi-unités de temps sur les sessions de Londres et New York axée sur la liquidité et les cassures structurelles.',
            },
            {
              label: 'Gestion du Risque Disciplinée',
              detail:
                'Planification Stop Loss / Take Profit, calcul de taille de lot et règle de préservation du capital de 1–2 %.',
            },
            {
              label: 'Concept Range Engine',
              detail:
                'Exploration d’outils personnels incluant le concept Michael SMC High-Probability Range Engine.',
            },
          ],
          developmentProcess: [
            'Étudié XAUUSD et les paires Forex majeures pendant les fenêtres de Londres et New York.',
            'Standardisé la préparation des plans selon l’entrée, le Stop Loss, le Take Profit et l’ATR.',
            'Déployé PIP MINIMALIST (trading-journal-kappa-six.vercel.app) en tant qu’espace MT5 authentifié.',
            'Relié la revue post-trade aux configurations structurelles observées sur les graphiques.',
          ],
          architectureNotes: [
            'Interface web authentifiée pour journal de trading MT5 (PIP MINIMALIST) sur Vercel',
            'Graphique structurel illustratif XAUUSD H1 (CHoCH, BOS, OB, FVG, Liquidité & Plan)',
            'Concept d’outil analytique : Michael SMC High-Probability Range Engine',
          ],
          accomplishments: [
            "Déployé Michael's Trading Journal (PIP MINIMALIST) sur trading-journal-kappa-six.vercel.app.",
            'Réuni analyse de marché, gestion du risque et outillage logiciel dédié au suivi opérationnel.',
            'Maintenu une approche pédagogique transparente sans aucun chiffre de performance inventé.',
          ],
          technologies: [
            'MetaTrader 5 (MT5)',
            'XAUUSD · Forex',
            'Smart Money Concepts',
            'Trading Analytics',
            'Risk Management',
            'Vercel',
          ],
        },
        {
          id: 'polypharm-ade',
          index: '02',
          title: 'Polypharm ADE',
          fullTitle:
            'Smart Clinical Support System for Preventing Adverse Drug Events Among Elderly Patients on Polypharmacy.',
          tagline:
            'Système intelligent d’aide à la décision clinique pour prévenir les événements indésirables médicamenteux chez les patients âgés polymédiqués.',
          domain: 'Aide à la Décision Clinique et Pharmacothérapie Gériatrique',
          stage: 'Prototype Clinique en Ligne',
          liveUrl: 'https://polypharm-ade.vercel.app/',
          image: '/src/assets/images/project_polypharm_ade_1795929490381.jpg',
          imageAlt:
            'Visualisation scientifique 3D de lentilles optiques en verre et d’instruments cliniques de précision',
          screenshot: '/assets/aistudio/Screenshot_2026_1129_090418_ea49bee7.jpg',
          screenshotAlt:
            'Interface clinique mobile en ligne de Polypharm ADE',
          summary:
            'Un projet d’aide à la décision clinique dédié à l’amélioration de la sécurité médicamenteuse chez les personnes âgées grâce à l’évaluation de la polymédication, à la revue gériatrique et à l’intelligence clinique.',
          problemStatement:
            'Les patients âgés suivant plusieurs traitements simultanés sont exposés à un risque accru d’événements indésirables évitables lorsque le contrôle reste manuel.',
          objectives: [
            'Réduire les événements indésirables médicamenteux (EIM) évitables chez les patients âgés sous traitements multiples.',
            'Traduire les référentiels gériatriques reconnus, notamment AGS Beers Criteria et les critères STOPP/START, en flux numériques structurés.',
            'Afficher des alertes de risque lisibles et des pistes de déprescription sans remplacer le jugement clinique.',
          ],
          highlights: [
            {
              label: 'Aide Clinique et Prévention des EIM',
              detail:
                'Flux structurés de revue médicamenteuse aidant à prévenir les effets indésirables et à repérer les prescriptions inappropriées.',
            },
            {
              label: 'Critères Beers et STOPP/START',
              detail:
                'Logique clinique alignée sur les référentiels internationaux AGS Beers Criteria et STOPP/START.',
            },
            {
              label: 'Sécurité Médicamenteuse et Gériatrie',
              detail:
                'Centré sur le risque de polymédication, les interactions médicamenteuses et la clarté de déprescription.',
            },
            {
              label: 'Intelligence Clinique',
              detail:
                'Conçu pour soutenir la décision du clinicien grâce à un raisonnement transparent et traçable.',
            },
          ],
          developmentProcess: [
            'Analysé les principes de pharmacologie clinique gériatrique et structuré les règles Beers et STOPP/START.',
            'Séparé la validation pharmacologique de l’interface utilisateur pour garder une logique auditable.',
            'Conçu une interface web installable (PWA) optimisée pour une revue clinique rapide sur mobile.',
            'Publié un prototype interactif sur Vercel pour démonstration et retours cliniques.',
          ],
          architectureNotes: [
            'Moteur de règles pharmacologiques aligné sur Beers et STOPP/START',
            'Interface structurée de saisie du traitement et de signalement des risques d’EIM',
            'Validation backend modulaire séparant les règles cliniques de l’affichage',
          ],
          accomplishments: [
            'Déployé un prototype interactif d’aide à la décision clinique sur polypharm-ade.vercel.app.',
            'Réuni sciences pharmaceutiques et ingénierie full-stack dans un outil ciblé de sécurité gériatrique.',
            'Intégré la compatibilité PWA installable et une navigation fluide sur mobile et bureau.',
          ],
          technologies: [
            'Clinical Pharmacy',
            'Beers Criteria',
            'STOPP/START',
            'Medication Safety',
            'Python',
            'FastAPI',
            'React',
            'Vercel',
          ],
        },
        {
          id: 'opportunity-bridge',
          index: '03',
          title: 'OpportunityBridge',
          tagline:
            'Une plateforme numérique conçue pour connecter chacun aux opportunités grâce à une expérience moderne et accessible.',
          domain: 'Architecture Plateforme et Découverte Mondiale',
          stage: 'Application Web Active',
          liveUrl: 'https://theopportunitybridge.vercel.app/',
          image: '/src/assets/images/project_opportunity_bridge_1795929489180.jpg',
          imageAlt:
            'Visualisation architecturale spatiale d’un pont de verre translucide reliant des plateformes illuminées',
          screenshot: '/assets/aistudio/Screenshot_2026_1129_090317_0ddf86b1.jpg',
          screenshotAlt:
            'Interface mobile réelle d’OpportunityBridge présentant bourses, carrières, financements et formations',
          summary:
            'OpportunityBridge est une plateforme numérique en ligne conçue pour réduire les frictions de recherche et connecter les personnes aux bourses, carrières, subventions, stages et parcours d’apprentissage via une expérience web moderne.',
          problemStatement:
            'Les bourses d’études, subventions et opportunités professionnelles sont dispersées sur des portails fragmentés difficiles à consulter sur mobile.',
          objectives: [
            'Centraliser les bourses, offres d’emploi, subventions, stages et parcours de formation dispersés dans un portail intuitif.',
            'Éliminer l’encombrement grâce à un filtrage rapide par catégorie et des points d’entrée clairs.',
            'Offrir une ergonomie réactive qui reste fluide et lisible sur mobile à faible bande passante comme sur ordinateur.',
          ],
          highlights: [
            {
              label: 'Concept de Plateforme',
              detail:
                'Parcours de découverte structurés autour de la clarté, de la pertinence et de l’accès sans frontières.',
            },
            {
              label: 'Produit et UX',
              detail:
                'Interfaces accessibles pensées en mode sombre pour une navigation intuitive sur mobile et ordinateur.',
            },
            {
              label: 'Architecture Technique et Données',
              detail:
                'Couche API modulaire associée à un schéma relationnel PostgreSQL pour des requêtes fiables.',
            },
            {
              label: 'Déploiement en Production',
              detail:
                'Déployé sur Vercel avec ergonomie web réactive et catégorisation claire des opportunités.',
            },
          ],
          developmentProcess: [
            'Cartographié les difficultés liées aux portails fragmentés et structuré quatre pôles clés (Bourses, Carrières, Financements, Apprentissage).',
            'Conçu un langage visuel éditorial à fort contraste associant typographie nette et actions ciblées.',
            'Développé des vues modulares React et TypeScript reliées à des contrats API typés et PostgreSQL.',
            'Vérifié le rendu mobile-first puis déployé en continu sur Vercel.',
          ],
          architectureNotes: [
            'Architecture frontend modulaire en React et TypeScript',
            'Modélisation relationnelle structurée sous PostgreSQL',
            'Contrats API REST propres bâtis avec Python et FastAPI',
          ],
          accomplishments: [
            'Mis en production une application web publique accessible sur theopportunitybridge.vercel.app.',
            'Unifié la découverte de bourses, d’emplois internationaux, de subventions, de stages et de formations.',
            'Implémenté une mise en page réactive mobile et bureau avec parcours d’accueil clairs.',
          ],
          technologies: [
            'TypeScript',
            'React',
            'Next.js',
            'Python',
            'FastAPI',
            'PostgreSQL',
            'Vercel',
          ],
        },
        {
          id: 'ai-automation-systems',
          index: '04',
          title: 'AI Automation',
          tagline:
            'Flux intelligents, systèmes propulsés par l’IA, applications agentiques et automatisation logicielle—distinguant clairement l’implémenté de la R&D.',
          domain: 'Automatisation IA & Systèmes Agentiques',
          stage: 'Flux Implémentés · Expérimentations & Concepts Futurs',
          image: '/src/assets/images/project_ai_automation_1795929490892.jpg',
          imageAlt:
            'Prismes de verre dépoli imbriqués traversés par de fins faisceaux argentés sur pierre sombre',
          summary:
            'Travaux d’ingénierie et d’exploration dédiés à l’automatisation par l’IA et aux flux intelligents. Les éléments implémentés comprennent l’assistant Gemini en streaming côté serveur et l’orchestration d’API validées par schéma, clairement séparés des expérimentations agentiques.',
          problemStatement:
            'Le tri manuel ralentit les opérations tandis que les sorties brutes de modèles nécessitent une validation stricte avant intégration.',
          objectives: [
            'Implémenté : Associer les LLM à une validation déterministe de schémas et à des limites de débit côté serveur.',
            'Expérimentations : Prototyper le routage multi-étapes et la synthèse structurée de connaissances.',
            'Concepts Futurs : Explorer des applications agentiques supervisées par l’humain.',
          ],
          highlights: [
            {
              label: 'Implémenté : Systèmes IA',
              detail:
                'Point d’accès SSE Gemini en production avec vérification d’origine, limitation de débit et contexte ancré.',
            },
            {
              label: 'Implémenté : Automatisation Logicielle',
              detail:
                'Intégrations TypeScript et Python/FastAPI appliquant des contrats JSON Schema stricts.',
            },
            {
              label: 'Expérimentation : Flux Intelligents',
              detail:
                'Prototypage de pipelines événementiels de synthèse et d’extraction structurée.',
            },
            {
              label: 'Concept Futur : Applications Agentiques',
              detail:
                'Architectures exploratoires d’agents supervisés pour la recherche clinique et l’automatisation.',
            },
          ],
          developmentProcess: [
            'Implémenté : Conçu des contrats API déterministes et du streaming côté serveur entre React et Gemini.',
            'Implémenté : Ajouté la validation JSON Schema et des garde-fous de sécurité.',
            'R&D Continue : Test de prototypes agentiques avec validation humaine obligatoire.',
          ],
          architectureNotes: [
            'Implémenté : Orchestration SSE Gemini côté serveur avec contrats JSON Schema',
            'Implémenté : Modules composables Python, FastAPI et TypeScript',
            'En cours / Conceptuel : Routage agentique supervisé pour l’automatisation métier',
          ],
          accomplishments: [
            'Déployé un assistant IA en streaming sécurisé côté serveur sans exposition de clés.',
            'Séparé rigoureusement les réalisations vérifiables des prototypes et concepts futurs.',
          ],
          technologies: [
            'LLM Integrations',
            'AI Workflows',
            'Python',
            'FastAPI',
            'TypeScript',
            'Software Automation',
          ],
        },
      ],
    },
    journey: {
      sectionLabel: 'Mon Parcours',
      heading:
        'Une trajectoire évolutive des sciences cliniques vers les systèmes intelligents.',
      focusAreasLabel: 'Axes Principaux',
      milestones: [
        {
          id: 'foundation',
          phase: 'Étape 01',
          discipline: 'Sciences Pharmaceutiques',
          title: 'Fondements Cliniques et Pharmacologiques',
          summary:
            'Solide formation en pharmacologie, pharmacie clinique, sécurité médicamenteuse et méthodologies de recherche fondées sur les preuves.',
          focusPoints: [
            'Pharmacologie',
            'Pharmacie Clinique',
            'Recherche Pharmaceutique',
          ],
        },
        {
          id: 'engineering',
          phase: 'Étape 02',
          discipline: 'Génie Logiciel',
          title: 'Architecture Web Full-Stack et Systèmes',
          summary:
            'Développement d’une expertise en ingénierie frontend, conception d’API backend, bases relationnelles et architecture web évolutive.',
          focusPoints: [
            'Systèmes Frontend et UI',
            'API Backend',
            'Conception de Bases',
          ],
        },
        {
          id: 'intelligence',
          phase: 'Étape 03',
          discipline: 'Intelligence Artificielle',
          title: 'Systèmes d’IA et Automatisation Intelligente',
          summary:
            'Exploration des intégrations LLM, de l’automatisation des flux et de systèmes centrés sur l’humain résolvant des problèmes concrets.',
          focusPoints: [
            'Intégrations LLM',
            'Automatisation des Flux',
            'Systèmes Orientés Données',
          ],
        },
        {
          id: 'ventures',
          phase: 'Étape 04',
          discipline: 'Innovation Produit et Clinique',
          title: 'OpportunityBridge et Polypharm ADE',
          summary:
            'Synthèse de la technologie et de la rigueur clinique dans des initiatives phares dédiées à l’accès aux opportunités et à la sécurité gériatrique.',
          focusPoints: [
            'OpportunityBridge',
            'Polypharm ADE',
            'Aide à la Décision Clinique',
          ],
        },
        {
          id: 'horizon',
          phase: 'Étape 05',
          discipline: 'Vision d’Avenir',
          title: 'Faire Progresser la Santé, l’IA et le Potentiel Humain',
          summary:
            'Poursuivre la conception de plateformes à fort impact et de systèmes d’intelligence clinique alliant design réfléchi et utilité réelle.',
          focusPoints: [
            'Innovation HealthTech',
            'Interfaces Spatiales',
            'Collaboration Scientifique',
          ],
        },
      ],
    },
    stack: {
      sectionLabel: 'Pile Technologique',
      heading: 'Langages clés, frameworks et plateformes.',
      filters: [
        { id: 'All', label: 'Tout' },
        { id: 'Frontend', label: 'Frontend' },
        { id: 'Backend & Data', label: 'Backend et Données' },
        { id: 'Systems & AI', label: 'Systèmes et IA' },
        { id: 'Delivery', label: 'Déploiement' },
      ],
      items: [
        { id: 'html5', name: 'HTML5', category: 'Frontend', role: 'Structure Sémantique' },
        { id: 'css3', name: 'CSS3', category: 'Frontend', role: 'Mise en Page Spatiale' },
        { id: 'javascript', name: 'JavaScript', category: 'Frontend', role: 'Runtime Web Interactif' },
        { id: 'typescript', name: 'TypeScript', category: 'Frontend', role: 'Ingénierie Typée' },
        { id: 'react', name: 'React', category: 'Frontend', role: 'Architecture par Composants' },
        { id: 'nextjs', name: 'Next.js', category: 'Frontend', role: 'Framework Web Full-Stack' },
        { id: 'python', name: 'Python', category: 'Backend & Data', role: 'Logique Backend et Clinique' },
        { id: 'fastapi', name: 'FastAPI', category: 'Backend & Data', role: 'API Typées Haute Vitesse' },
        { id: 'postgresql', name: 'PostgreSQL', category: 'Backend & Data', role: 'Intégrité Relationnelle' },
        { id: 'github', name: 'GitHub', category: 'Delivery', role: 'Gestion de Versions' },
        { id: 'vercel', name: 'Vercel', category: 'Delivery', role: 'Déploiement Edge' },
        { id: 'ai-tools', name: 'Outils IA', category: 'Systems & AI', role: 'LLM et Pipelines Intelligents' },
      ],
    },
    codeShowcase: {
      sectionLabel: 'Architecture en Code',
      heading: 'Modèles d’ingénierie entre clinique, IA et systèmes numériques.',
      subheading:
        'Modules représentatifs couvrant l’aide à la décision clinique, la découverte mondiale d’opportunités et l’orchestration IA sécurisée.',
      copyBtn: 'Copier l’Extrait',
      copiedBtn: 'Copié',
      activeLinePrefix: 'Lignes Actives',
      samples: [
        {
          id: 'polypharm-engine',
          filename: 'polypharm_ade.py',
          language: 'Python / FastAPI',
          domain: 'Pharmacothérapie Gériatrique',
          code: `from dataclasses import dataclass
from typing import List

@dataclass(frozen=True)
class RegimenRisk:
    medication: str
    criterion: str
    severity: str
    recommendation: str

def evaluate_polypharmacy(medications: List[str], patient_age: int) -> List[RegimenRisk]:
    if patient_age < 65:
        return []

    flags: List[RegimenRisk] = []
    normalized = {drug.strip().lower() for drug in medications}

    if {"amitriptyline", "diphenhydramine"} & normalized:
        flags.append(RegimenRisk(
            medication="Anticholinergic Burden",
            criterion="AGS Beers 2023",
            severity="HIGH",
            recommendation="Evaluate safer non-anticholinergic alternative."
        ))

    if {"warfarin", "ibuprofen"}.issubset(normalized):
        flags.append(RegimenRisk(
            medication="Warfarin + NSAID",
            criterion="STOPP/START",
            severity="CRITICAL",
            recommendation="High GI bleeding risk; review analgesic regimen."
        ))
    return flags`,
          steps: [
            {
              id: 'typed-model',
              stepLabel: 'Étape 01',
              title: 'Schéma de Sortie Clinique Immuable',
              description:
                'Chaque interaction signalée retourne un enregistrement RegimenRisk figé et traçable citant sa source clinique.',
              startLine: 4,
              endLine: 9,
            },
            {
              id: 'geriatric-guard',
              stepLabel: 'Étape 02',
              title: 'Contrôle Gériatrique et Normalisation',
              description:
                'Filtre les cohortes âgées (65+) et normalise les noms de médicaments avant l’évaluation des règles.',
              startLine: 11,
              endLine: 16,
            },
            {
              id: 'beers-check',
              stepLabel: 'Étape 03',
              title: 'Dépistage AGS Beers Criteria',
              description:
                'Détecte les agents à forte charge anticholinergique associés aux chutes, au délire et aux EIM évitables.',
              startLine: 18,
              endLine: 24,
            },
            {
              id: 'stopp-interaction',
              stepLabel: 'Étape 04',
              title: 'Signalement d’Interaction STOPP/START',
              description:
                'Identifie les associations à haut risque telles que warfarine et AINS avec notes de déprescription.',
              startLine: 26,
              endLine: 33,
            },
          ],
        },
        {
          id: 'opportunity-query',
          filename: 'opportunity_bridge.ts',
          language: 'TypeScript / React',
          domain: 'Moteur de Découverte',
          code: `export interface Opportunity {
  id: string;
  country: string;
  category: 'Scholarship' | 'Career' | 'Grant' | 'Internship';
  remoteEligible: boolean;
  deadlineIso: string;
}

export function matchGlobalPathways(
  items: Opportunity[],
  targetRegion: string,
  category?: Opportunity['category']
): Opportunity[] {
  const now = Date.now();
  return items
    .filter((item) => Date.parse(item.deadlineIso) > now)
    .filter((item) =>
      targetRegion === 'Global'
        ? true
        : item.country === targetRegion || item.remoteEligible
    )
    .filter((item) => (!category ? true : item.category === category))
    .sort((a, b) => Date.parse(a.deadlineIso) - Date.parse(b.deadlineIso));
}`,
          steps: [
            {
              id: 'opp-contract',
              stepLabel: 'Étape 01',
              title: 'Contrat Typé des Opportunités',
              description:
                'Définit des catégories typées, marqueurs de pays, éligibilité à distance et dates limites ISO.',
              startLine: 1,
              endLine: 7,
            },
            {
              id: 'deadline-filter',
              stepLabel: 'Étape 02',
              title: 'Filtrage des Fenêtres Actives',
              description:
                'Exclut automatiquement les bourses expirées afin de n’afficher que les candidatures ouvertes.',
              startLine: 14,
              endLine: 16,
            },
            {
              id: 'region-bridge',
              stepLabel: 'Étape 03',
              title: 'Correspondance Kenya et Monde',
              description:
                'Relie les candidats du Kenya et du monde entier aux postes locaux et opportunités à distance.',
              startLine: 17,
              endLine: 21,
            },
            {
              id: 'chrono-sort',
              stepLabel: 'Étape 04',
              title: 'Tri par Échéance Prioritaire',
              description:
                'Classe les parcours selon la date limite la plus proche pour ne manquer aucune échéance.',
              startLine: 22,
              endLine: 24,
            },
          ],
        },
        {
          id: 'ai-orchestrator',
          filename: 'clinical_ai_pipeline.ts',
          language: 'TypeScript / Systèmes IA',
          domain: 'IA Validée par Schéma',
          code: `export interface SynthesisPacket {
  summary: string;
  riskSignals: string[];
  requiresClinicianSignoff: boolean;
}

export async function runGuardedSynthesis(
  rawClinicalNotes: string
): Promise<SynthesisPacket> {
  const sanitized = rawClinicalNotes.trim().slice(0, 4000);
  const structured = await invokeStructuredModel(sanitized);

  if (!Array.isArray(structured.riskSignals)) {
    throw new Error('Schema contract violation: riskSignals missing');
  }

  return {
    summary: structured.summary,
    riskSignals: structured.riskSignals,
    requiresClinicianSignoff: true,
  };
}`,
          steps: [
            {
              id: 'packet-type',
              stepLabel: 'Étape 01',
              title: 'Validation Humaine Obligatoire',
              description:
                'Impose un indicateur explicite de validation clinique sur chaque synthèse assistée par IA.',
              startLine: 1,
              endLine: 5,
            },
            {
              id: 'input-bounds',
              stepLabel: 'Étape 02',
              title: 'Garde-Fous d’Entrée Déterministes',
              description:
                'Nettoie et borne la longueur du texte entrant avant l’appel au modèle.',
              startLine: 7,
              endLine: 11,
            },
            {
              id: 'schema-assert',
              stepLabel: 'Étape 03',
              title: 'Validation du Schéma à l’Exécution',
              description:
                'Rejette immédiatement toute sortie mal formée avant qu’elle n’atteigne l’interface.',
              startLine: 13,
              endLine: 15,
            },
            {
              id: 'safe-handoff',
              stepLabel: 'Étape 04',
              title: 'Transmission Clinique Auditable',
              description:
                'Retourne des signaux vérifiés tout en verrouillant la supervision humaine.',
              startLine: 17,
              endLine: 22,
            },
          ],
        },
      ],
    },
    beyond: {
      marqueeText:
        'technologie | sciences cliniques | intelligence artificielle | architecture spatiale | potentiel humain',
      sectionLabel: 'Au-delà du Code',
      heading: 'Curiosité intellectuelle, savoir-faire créatif et recherche continue.',
      photoCaptionTag: 'Perspective : Forme et Fonction',
      photoQuote:
        '« Un logiciel conçu avec soin partage la permanence sereine d’une belle architecture. »',
      studioLabel: 'Direction Créative',
      studioTitle: 'Profondeur Intentionnelle, Lumière Précise',
      studioTag: 'Esprit Studio',
      galleryDisclaimer:
        'Études visuelles conceptuelles illustrant architecture, science, géographie et lumière spatiale.',
      gallery: [
        {
          id: 'kenya-horizons',
          video: '/assets/videos/kenya_horizons.mp4',
          image: '/src/assets/images/kenya_nairobi_horizon_1795935344137.jpg',
          imageAlt: 'Horizon crépusculaire de Nairobi évoquant le Kenya et la perspective technologique',
          theme: 'Kenya et Horizons',
          caption: 'Ancrage est-africain ouvrant sur une portée technique mondiale.',
        },
        {
          id: 'spatial-architecture',
          video: '/assets/videos/spatial_architecture.mp4',
          image: '/src/assets/images/beyond_the_code_editorial_1795929491064.jpg',
          imageAlt: 'Pavillon architectural en pierre sombre et verre éclairé de nuances bordeaux',
          theme: 'Architecture et Design',
          caption: 'Proportions équilibrées, surfaces tactiles et sobriété spatiale.',
        },
        {
          id: 'scientific-inquiry',
          video: '/assets/videos/scientific_research.mp4',
          image: '/src/assets/images/project_polypharm_ade_1795929490381.jpg',
          imageAlt: 'Lentilles optiques de précision et instruments d’équilibre clinique',
          theme: 'Recherche Scientifique',
          caption: 'Rigueur pharmacologique guidant la précision logicielle.',
        },
        {
          id: 'creative-light',
          video: '/assets/videos/spatial_creativity.mp4',
          image: '/src/assets/images/spatial_environment_backdrop_1795929492397.jpg',
          imageAlt: 'Caustiques bordeaux et violet subtil sur ardoise sombre',
          theme: 'Créativité Spatiale',
          caption: 'Lumière maîtrisée, atmosphère calme et profondeur matérielle.',
        },
      ],
      notes: [
        {
          id: 'inquiry',
          title: 'Curiosité par Principes Premiers',
          discipline: 'Esprit de Recherche',
          excerpt:
            'Poser des questions plus profondes d’une discipline à l’autre, qu’il s’agisse d’interactions médicamenteuses ou d’architecture logicielle.',
        },
        {
          id: 'architecture',
          title: 'Savoir-Faire Spatial et Visuel',
          discipline: 'Sensibilité Design',
          excerpt:
            'Étudier les proportions architecturales, la lumière et les interfaces vitrées pour rendre les outils complexes calmes et intuitifs.',
        },
        {
          id: 'growth',
          title: 'Synthèse Continue',
          discipline: 'Potentiel Humain',
          excerpt:
            'Aborder chaque projet comme une pratique de studio disciplinée alliant rigueur scientifique, exploration créative et amélioration constante.',
        },
      ],
    },
    contact: {
      sectionLabel: 'Contact',
      heading:
        'Une idée qui mérite d’être construite ? Créons quelque chose d’utile.',
      intro:
        'Ouvert aux échanges autour du génie logiciel, de l’aide à la décision clinique, des systèmes d’IA et des collaborations porteuses de sens.',
      phoneLabel: 'Téléphone / Ligne Directe',
      callBtn: 'Appeler',
      emailLabel: 'E-mail Direct',
      copyBtn: 'Copier l’Adresse',
      copiedBtn: 'Copié',
      openMailBtn: 'Ouvrir Messagerie',
      instagramLabel: 'Instagram',
      whatsappLabel: 'WhatsApp',
      githubLabel: 'GitHub',
      form: {
        nameLabel: 'Nom Complet',
        namePlaceholder: 'Votre nom',
        emailLabel: 'Adresse E-mail',
        emailPlaceholder: 'vous@exemple.com',
        subjectLabel: 'Objet',
        subjectPlaceholder: 'Projet, collaboration ou recherche',
        messageLabel: 'Message',
        messagePlaceholder:
          'Partagez le contexte de ce que vous construisez ou explorez...',
        validationHint: 'Envoi validé côté serveur',
        submitBtn: 'Envoyer le Message',
        submittingBtn: 'Envoi en cours...',
        errName: 'Veuillez saisir votre nom complet.',
        errEmail: 'Veuillez saisir une adresse e-mail valide.',
        errSubject: 'Veuillez saisir un objet court.',
        errMessage: 'Veuillez écrire un bref message (10 caractères min.).',
        errSummary: 'Veuillez vérifier les champs indiqués avant l’envoi.',
        errNetwork: 'Problème réseau lors de l’envoi. Veuillez écrire directement à michaelmuriuki707@gmail.com.',
        successFallback: 'Merci. Votre message a bien été reçu.',
      },
    },
    landing: {
      navLinks: [
        { label: 'À propos', sectionId: 'about' },
        { label: 'Projets', sectionId: 'projects' },
        { label: 'Contact', sectionId: 'contact' },
      ],
      enterNavCta: 'Portfolio',
      eyebrow: 'Bienvenue depuis Nairobi, Kenya',
      headline: 'Bâtir des Idées. Concevoir des Possibilités. Créer un Impact.',
      supportingText:
        'Un professionnel multidisciplinaire explorant la convergence de la technologie, de l’intelligence artificielle, des sciences pharmaceutiques et de l’innovation.',
      primaryCta: 'ENTRER DANS LE PORTFOLIO',
      secondaryCta: 'EXPLORER MES PROJETS',
      visualTitle: 'Identité Spatiale Mondiale',
      visualCaption:
        'Origine de Nairobi reliée aux pôles mondiaux de technologie et de recherche clinique',
      pillars: [
        'Technologie',
        'Intelligence Artificielle',
        'Sciences Pharmaceutiques',
        'Innovation',
      ],
      footerNote: 'Identité Numérique et Portfolio Multidisciplinaire',
      rightsReserved: 'Tous droits réservés.',
    },
    footer: {
      tagline: 'Bâtir des Idées. Concevoir des Possibilités. Créer un Impact.',
      rightsReserved: 'Tous droits réservés.',
    },
  },
  es: {
    navItems: [
      { id: 'home', label: 'Inicio' },
      { id: 'about', label: 'Sobre mí' },
      { id: 'expertise', label: 'Experiencia' },
      { id: 'trading', label: 'Trading' },
      { id: 'projects', label: 'Proyectos' },
      { id: 'journey', label: 'Trayectoria' },
      { id: 'contact', label: 'Contacto' },
    ],
    navCta: 'Colaborar',
    hero: {
      kicker: 'Portafolio Personal e Identidad Digital',
      headline: 'Construyendo Ideas. Diseñando Posibilidades. Creando Impacto.',
      subheadline:
        'Explorando la intersección entre tecnología, salud, inteligencia artificial, innovación y potencial humano.',
      primaryCta: 'Explorar Portafolio',
      secondaryCta: 'Contactar a Michael',
      stageLabel: 'Oportunidades Globales, 20 Centros',
      stageAction: 'Enfocar Kenia',
      globeResetKenyaBtn: 'Centrar Kenia',
      kenyaRegionTag: 'Origen y Base, África Oriental',
      kenyaTitle: 'Kenia',
      kenyaLocation: 'Nairobi, 1.29° S, 36.82° E',
      kenyaCaption: 'Arraigado en Kenia, conectando el talento local y la innovación clínica con oportunidades globales.',
      pillars: [
        { label: 'Ingeniería', value: 'Arquitectura Full-Stack' },
        { label: 'Inteligencia', value: 'IA y Sistemas de Automatización' },
        { label: 'Salud', value: 'Ciencias Farmacéuticas' },
        { label: 'Dirección', value: 'Impacto Centrado en Personas' },
      ],
    },
    discoverFilm: {
      eyebrow: 'Recorrido Cinematográfico',
      heading: 'Descubre Mi Trayectoria',
      subtitle: 'Tecnología. Inteligencia Artificial. Ciencias Farmacéuticas.',
      playLabel: 'Reproducir video del portafolio',
      captionLabel: 'Recorrido Visual',
      durationLabel: '01:48 HD',
      loadingLabel: 'Cargando video...',
      videoAriaLabel: 'Descubre Mi Trayectoria, Video Portafolio de Michael Muriuki',
      errorFallback: 'No se pudo reproducir directamente aquí. Abre el video abajo.',
      openDirectLabel: 'Ver Video Directamente',
    },
    about: {
      sectionLabel: 'Sobre Michael Muriuki',
      heading:
        'Una práctica multidisciplinaria que une código, inteligencia y atención clínica.',
      scopeTag: 'Tecnología, IA y Ciencias Farmacéuticas',
      paragraphs: [
        'Michael Muriuki trabaja entre la ingeniería de software, la inteligencia artificial y las ciencias farmacéuticas, combinando la precisión analítica de la salud clínica con una arquitectura moderna de productos.',
        'Impulsado por el aprendizaje continuo y la curiosidad emprendedora, su trabajo transforma desafíos complejos en plataformas digitales resilientes, herramientas de apoyo clínico y flujos inteligentes.',
      ],
      philosophyLabel: 'Filosofía Personal',
      philosophyQuote:
        'La ingeniería con propósito comienza con claridad de intención: diseñar sistemas donde el rigor clínico, el software inteligente y la dignidad humana se potencien mutuamente.',
      explorationsLabel: 'Áreas Clave de Exploración',
      disciplines: [
        'Tecnología y Desarrollo de Software',
        'Inteligencia Artificial y Automatización',
        'Salud y Ciencias Farmacéuticas',
        'Innovación y Emprendimiento',
        'Resolución de Problemas Sistémicos',
        'Crecimiento Continuo',
      ],
      portraitCaptionRole: 'Ciencias Farmacéuticas, Software e IA',
      cvDownloadBtn: 'Descargar CV (PDF)',
      cvRequestBtn: 'Solicitar CV',
      cvPrefillSubject: 'Solicitud de CV: Michael Muriuki',
    },
    expertise: {
      sectionLabel: 'Experiencia y Capacidades',
      heading: 'Profundidad técnica en software, IA y ciencias clínicas.',
      allLabel: 'Todas las Áreas',
      categories: [
        {
          id: 'technology',
          title: 'Tecnología',
          subtitle:
            'Sistemas full-stack diseñados para ofrecer claridad, velocidad y durabilidad',
          focusArea: 'Ingeniería de Software',
          skills: [
            'Desarrollo web',
            'Ingeniería frontend',
            'Desarrollo backend',
            'Gestión de bases de datos',
            'Integración de APIs',
            'Arquitectura de software',
          ],
        },
        {
          id: 'ai',
          title: 'Inteligencia Artificial',
          subtitle: 'Inteligencia aplicada integrada en flujos de trabajo humanos reales',
          focusArea: 'Sistemas Inteligentes',
          skills: [
            'Automatización con IA',
            'Aplicaciones con IA',
            'Integraciones de LLM',
            'Sistemas inteligentes',
            'Automatización de flujos',
          ],
        },
        {
          id: 'healthcare',
          title: 'Salud y Ciencias Farmacéuticas',
          subtitle: 'Razonamiento clínico basado en evidencia y seguridad de medicamentos',
          focusArea: 'Ámbito Clínico',
          skills: [
            'Farmacia clínica',
            'Farmacología',
            'Investigación farmacéutica',
            'Soporte a la decisión clínica',
            'Seguridad del paciente',
          ],
        },
        {
          id: 'professional',
          title: 'Innovación e Investigación',
          subtitle:
            'Ejecución estructurada desde la investigación inicial hasta la entrega',
          focusArea: 'Investigación y Síntesis',
          skills: [
            'Pensamiento crítico',
            'Investigación',
            'Resolución de problemas',
            'Gestión de proyectos',
            'Innovación',
          ],
        },
      ],
    },
    trading: {
      sectionLabel: 'Trading y Mercados Financieros',
      heading:
        'Comprendiendo los mercados mediante análisis técnico, gestión disciplinada del riesgo y aprendizaje continuo.',
      subtitle:
        'Comprendiendo los mercados mediante análisis técnico, gestión disciplinada del riesgo y aprendizaje continuo.',
      intro:
        'Junto con la ingeniería de software y las ciencias clínicas, estudio y participo activamente en los mercados financieros, con énfasis en Forex y Oro (XAUUSD). Mi enfoque prioriza la lectura objetiva de la estructura del precio, la preservación del capital y la creación de herramientas analíticas propias.',
      allFilterLabel: 'Todas las Áreas',
      chart: {
        symbol: 'XAUUSD',
        timeframe: 'Estructura H1',
        illustrativeTag: 'Análisis Ilustrativo de Mercado',
        disclaimer:
          'Estudio educativo ilustrativo de estructura en XAUUSD y planificación de riesgo, no precios en tiempo real ni historial verificado.',
        hoverPrompt: 'Pasa o toca cualquier vela para ver valores OHLC y contexto estructural',
        openLabel: 'Aper.',
        highLabel: 'Máx.',
        lowLabel: 'Mín.',
        closeLabel: 'Cierre',
        sessionLabel: 'Sesión',
        entryLabel: 'Entrada',
        stopLossLabel: 'Stop Loss',
        takeProfitLabel: 'Take Profit',
        riskRewardLabel: 'Ratio Planificado',
        riskGuidelineLabel: 'Guía de aprendizaje: 1–2 % riesgo máx. por operación',
        toggles: {
          bos: 'BOS',
          choch: 'CHoCH',
          ob: 'Order Blocks',
          fvg: 'FVG',
          liquidity: 'Liquidez',
          setup: 'S/R y Plan',
        },
      },
      featuredJournal: {
        eyebrow: 'Tecnología de Trading Destacada',
        category: 'Tecnología de Trading y Seguimiento Operativo',
        title: "Michael's Trading Journal",
        description:
          'Una plataforma personal de diario de trading diseñada para organizar la actividad operativa, documentar decisiones, monitorear el desempeño y respaldar la mejora continua.',
        connectionNote:
          'El análisis técnico en XAUUSD y Forex se conecta directamente con este flujo de registro para MT5, documentando el criterio de cada operación, el riesgo planificado y la revisión posterior.',
        focusLabel: 'Enfoque Tecnológico',
        focusItems: [
          'Analítica de trading',
          'Seguimiento de operaciones',
          'Monitoreo del desempeño',
          'Registro estructurado de actividad',
        ],
        ctaLabel: 'Explore Trading Journal',
        previewBadge: 'Vista Ilustrativa de la Interfaz',
        previewUrl: 'https://trading-journal-kappa-six.vercel.app/',
        previewPortalLabel: 'MT5 TRADING PORTFOLIO',
        previewHeadline: 'PIP MINIMALIST',
        previewTagline: 'Your trades. Your data. Your journal.',
        previewActionLabel: 'Open Portfolio',
        previewAccessNote: 'Espacio personal autenticado de MT5',
        previewModules: [
          'Registro de Trades',
          'Notas de Decisión',
          'Parámetros de Riesgo',
          'Revisión de Sesión',
        ],
      },
      pillars: [
        {
          id: 'analysis',
          title: 'Análisis Técnico de Mercado',
          subtitle: 'Lectura de liquidez institucional, quiebres estructurales e ineficiencias',
          focusArea: 'Acción del Precio y SMC',
          points: [
            'Smart Money Concepts (SMC)',
            'Break of Structure (BOS)',
            'Change of Character (CHoCH)',
            'Order Blocks (OB)',
            'Fair Value Gaps (FVG)',
            'Identificación y barridos de liquidez',
            'Soportes y Resistencias',
            'Estructura de mercado y acción del precio',
          ],
        },
        {
          id: 'markets',
          title: 'Mercados Financieros',
          subtitle: 'Análisis enfocado en pares de divisas líquidos y metales preciosos',
          focusArea: 'Forex y Oro (XAUUSD)',
          points: [
            'Análisis del mercado Forex',
            'Operativa en Oro (XAUUSD)',
            'Comprensión de la volatilidad de mercado',
            'Sesiones de Londres y Nueva York',
            'Análisis multi-temporalidad',
          ],
        },
        {
          id: 'risk',
          title: 'Gestión del Riesgo',
          subtitle: 'Protección estructurada del capital y planificación objetiva',
          focusArea: 'Preservación de Capital',
          points: [
            'Análisis de riesgo-beneficio',
            'Tamaño de posición y cálculo de lotaje',
            'Evaluación de volatilidad basada en ATR',
            'Planificación de Stop-Loss y Take-Profit',
            'Preservación del capital',
            'Enfoque disciplinado de 1–2 % de riesgo por operación como pauta formativa, no resultado garantizado',
          ],
        },
        {
          id: 'technology',
          title: 'Tecnología de Trading',
          subtitle: 'Desarrollo de diarios operativos, métricas e indicadores experimentales',
          focusArea: 'Sistemas y Herramientas',
          points: [
            'MetaTrader 5 (MT5)',
            'Desarrollo de diario de trading',
            'Análisis y seguimiento operativo',
            'Experimentación con indicadores técnicos',
            'Desarrollo de herramientas propias incluyendo el concepto Michael SMC High-Probability Range Engine',
          ],
        },
      ],
    },
    projects: {
      sectionLabel: 'Trabajo Seleccionado',
      heading: 'Proyectos e Innovación',
      intro:
        'Una colección de proyectos que exploran la tecnología, la innovación en salud, los mercados financieros y la automatización inteligente.',
      exploreProjectLabel: 'Explorar proyecto',
      viewProjectBtn: 'Ver Detalles',
      liveWebsiteBtn: 'Sitio Web en Vivo',
      livePreviewLabel: 'Vista de la App',
      spatialConceptLabel: 'Concepto Espacial',
      modalProblemHeading: 'Problema Abordado',
      modalObjectivesHeading: 'Objetivos del Proyecto',
      modalFeaturesHeading: 'Características Clave',
      modalProcessHeading: 'Enfoque y Metodología',
      modalArchitectureHeading: 'Arquitectura del Sistema',
      modalAccomplishmentsHeading: 'Resultados Verificados',
      modalTechHeading: 'Tecnologías Relevantes',
      modalStatusHeading: 'Estado Actual del Proyecto',
      modalDiscussBtn: 'Conversar sobre este Proyecto',
      modalDiscussSubjectPrefix: 'Consulta de Proyecto:',
      items: [
        {
          id: 'trading-financial-markets',
          index: '01',
          title: 'Trading & Financial Markets',
          fullTitle:
            "Michael's Trading Journal (PIP MINIMALIST) y Análisis XAUUSD",
          tagline:
            'Diario operativo MT5 personal, gráfico ilustrativo en XAUUSD y gestión disciplinada del riesgo en Forex y Oro.',
          domain: 'Tecnología de Trading y Mercados Financieros',
          stage: 'Diario en Vivo · Estudio Ilustrativo XAUUSD',
          liveUrl: 'https://trading-journal-kappa-six.vercel.app/',
          image: '/src/assets/images/project_ai_automation_1795929490892.jpg',
          imageAlt:
            'Visualización ilustrativa de estructura de mercado XAUUSD e interfaz del diario de trading',
          summary:
            "Una visión integrada de mi práctica en Forex y Oro (XAUUSD) junto con Michael's Trading Journal (PIP MINIMALIST)—una plataforma MT5 diseñada para organizar la actividad operativa, documentar decisiones, monitorear el desempeño y respaldar la mejora continua.",
          problemStatement:
            'El análisis discrecional pierde consistencia cuando las entradas, la gestión del riesgo y las revisiones posteriores quedan dispersas.',
          objectives: [
            'Analizar Forex y Oro (XAUUSD) mediante Smart Money Concepts (BOS, CHoCH, Order Blocks, Fair Value Gaps, barridos de liquidez) y Soporte/Resistencia.',
            'Preservar el capital con dimensionamiento de lotes, lectura de volatilidad ATR y una guía de aprendizaje de 1–2 % de riesgo máx. por operación.',
            "Centralizar el registro y las notas operativas dentro de Michael's Trading Journal (PIP MINIMALIST) para MT5.",
          ],
          highlights: [
            {
              label: "Michael's Trading Journal",
              detail:
                'Aplicación web MT5 en producción que organiza la actividad operativa, criterios de entrada y revisión posterior.',
            },
            {
              label: 'XAUUSD y Estructura de Mercado',
              detail:
                'Enfoque multitemporal en sesiones de Londres y Nueva York leyendo barridos de liquidez y quiebres estructurales.',
            },
            {
              label: 'Gestión Disciplinada del Riesgo',
              detail:
                'Planificación de Stop Loss y Take Profit, cálculo de posición y guía de preservación de capital del 1–2 %.',
            },
            {
              label: 'Concepto Range Engine',
              detail:
                'Exploración continua de herramientas incluyendo el concepto Michael SMC High-Probability Range Engine.',
            },
          ],
          developmentProcess: [
            'Estudié XAUUSD y pares Forex principales en sesiones de Londres y Nueva York bajo análisis multitemporal.',
            'Estandaricé la planificación previa con niveles claros de entrada, Stop Loss, Take Profit y volatilidad ATR.',
            'Implementé PIP MINIMALIST (trading-journal-kappa-six.vercel.app) como diario privado autenticado para MT5.',
            'Conecté la revisión posterior directamente con la lectura estructural del gráfico.',
          ],
          architectureNotes: [
            'Interfaz web autenticada de diario MT5 (PIP MINIMALIST) desplegada en Vercel',
            'Visualización estructural ilustrativa XAUUSD H1 (CHoCH, BOS, OB, FVG, Liquidez y Plan)',
            'Concepto de herramienta analítica: Michael SMC High-Probability Range Engine',
          ],
          accomplishments: [
            "Despliegue en vivo de Michael's Trading Journal (PIP MINIMALIST) en trading-journal-kappa-six.vercel.app.",
            'Integración entre análisis técnico, disciplina de riesgo y tecnología propia de seguimiento operativo.',
            'Presentación educativa transparente sin métricas ni saldos inventados.',
          ],
          technologies: [
            'MetaTrader 5 (MT5)',
            'XAUUSD · Forex',
            'Smart Money Concepts',
            'Trading Analytics',
            'Risk Management',
            'Vercel',
          ],
        },
        {
          id: 'polypharm-ade',
          index: '02',
          title: 'Polypharm ADE',
          fullTitle:
            'Smart Clinical Support System for Preventing Adverse Drug Events Among Elderly Patients on Polypharmacy.',
          tagline:
            'Sistema Inteligente de Soporte Clínico para Prevenir Eventos Adversos por Medicamentos en Adultos Mayores con Polifarmacia.',
          domain: 'Soporte a la Decisión Clínica y Farmacoterapia Geriátrica',
          stage: 'Prototipo Clínico en Vivo',
          liveUrl: 'https://polypharm-ade.vercel.app/',
          image: '/src/assets/images/project_polypharm_ade_1795929490381.jpg',
          imageAlt:
            'Visualización científica 3D de lentes ópticas de cristal e instrumentos de equilibrio clínico',
          screenshot: '/assets/aistudio/Screenshot_2026_1129_090418_ea49bee7.jpg',
          screenshotAlt:
            'Vista móvil en vivo del sistema clínico Polypharm ADE',
          summary:
            'Un proyecto de apoyo a la decisión clínica enfocado en mejorar la seguridad de los medicamentos en adultos mayores mediante la evaluación del riesgo de polifarmacia, revisión geriátrica e inteligencia clínica.',
          problemStatement:
            'Los adultos mayores con múltiples prescripciones simultáneas enfrentan un mayor riesgo de eventos adversos prevenibles cuando las revisiones terapéuticas siguen siendo manuales.',
          objectives: [
            'Reducir los Eventos Adversos por Medicamentos (ADE) prevenibles en adultos mayores con esquemas complejos.',
            'Traducir las guías geriátricas AGS Beers Criteria y los criterios STOPP/START en flujos digitales de evaluación.',
            'Presentar alertas claras y opciones de deprescripción sin sustituir el criterio clínico profesional.',
          ],
          highlights: [
            {
              label: 'Soporte Clínico y Prevención de ADE',
              detail:
                'Flujos de revisión terapéutica para prevenir eventos adversos e identificar prescripciones potencialmente inapropiadas.',
            },
            {
              label: 'Criterios Beers y STOPP/START',
              detail:
                'Lógica clínica basada en los estándares internacionales AGS Beers Criteria y STOPP/START.',
            },
            {
              label: 'Seguridad Farmacológica Geriátrica',
              detail:
                'Enfocado en el riesgo de polifarmacia, detección de interacciones y claridad al deprescribir.',
            },
            {
              label: 'Inteligencia Clínica',
              detail:
                'Diseñado para fortalecer el juicio médico con razonamiento trazable y alertas estructuradas.',
            },
          ],
          developmentProcess: [
            'Revisamos principios de farmacología clínica geriátrica y estructuramos reglas Beers y STOPP/START.',
            'Separamos la validación farmacológica de la capa visual para mantener reglas auditables.',
            'Diseñamos una interfaz web instalable (PWA) optimizada para consultas rápidas.',
            'Publicamos un prototipo interactivo en Vercel para demostración y validación clínica.',
          ],
          architectureNotes: [
            'Motor de reglas farmacológicas alineado con Beers y STOPP/START',
            'Interfaz estructurada de registro terapéutico y alertas de eventos adversos',
            'Validación modular en backend separando la lógica clínica de la presentación',
          ],
          accomplishments: [
            'Despliegue de un prototipo clínico interactivo en polypharm-ade.vercel.app.',
            'Integración de ciencias farmacéuticas e ingeniería full-stack en una herramienta de seguridad geriátrica.',
            'Implementación de soporte PWA instalable y navegación optimizada para móvil y escritorio.',
          ],
          technologies: [
            'Clinical Pharmacy',
            'Beers Criteria',
            'STOPP/START',
            'Medication Safety',
            'Python',
            'FastAPI',
            'React',
            'Vercel',
          ],
        },
        {
          id: 'opportunity-bridge',
          index: '03',
          title: 'OpportunityBridge',
          tagline:
            'Una plataforma digital diseñada para conectar a las personas con oportunidades mediante una experiencia moderna y accesible.',
          domain: 'Arquitectura de Plataforma y Descubrimiento Global',
          stage: 'Aplicación Web Activa',
          liveUrl: 'https://theopportunitybridge.vercel.app/',
          image: '/src/assets/images/project_opportunity_bridge_1795929489180.jpg',
          imageAlt:
            'Visualización arquitectónica espacial de un puente de cristal translúcido que conecta plataformas iluminadas',
          screenshot: '/assets/aistudio/Screenshot_2026_1129_090317_0ddf86b1.jpg',
          screenshotAlt:
            'Interfaz móvil real de OpportunityBridge mostrando becas, empleos, subvenciones y aprendizaje',
          summary:
            'OpportunityBridge es una plataforma digital en vivo creada para reducir la fricción de búsqueda y conectar a las personas con becas, carreras, subvenciones, pasantías y rutas de aprendizaje mediante una experiencia web accesible.',
          problemStatement:
            'Becas, subvenciones y oportunidades profesionales valiosas se encuentran dispersas en portales fragmentados difíciles de recorrer en dispositivos móviles.',
          objectives: [
            'Centralizar becas, empleos, subvenciones, pasantías y formación en un único portal intuitivo.',
            'Eliminar el desorden visual con filtros rápidos por categoría y accesos claros.',
            'Ofrecer una ergonomía adaptable que permanezca legible en pantallas móviles con poco ancho de banda y en escritorio.',
          ],
          highlights: [
            {
              label: 'Concepto de Plataforma',
              detail:
                'Flujos de descubrimiento curados en torno a la claridad, la relevancia y el acceso sin fronteras.',
            },
            {
              label: 'Producto y UX',
              detail:
                'Patrones de interfaz accesibles en modo oscuro diseñados para una navegación fluida en móvil y escritorio.',
            },
            {
              label: 'Arquitectura Técnica y Datos',
              detail:
                'Capa de API modular combinada con esquema relacional PostgreSQL para consultas fiables.',
            },
            {
              label: 'Despliegue en Vivo',
              detail:
                'Desplegado en Vercel con diseño adaptable y categorización clara de oportunidades.',
            },
          ],
          developmentProcess: [
            'Mapeamos los principales obstáculos de búsqueda y definimos categorías claras (Becas, Carreras, Fondos, Aprendizaje).',
            'Diseñamos un lenguaje visual editorial de alto contraste con tipografía nítida y acciones directas.',
            'Construimos vistas modulares en React y TypeScript conectadas a contratos API tipados y PostgreSQL.',
            'Validamos el comportamiento mobile-first antes de desplegar en Vercel.',
          ],
          architectureNotes: [
            'Arquitectura frontend basada en componentes con React y TypeScript',
            'Modelado relacional estructurado en PostgreSQL',
            'Contratos API REST limpios desarrollados con Python y FastAPI',
          ],
          accomplishments: [
            'Lanzamiento de una aplicación web pública en producción disponible en theopportunitybridge.vercel.app.',
            'Unificación de becas, empleos internacionales, subvenciones, pasantías y rutas educativas en una sola plataforma.',
            'Implementación de diseños responsivos para móvil y escritorio con flujos de acceso claros.',
          ],
          technologies: [
            'TypeScript',
            'React',
            'Next.js',
            'Python',
            'FastAPI',
            'PostgreSQL',
            'Vercel',
          ],
        },
        {
          id: 'ai-automation-systems',
          index: '04',
          title: 'AI Automation',
          tagline:
            'Flujos inteligentes, sistemas impulsados por IA, aplicaciones agénticas y automatización de software—distinguiendo claramente lo implementado de la I+D.',
          domain: 'Automatización con IA y Sistemas Agénticos',
          stage: 'Flujos Implementados · Experimentos y Conceptos Futuros',
          image: '/src/assets/images/project_ai_automation_1795929490892.jpg',
          imageAlt:
            'Prismas de cristal esmerilado entrelazados con finas rutas de datos plateadas sobre piedra oscura',
          summary:
            'Ingeniería y exploración en automatización con IA, flujos inteligentes y software automatizado. Incluye integraciones implementadas como el streaming SSE con Gemini en servidor y validación de esquemas, diferenciadas claramente de experimentos agénticos en curso.',
          problemStatement:
            'La clasificación manual de información ralentiza los flujos de trabajo mientras las respuestas sin validar de los modelos no pueden integrarse directamente.',
          objectives: [
            'Implementado: Combinar modelos LLM con validación estricta de esquemas y control de tasas en el servidor.',
            'Experimentos en Curso: Prototipar enrutamiento de tareas en múltiples pasos y síntesis estructurada.',
            'Conceptos Futuros: Explorar aplicaciones agénticas con supervisión humana explícita.',
          ],
          highlights: [
            {
              label: 'Implementado: Sistemas con IA',
              detail:
                'Endpoint SSE en producción con Gemini, validación de origen, límites de velocidad y contexto verificado.',
            },
            {
              label: 'Implementado: Automatización de Software',
              detail:
                'Integraciones en TypeScript y Python/FastAPI bajo contratos estrictos con JSON Schema.',
            },
            {
              label: 'Experimento: Flujos Inteligentes',
              detail:
                'Prototipado de pipelines orientados a eventos para síntesis documental y extracción estructurada.',
            },
            {
              label: 'Concepto Futuro: Aplicaciones Agénticas',
              detail:
                'Arquitecturas exploratorias de agentes supervisados para investigación clínica y automatización.',
            },
          ],
          developmentProcess: [
            'Implementado: Contratos API deterministas y streaming en servidor entre interfaces React y Gemini.',
            'Implementado: Validación con JSON Schema y salvaguardas de seguridad.',
            'I+D en Curso: Pruebas de enrutamiento agéntico con puntos obligatorios de revisión humana.',
          ],
          architectureNotes: [
            'Implementado: Orquestación SSE de Gemini en servidor con contratos JSON Schema',
            'Implementado: Módulos componibles en Python, FastAPI y TypeScript',
            'En curso / Conceptual: Enrutamiento agéntico supervisado para automatización',
          ],
          accomplishments: [
            'Implementación en vivo del asistente IA en streaming mediante rutas de servidor seguras.',
            'Separación clara entre integraciones productivas verificables y conceptos agénticos experimentales.',
          ],
          technologies: [
            'LLM Integrations',
            'AI Workflows',
            'Python',
            'FastAPI',
            'TypeScript',
            'Software Automation',
          ],
        },
      ],
    },
    journey: {
      sectionLabel: 'Mi Trayectoria',
      heading:
        'Una evolución constante desde las ciencias clínicas hacia los sistemas inteligentes.',
      focusAreasLabel: 'Áreas de Enfoque',
      milestones: [
        {
          id: 'foundation',
          phase: 'Etapa 01',
          discipline: 'Ciencias Farmacéuticas',
          title: 'Base Clínica y Farmacológica',
          summary:
            'Sólida formación en farmacología, farmacia clínica, seguridad de medicamentos y metodologías de investigación basada en evidencia.',
          focusPoints: [
            'Farmacología',
            'Farmacia Clínica',
            'Investigación Farmacéutica',
          ],
        },
        {
          id: 'engineering',
          phase: 'Etapa 02',
          discipline: 'Ingeniería de Software',
          title: 'Arquitectura Web Full-Stack y Sistemas',
          summary:
            'Expansión hacia ingeniería frontend moderna, diseño de APIs backend, bases de datos relacionales y arquitectura web escalable.',
          focusPoints: [
            'Sistemas Frontend y UI',
            'APIs Backend',
            'Diseño de Bases de Datos',
          ],
        },
        {
          id: 'intelligence',
          phase: 'Etapa 03',
          discipline: 'Inteligencia Artificial',
          title: 'Sistemas de IA y Automatización Inteligente',
          summary:
            'Exploración de integraciones con LLM, automatización de flujos y sistemas centrados en personas para resolver problemas reales.',
          focusPoints: [
            'Integraciones LLM',
            'Automatización de Flujos',
            'Sistemas Basados en Datos',
          ],
        },
        {
          id: 'ventures',
          phase: 'Etapa 04',
          discipline: 'Innovación de Producto y Salud',
          title: 'OpportunityBridge y Polypharm ADE',
          summary:
            'Síntesis de tecnología y rigor clínico en iniciativas principales orientadas al acceso a oportunidades y seguridad farmacológica.',
          focusPoints: [
            'OpportunityBridge',
            'Polypharm ADE',
            'Soporte Clínico',
          ],
        },
        {
          id: 'horizon',
          phase: 'Etapa 05',
          discipline: 'Visión Futura',
          title: 'Impulsando Salud, IA y Potencial Humano',
          summary:
            'Continuar creando plataformas de impacto y sistemas de inteligencia clínica que unan diseño cuidado y utilidad real.',
          focusPoints: [
            'Innovación HealthTech',
            'Interfaces Espaciales',
            'Colaboración Científica',
          ],
        },
      ],
    },
    stack: {
      sectionLabel: 'Stack Tecnológico',
      heading: 'Lenguajes principales, frameworks y plataformas.',
      filters: [
        { id: 'All', label: 'Todo' },
        { id: 'Frontend', label: 'Frontend' },
        { id: 'Backend & Data', label: 'Backend y Datos' },
        { id: 'Systems & AI', label: 'Sistemas e IA' },
        { id: 'Delivery', label: 'Despliegue' },
      ],
      items: [
        { id: 'html5', name: 'HTML5', category: 'Frontend', role: 'Estructura Semántica' },
        { id: 'css3', name: 'CSS3', category: 'Frontend', role: 'Diseño Espacial y Movimiento' },
        { id: 'javascript', name: 'JavaScript', category: 'Frontend', role: 'Runtime Web Interactivo' },
        { id: 'typescript', name: 'TypeScript', category: 'Frontend', role: 'Ingeniería con Tipos Seguros' },
        { id: 'react', name: 'React', category: 'Frontend', role: 'Arquitectura de Componentes' },
        { id: 'nextjs', name: 'Next.js', category: 'Frontend', role: 'Framework Web Full-Stack' },
        { id: 'python', name: 'Python', category: 'Backend & Data', role: 'Lógica Backend y Clínica' },
        { id: 'fastapi', name: 'FastAPI', category: 'Backend & Data', role: 'APIs Tipadas de Alta Velocidad' },
        { id: 'postgresql', name: 'PostgreSQL', category: 'Backend & Data', role: 'Integridad Relacional' },
        { id: 'github', name: 'GitHub', category: 'Delivery', role: 'Control de Versiones' },
        { id: 'vercel', name: 'Vercel', category: 'Delivery', role: 'Despliegue Edge' },
        { id: 'ai-tools', name: 'Herramientas IA', category: 'Systems & AI', role: 'LLMs y Pipelines Inteligentes' },
      ],
    },
    codeShowcase: {
      sectionLabel: 'Arquitectura en Código',
      heading: 'Patrones de ingeniería entre sistemas clínicos e inteligencia aplicada.',
      subheading:
        'Módulos representativos en soporte clínico, descubrimiento global de oportunidades y orquestación de IA validada.',
      copyBtn: 'Copiar Código',
      copiedBtn: 'Copiado',
      activeLinePrefix: 'Líneas Activas',
      samples: [
        {
          id: 'polypharm-engine',
          filename: 'polypharm_ade.py',
          language: 'Python / FastAPI',
          domain: 'Farmacoterapia Geriátrica',
          code: `from dataclasses import dataclass
from typing import List

@dataclass(frozen=True)
class RegimenRisk:
    medication: str
    criterion: str
    severity: str
    recommendation: str

def evaluate_polypharmacy(medications: List[str], patient_age: int) -> List[RegimenRisk]:
    if patient_age < 65:
        return []

    flags: List[RegimenRisk] = []
    normalized = {drug.strip().lower() for drug in medications}

    if {"amitriptyline", "diphenhydramine"} & normalized:
        flags.append(RegimenRisk(
            medication="Anticholinergic Burden",
            criterion="AGS Beers 2023",
            severity="HIGH",
            recommendation="Evaluate safer non-anticholinergic alternative."
        ))

    if {"warfarin", "ibuprofen"}.issubset(normalized):
        flags.append(RegimenRisk(
            medication="Warfarin + NSAID",
            criterion="STOPP/START",
            severity="CRITICAL",
            recommendation="High GI bleeding risk; review analgesic regimen."
        ))
    return flags`,
          steps: [
            {
              id: 'typed-model',
              stepLabel: 'Paso 01',
              title: 'Esquema Clínico Inmutable',
              description:
                'Cada riesgo detectado devuelve un registro RegimenRisk inmutable y trazable con su guía de referencia.',
              startLine: 4,
              endLine: 9,
            },
            {
              id: 'geriatric-guard',
              stepLabel: 'Paso 02',
              title: 'Filtro Geriátrico y Normalización',
              description:
                'Evalúa cohortes mayores de 65 años y normaliza los nombres de fármacos antes de aplicar las reglas.',
              startLine: 11,
              endLine: 16,
            },
            {
              id: 'beers-check',
              stepLabel: 'Paso 03',
              title: 'Evaluación AGS Beers Criteria',
              description:
                'Detecta fármacos con alta carga anticolinérgica asociados a caídas, delirio y eventos adversos.',
              startLine: 18,
              endLine: 24,
            },
            {
              id: 'stopp-interaction',
              stepLabel: 'Paso 04',
              title: 'Detección de Interacciones STOPP/START',
              description:
                'Identifica combinaciones de alto riesgo como warfarina con AINEs junto a recomendaciones prácticas.',
              startLine: 26,
              endLine: 33,
            },
          ],
        },
        {
          id: 'opportunity-query',
          filename: 'opportunity_bridge.ts',
          language: 'TypeScript / React',
          domain: 'Motor de Descubrimiento',
          code: `export interface Opportunity {
  id: string;
  country: string;
  category: 'Scholarship' | 'Career' | 'Grant' | 'Internship';
  remoteEligible: boolean;
  deadlineIso: string;
}

export function matchGlobalPathways(
  items: Opportunity[],
  targetRegion: string,
  category?: Opportunity['category']
): Opportunity[] {
  const now = Date.now();
  return items
    .filter((item) => Date.parse(item.deadlineIso) > now)
    .filter((item) =>
      targetRegion === 'Global'
        ? true
        : item.country === targetRegion || item.remoteEligible
    )
    .filter((item) => (!category ? true : item.category === category))
    .sort((a, b) => Date.parse(a.deadlineIso) - Date.parse(b.deadlineIso));
}`,
          steps: [
            {
              id: 'opp-contract',
              stepLabel: 'Paso 01',
              title: 'Contrato Estricto de Oportunidades',
              description:
                'Define categorías tipadas, país de destino, elegibilidad remota y fechas límite en formato ISO.',
              startLine: 1,
              endLine: 7,
            },
            {
              id: 'deadline-filter',
              stepLabel: 'Paso 02',
              title: 'Filtrado de Convocatorias Vigentes',
              description:
                'Descarta automáticamente convocatorias cerradas para mostrar solo oportunidades activas.',
              startLine: 14,
              endLine: 16,
            },
            {
              id: 'region-bridge',
              stepLabel: 'Paso 03',
              title: 'Conexión de Kenia al Mundo',
              description:
                'Conecta postulantes de Kenia y del mundo con roles locales y oportunidades remotas globales.',
              startLine: 17,
              endLine: 21,
            },
            {
              id: 'chrono-sort',
              stepLabel: 'Paso 04',
              title: 'Orden por Urgencia de Cierre',
              description:
                'Ordena los resultados según el cierre más cercano para priorizar postulaciones oportunas.',
              startLine: 22,
              endLine: 24,
            },
          ],
        },
        {
          id: 'ai-orchestrator',
          filename: 'clinical_ai_pipeline.ts',
          language: 'TypeScript / Sistemas IA',
          domain: 'IA Validada por Esquema',
          code: `export interface SynthesisPacket {
  summary: string;
  riskSignals: string[];
  requiresClinicianSignoff: boolean;
}

export async function runGuardedSynthesis(
  rawClinicalNotes: string
): Promise<SynthesisPacket> {
  const sanitized = rawClinicalNotes.trim().slice(0, 4000);
  const structured = await invokeStructuredModel(sanitized);

  if (!Array.isArray(structured.riskSignals)) {
    throw new Error('Schema contract violation: riskSignals missing');
  }

  return {
    summary: structured.summary,
    riskSignals: structured.riskSignals,
    requiresClinicianSignoff: true,
  };
}`,
          steps: [
            {
              id: 'packet-type',
              stepLabel: 'Paso 01',
              title: 'Validación Humana Obligatoria',
              description:
                'Exige confirmación explícita de un profesional clínico en cada síntesis asistida por IA.',
              startLine: 1,
              endLine: 5,
            },
            {
              id: 'input-bounds',
              stepLabel: 'Paso 02',
              title: 'Límites Deterministas de Entrada',
              description:
                'Limpia y acota la longitud de las notas antes de invocar el modelo.',
              startLine: 7,
              endLine: 11,
            },
            {
              id: 'schema-assert',
              stepLabel: 'Paso 03',
              title: 'Validación de Esquema en Ejecución',
              description:
                'Rechaza de inmediato salidas mal formadas antes de llegar a la interfaz.',
              startLine: 13,
              endLine: 15,
            },
            {
              id: 'safe-handoff',
              stepLabel: 'Paso 04',
              title: 'Entrega Clínica Auditable',
              description:
                'Devuelve señales verificadas con supervisión humana garantizada por diseño.',
              startLine: 17,
              endLine: 22,
            },
          ],
        },
      ],
    },
    beyond: {
      marqueeText:
        'tecnología | ciencias clínicas | inteligencia artificial | arquitectura espacial | potencial humano',
      sectionLabel: 'Más Allá del Código',
      heading: 'Curiosidad intelectual, oficio creativo e investigación continua.',
      photoCaptionTag: 'Perspectiva: Forma y Función',
      photoQuote:
        '«El software bien diseñado comparte la permanencia serena de la buena arquitectura.»',
      studioLabel: 'Dirección Creativa',
      studioTitle: 'Profundidad Intencional, Luz Precisa',
      studioTag: 'Filosofía de Estudio',
      galleryDisclaimer:
        'Estudios visuales conceptuales sobre arquitectura, ciencia, geografía y luz espacial.',
      gallery: [
        {
          id: 'kenya-horizons',
          video: '/assets/videos/kenya_horizons.mp4',
          image: '/src/assets/images/kenya_nairobi_horizon_1795935344137.jpg',
          imageAlt: 'Horizonte crepuscular de Nairobi representando a Kenia y la perspectiva global',
          theme: 'Kenia y Horizontes',
          caption: 'Raíces en África Oriental impulsando ambición técnica global.',
        },
        {
          id: 'spatial-architecture',
          video: '/assets/videos/spatial_architecture.mp4',
          image: '/src/assets/images/beyond_the_code_editorial_1795929491064.jpg',
          imageAlt: 'Pabellón arquitectónico oscuro de piedra y cristal con iluminación borgoña',
          theme: 'Arquitectura y Diseño',
          caption: 'Proporción, superficies táctiles y serenidad espacial.',
        },
        {
          id: 'scientific-inquiry',
          video: '/assets/videos/scientific_research.mp4',
          image: '/src/assets/images/project_polypharm_ade_1795929490381.jpg',
          imageAlt: 'Lentes ópticas de cristal e instrumentos de equilibrio clínico',
          theme: 'Investigación Científica',
          caption: 'Rigor farmacológico guiando la precisión del software.',
        },
        {
          id: 'creative-light',
          video: '/assets/videos/spatial_creativity.mp4',
          image: '/src/assets/images/spatial_environment_backdrop_1795929492397.jpg',
          imageAlt: 'Cáusticas de luz borgoña y violeta sutil sobre pizarra oscura',
          theme: 'Creatividad Espacial',
          caption: 'Luz controlada, atmósfera serena y profundidad material.',
        },
      ],
      notes: [
        {
          id: 'inquiry',
          title: 'Curiosidad desde Primeros Principios',
          discipline: 'Mentalidad Investigadora',
          excerpt:
            'Hacer preguntas profundas entre disciplinas, ya sea analizando interacciones farmacológicas o diseñando sistemas limpios.',
        },
        {
          id: 'architecture',
          title: 'Oficio Espacial y Visual',
          discipline: 'Sensibilidad de Diseño',
          excerpt:
            'Estudiar proporciones arquitectónicas, iluminación e interfaces vítreas para hacer que herramientas complejas resulten serenas.',
        },
        {
          id: 'growth',
          title: 'Síntesis Continua',
          discipline: 'Potencial Humano',
          excerpt:
            'Asumir cada proyecto como una práctica disciplinada de estudio que une rigor científico, exploración creativa e iteración constante.',
        },
      ],
    },
    contact: {
      sectionLabel: 'Contacto',
      heading:
        '¿Tienes una idea que vale la pena construir? Creemos algo con impacto.',
      intro:
        'Abierto a conversar sobre ingeniería de software, soporte a la decisión clínica, sistemas de IA y colaboraciones con propósito.',
      phoneLabel: 'Teléfono / Línea Directa',
      callBtn: 'Llamar Ahora',
      emailLabel: 'Correo Directo',
      copyBtn: 'Copiar Dirección',
      copiedBtn: 'Copiado',
      openMailBtn: 'Abrir Correo',
      instagramLabel: 'Instagram',
      whatsappLabel: 'WhatsApp',
      githubLabel: 'GitHub',
      form: {
        nameLabel: 'Nombre Completo',
        namePlaceholder: 'Tu nombre',
        emailLabel: 'Correo Electrónico',
        emailPlaceholder: 'tu@ejemplo.com',
        subjectLabel: 'Asunto',
        subjectPlaceholder: 'Proyecto, colaboración o investigación',
        messageLabel: 'Mensaje',
        messagePlaceholder:
          'Comparte brevemente lo que estás construyendo o explorando...',
        validationHint: 'Envío validado en servidor',
        submitBtn: 'Enviar Mensaje',
        submittingBtn: 'Enviando...',
        errName: 'Por favor ingresa tu nombre completo.',
        errEmail: 'Por favor ingresa un correo electrónico válido.',
        errSubject: 'Por favor ingresa un asunto breve.',
        errMessage: 'Por favor escribe un mensaje breve (mínimo 10 caracteres).',
        errSummary: 'Por favor revisa los campos resaltados antes de enviar.',
        errNetwork: 'Error de red al enviar. Escribe directamente a michaelmuriuki707@gmail.com.',
        successFallback: 'Gracias. Tu mensaje ha sido recibido.',
      },
    },
    landing: {
      navLinks: [
        { label: 'Sobre mí', sectionId: 'about' },
        { label: 'Proyectos', sectionId: 'projects' },
        { label: 'Contacto', sectionId: 'contact' },
      ],
      enterNavCta: 'Portafolio',
      eyebrow: 'Bienvenido desde Nairobi, Kenia',
      headline: 'Construyendo Ideas. Diseñando Posibilidades. Creando Impacto.',
      supportingText:
        'Un profesional multidisciplinario que explora la intersección entre tecnología, inteligencia artificial, ciencias farmacéuticas e innovación.',
      primaryCta: 'ENTRAR AL PORTAFOLIO',
      secondaryCta: 'EXPLORAR MI TRABAJO',
      visualTitle: 'Identidad Espacial Global',
      visualCaption:
        'Origen en Nairobi conectado con centros globales de tecnología e investigación clínica',
      pillars: [
        'Tecnología',
        'Inteligencia Artificial',
        'Ciencias Farmacéuticas',
        'Innovación',
      ],
      footerNote: 'Identidad Digital y Portafolio Multidisciplinario',
      rightsReserved: 'Todos los derechos reservados.',
    },
    footer: {
      tagline: 'Construyendo Ideas. Diseñando Posibilidades. Creando Impacto.',
      rightsReserved: 'Todos los derechos reservados.',
    },
  },
};
