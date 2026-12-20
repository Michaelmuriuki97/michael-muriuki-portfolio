import { LocalizedPortfolioContent } from '../portfolioTypes';

export const EN_PORTFOLIO_CONTENT: LocalizedPortfolioContent = {
  navItems: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'expertise', label: 'Expertise' },
    { id: 'trading', label: 'Trading' },
    { id: 'projects', label: 'Projects' },
    { id: 'journey', label: 'Journey' },
    { id: 'development', label: 'Learning' },
    { id: 'insights', label: 'Insights' },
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
      'Alongside software engineering and clinical sciences, I actively study and engage with global financial markets, focusing on Forex pairs and Gold (XAUUSD). My approach centers on reading price structure objectively, preserving capital through measured position sizing and building custom analytical tools to refine discipline over time.',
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
        'Chart analysis only tells half the story. Moving from XAUUSD and Forex structure study into a dedicated MT5 journaling workflow helps capture the exact rationale, risk plan and execution context behind each setup for disciplined post-trade review.',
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
    heading: 'Selected Projects',
    intro:
      'A collection of projects exploring technology, healthcare innovation, financial markets and intelligent automation.',
    exploreProjectLabel: 'View project',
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
        image: '/assets/photos/trading-workstation.jpg',
        imageAlt:
          'Frankfurt Stock Exchange trading floor with circular multi-monitor workstations and live market chart boards',
        summary:
          "An integrated view of my practical engagement with Forex and Gold (XAUUSD) alongside Michael's Trading Journal (PIP MINIMALIST)—a dedicated MT5 platform built to organize trading activity, document trade decisions, monitor performance and support continuous improvement.",
        problemStatement:
          'Discretionary market analysis loses consistency when entries, risk parameters and post-trade reflections stay scattered across unlinked screenshots instead of a structured review workflow.',
        objectives: [
          'Analyze Forex and Gold (XAUUSD) objectively through Smart Money Concepts (BOS, CHoCH, Order Blocks, Fair Value Gaps, Liquidity sweeps) and Support/Resistance.',
          'Protect capital with disciplined position sizing, ATR-based volatility assessment and a 1–2% max risk per trade learning guideline.',
          "Centralize trade logging, decision notes and structured record keeping inside Michael's Trading Journal (PIP MINIMALIST) for MT5.",
        ],
        highlights: [
          {
            label: "Michael's Trading Journal",
            detail:
              'Live MT5 trading portfolio web app organizing trading activity, decision rationale and structured post-trade evaluation.',
          },
          {
            label: 'XAUUSD & Market Structure',
            detail:
              'Multi-timeframe London and New York session focus reading liquidity sweeps, structural shifts and risk-to-reward setups.',
          },
          {
            label: 'Disciplined Risk Framework',
            detail:
              'Lot-size planning, stop-loss/take-profit mapping and a 1–2% risk-per-trade capital preservation guideline.',
          },
          {
            label: 'Custom Range Engine Concept',
            detail:
              'Ongoing tooling exploration including the Michael SMC High-Probability Range Engine concept and indicator experiments.',
          },
        ],
        developmentProcess: [
          'Studied XAUUSD and major Forex pairs across London and New York liquidity windows using multi-timeframe structure.',
          'Standardized pre-trade planning around defined entry, stop-loss, take-profit and ATR volatility context.',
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
          'Unified technical analysis education, risk-management discipline and custom trade-tracking technology.',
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
        image: '/assets/photos/pharma-research-lab.jpg',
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
        image: '/assets/photos/university-library.jpg',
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
        image: '/assets/photos/software-workspace.jpg',
        imageAlt:
          'Interlocking translucent frosted glass prisms with fine silver data pathways on dark stone',
        summary:
          'Focused engineering and exploration in AI automation, intelligent workflows and software automation. Implemented work includes live server-side Gemini streaming assistants and schema-validated API orchestration, distinctly separated from ongoing agentic experiments and future domain concepts.',
        problemStatement:
          'Unstructured manual information triage slows down domain workflows while raw unvalidated model outputs cannot be trusted directly inside sensitive applications.',
        objectives: [
          'Implemented: Pair probabilistic LLM reasoning with deterministic schema validation, rate limiting and server-side API boundaries.',
          'Ongoing Experiments: Prototype multi-step intelligent workflows for knowledge synthesis, task routing and structured data extraction.',
          'Future Concepts: Explore domain-bound agentic applications with explicit human-in-the-loop verification checkpoints.',
        ],
        highlights: [
          {
            label: 'Implemented: AI-Powered Systems',
            detail:
              'Production-ready Gemini SSE streaming endpoint with origin checks, sliding-window rate limits and grounded context.',
          },
          {
            label: 'Implemented: Software Automation',
            detail:
              'TypeScript and Python/FastAPI service integrations enforcing strict JSON-schema input and output contracts.',
          },
          {
            label: 'Ongoing Experiment: Intelligent Workflows',
            detail:
              'Active prototyping of event-driven triage, document synthesis and structured pipeline orchestration.',
          },
          {
            label: 'Future Concept: Agentic Applications',
            detail:
              'Exploratory architectures for supervised multi-step agents supporting clinical research and workflow automation.',
          },
        ],
        developmentProcess: [
          'Implemented: Built deterministic API contracts and server-side streaming handlers bridging React interfaces and LLM models.',
          'Implemented: Added strict schema validation, fallback model handling and origin/rate-limit guardrails.',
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
        image: '/assets/photos/nairobi-skyline.jpg',
        imageAlt: 'Twilight horizon of Nairobi representing Kenyan innovation and perspective',
        theme: 'Kenya & Horizons',
        caption: 'East African rootedness framing global technical ambition.',
      },
      {
        id: 'spatial-architecture',
        image: '/assets/photos/modern-architecture.jpg',
        imageAlt: 'Minimalist white architectural interior with sweeping curved lines and glass railings',
        theme: 'Architecture & Design',
        caption: 'Proportion, tactile surfaces and quiet spatial restraint.',
      },
      {
        id: 'scientific-inquiry',
        image: '/assets/photos/pharma-research-lab.jpg',
        imageAlt: 'Pharmacist arranging pharmaceutical capsules in a clinical laboratory',
        theme: 'Scientific Research',
        caption: 'Methodical pharmacology discipline informing software precision.',
      },
      {
        id: 'creative-light',
        image: '/assets/photos/beyond-curiosity.jpg',
        imageAlt: 'Warm sunlit wooden study desk with hands writing in an open journal beside books, glasses, coffee, tablet and laptop',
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
    copyPhoneBtn: 'Copy Number',
    copiedBtn: 'Copied',
    openMailBtn: 'Open Mail App',
    instagramLabel: 'Instagram',
    whatsappLabel: 'WhatsApp',
    githubLabel: 'GitHub',
    prefill: {
      eyebrow: 'Ready to Send',
      description:
        'Your request subject and message are prepared below. Send directly by email or WhatsApp, or copy the message.',
      emailBtn: 'Send via Email',
      whatsappBtn: 'Send via WhatsApp',
      copyMessageBtn: 'Copy Message',
      copiedMessageBtn: 'Message Copied',
      dismissLabel: 'Dismiss prepared request',
      cvBody:
        'Hello Michael,\n\nI would like to request a copy of your latest CV / résumé.\n\nBest regards,',
      defaultBodyPrefix: 'Hello Michael,\n\nI am reaching out regarding:',
    },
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
  development: {
    sectionLabel: 'Credentials & Growth',
    heading: 'Professional Development',
    subtitle:
      'Continuous learning, professional growth and the pursuit of deeper expertise.',
    filterAriaLabel: 'Filter professional development entries',
    allLabel: 'All',
    statusCompleted: 'Completed',
    statusInProgress: 'In Progress',
    datePending: 'Date pending',
    placeholderTag: 'Pending verification',
    verificationNote:
      'Entries below are structured placeholders reserved for verified credentials. No unverified qualifications, dates, or certificates are listed.',
    viewCertificateBtn: 'View Certificate',
    categories: {
      academic: 'Academic Qualifications',
      certifications: 'Professional Certifications',
      training: 'Technical Training',
      ongoing: 'Ongoing Learning',
    },
  },
  insights: {
    sectionLabel: 'Writing & Research',
    heading: 'Insights & Technical Writing',
    subtitle:
      'Exploring ideas, sharing knowledge and documenting the process of building meaningful solutions.',
    filterAriaLabel: 'Filter articles by category',
    allLabel: 'All',
    searchLabel: 'Search articles',
    searchPlaceholder: 'Search topics...',
    clearSearchLabel: 'Clear search',
    clearFiltersBtn: 'Clear filters',
    emptyState: 'No articles or drafts match your current filter.',
    draftNotice:
      'Current entries are planned draft outlines awaiting full writing and review before publication.',
    draftDateLabel: 'Draft — date TBD',
    statusDraft: 'Draft',
    statusPublished: 'Published',
    readTimeSuffix: 'min read',
    readDraftBtn: 'Read Outline',
    readArticleBtn: 'Read Article',
    backToListBtn: 'Back to Articles',
    closeReaderLabel: 'Close article reader',
    referencesHeading: 'References & Further Reading',
    categories: {
      ai: 'AI & Emerging Tech',
      architecture: 'Software & Architecture',
      automation: 'Automation & Workflows',
      healthtech: 'Pharma & Digital Health',
      entrepreneurship: 'Tech Entrepreneurship',
      projects: 'Project Lessons',
      research: 'Research & Growth',
    },
  },
  footer: {
    tagline: 'Building Ideas. Engineering Possibilities. Creating Impact.',
    rightsReserved: 'All rights reserved.',
  },
};
