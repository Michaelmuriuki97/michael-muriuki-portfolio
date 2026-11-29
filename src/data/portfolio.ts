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
  email: 'michaelmuriuki707@gmail.com',
  instagramHandle: '_the._michaels',
  instagramUrl: 'https://www.instagram.com/_the._michaels/?next=%2Fusers%2Fself',
  linkedinUrl: 'https://www.linkedin.com/in/michaelmuriuki',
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
    globeHint: string;
    globeResetKenyaBtn: string;
    kenyaRegionTag: string;
    kenyaTitle: string;
    kenyaLocation: string;
    kenyaCaption: string;
    scrollLabel: string;
    pillars: { label: string; value: string }[];
  };
  discoverFilm: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    playLabel: string;
    captionLabel: string;
    durationLabel: string;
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
    cvPendingNote: string;
    cvPrefillSubject: string;
  };
  expertise: {
    sectionLabel: string;
    heading: string;
    allLabel: string;
    categories: ExpertiseCategory[];
  };
  projects: {
    sectionLabel: string;
    heading: string;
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
    scrollCue: string;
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
    linkedinLabel: string;
    githubLabel: string;
    linksLaterNote: string;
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
    visualHint: string;
    pillars: string[];
    footerNote: string;
    rightsReserved: string;
  };
  footer: {
    tagline: string;
    backToTop: string;
    rightsReserved: string;
  };
}

export const PORTFOLIO_CONTENT: Record<Language, LocalizedPortfolioContent> = {
  en: {
    navItems: [
      { id: 'home', label: 'Home' },
      { id: 'about', label: 'About' },
      { id: 'expertise', label: 'Expertise' },
      { id: 'projects', label: 'Projects' },
      { id: 'journey', label: 'Journey' },
      { id: 'contact', label: 'Contact' },
    ],
    navCta: 'Collaborate',
    hero: {
      kicker: 'Personal Portfolio · Digital Identity',
      headline: 'Building Ideas. Engineering Possibilities. Creating Impact.',
      subheadline:
        'Exploring the intersection of technology, healthcare, artificial intelligence, innovation and human potential.',
      primaryCta: 'Explore Portfolio',
      secondaryCta: 'Contact Michael',
      stageLabel: 'Global Opportunities · 20 Hubs',
      stageAction: 'Focus Kenya',
      globeHint: 'Drag to rotate · Click any hub',
      globeResetKenyaBtn: 'Center Kenya',
      kenyaRegionTag: 'Origin & Home Base · East Africa',
      kenyaTitle: 'Kenya',
      kenyaLocation: 'Nairobi · 1.29° S, 36.82° E',
      kenyaCaption: 'Rooted in Kenya — connecting local talent and clinical innovation with global opportunities.',
      scrollLabel: 'Scroll to explore',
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
      durationLabel: '01:30 · 1080p',
      videoAriaLabel: 'Discover My Journey — Michael Muriuki Portfolio Film',
      errorFallback: 'Unable to stream inline right now. You can open the film directly below.',
      openDirectLabel: 'Watch Film Directly',
    },
    about: {
      sectionLabel: '01. About Michael Muriuki',
      heading:
        'A multidisciplinary practice bridging code, intelligence and clinical care.',
      scopeTag: 'Technology · AI · Pharmaceutical Sciences',
      paragraphs: [
        'Michael Muriuki works across software engineering, artificial intelligence and pharmaceutical sciences—bringing analytical precision from clinical healthcare together with modern product architecture.',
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
      portraitCaptionRole: 'Pharmaceutical Sciences · Software & AI',
      cvDownloadBtn: 'Download CV (PDF)',
      cvRequestBtn: 'Request CV',
      cvPendingNote: 'Direct PDF download activates once the CV file is attached.',
      cvPrefillSubject: 'CV Request — Michael Muriuki',
    },
    expertise: {
      sectionLabel: '02. Expertise & Capabilities',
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
    projects: {
      sectionLabel: '03. Featured Projects',
      heading:
        'Live software products and clinical intelligence platforms.',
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
      modalDiscussSubjectPrefix: 'Project Inquiry —',
      items: [
        {
          id: 'opportunity-bridge',
          index: '01',
          title: 'OpportunityBridge',
          tagline:
            'A digital opportunity platform designed to connect people with opportunities through an accessible and modern digital experience.',
          domain: 'Platform Architecture · Global Discovery',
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
          id: 'polypharm-ade',
          index: '02',
          title: 'Polypharm ADE',
          fullTitle:
            'Smart Clinical Support System for Preventing Adverse Drug Events Among Elderly Patients on Polypharmacy.',
          tagline:
            'Smart Clinical Support System for Preventing Adverse Drug Events Among Elderly Patients on Polypharmacy.',
          domain: 'Clinical Decision Support · Geriatric Pharmacotherapy',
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
            'Translate established geriatric pharmacotherapy guidelines—AGS Beers Criteria and STOPP/START criteria—into structured digital screening workflows.',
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
          id: 'ai-automation-systems',
          index: '03',
          title: 'AI & Automation Systems',
          tagline:
            'Applied intelligent workflows, LLM integrations and data-driven software experiments.',
          domain: 'Artificial Intelligence · Workflow Engineering',
          stage: 'Ongoing R&D & Prototyping',
          image: '/src/assets/images/project_ai_automation_1795929490892.jpg',
          imageAlt:
            'Interlocking translucent frosted glass prisms with fine silver data pathways on dark stone',
          summary:
            'A growing suite of applied experiments focused on connecting large language models, deterministic APIs and structured databases into dependable automation systems that eliminate repetitive operational friction.',
          problemStatement:
            'Unstructured manual information triage slows down domain workflows while raw unvalidated model outputs cannot be trusted directly inside sensitive applications.',
          objectives: [
            'Combine probabilistic LLM reasoning with deterministic schema validation so outputs remain reliable in production workflows.',
            'Automate multi-step synthesis, routing and structured data extraction while preserving human-in-the-loop oversight.',
            'Build reusable Python and TypeScript integration modules adaptable across healthcare and digital product domains.',
          ],
          highlights: [
            {
              label: 'Intelligent Automation',
              detail:
                'Event-driven pipelines pairing LLM reasoning steps with deterministic validation and schema enforcement.',
            },
            {
              label: 'AI-Powered Workflows',
              detail:
                'Task routing, document synthesis and structured knowledge extraction tailored to domain constraints.',
            },
            {
              label: 'Software Integrations',
              detail:
                'Reliable API orchestration connecting web interfaces, backend services and external data sources.',
            },
            {
              label: 'Data-Driven Systems',
              detail:
                'Observable, maintainable pipelines engineered for predictable behavior and clean human oversight.',
            },
          ],
          developmentProcess: [
            'Identified repetitive triage and synthesis bottlenecks suitable for structured AI assistance.',
            'Defined strict JSON-schema input/output contracts around model calls to prevent malformed downstream state.',
            'Integrated FastAPI orchestration endpoints with React review interfaces for explicit human approval.',
          ],
          architectureNotes: [
            'Structured prompt contracts and JSON-schema validated outputs',
            'Composable Python & TypeScript service integrations',
            'Human-in-the-loop review checkpoints for sensitive workflows',
          ],
          accomplishments: [
            'Established reusable architectural patterns for safe, schema-verified LLM workflow orchestration.',
            'Created composable integration blueprints bridging typed web frontends and Python automation services.',
          ],
          technologies: [
            'LLM Integrations',
            'Python',
            'TypeScript',
            'FastAPI',
            'Workflow Automation',
          ],
        },
      ],
    },
    journey: {
      sectionLabel: '04. My Journey',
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
      sectionLabel: '05. Technology Stack',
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
      sectionLabel: '06. Architecture in Code',
      heading: 'Engineering patterns revealed as you scroll.',
      subheading:
        'Representative modules across clinical decision support, global opportunity discovery and schema-safe AI orchestration.',
      scrollCue: 'Scroll through steps to highlight execution lines',
      copyBtn: 'Copy Snippet',
      copiedBtn: 'Copied',
      activeLinePrefix: 'Active Lines',
      samples: [
        {
          id: 'polypharm-engine',
          filename: 'polypharm_ade.py',
          language: 'Python · FastAPI',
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
          language: 'TypeScript · React',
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
          language: 'TypeScript · AI Systems',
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
        'technology · clinical sciences · artificial intelligence · spatial architecture · human potential ·',
      sectionLabel: '07. Beyond the Code',
      heading: 'Intellectual curiosity, creative craft and continuous inquiry.',
      photoCaptionTag: 'Perspective · Form & Function',
      photoQuote:
        '“Thoughtful software shares the quiet permanence of good architecture.”',
      studioLabel: 'Creative Direction',
      studioTitle: 'Intentional Depth · Precision Light',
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
            'Asking deeper questions across disciplines—whether studying drug-drug interactions in older adults or designing clean system boundaries.',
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
            'Treating every project as a disciplined studio practice—combining scientific rigor, creative exploration and steady iteration.',
        },
      ],
    },
    contact: {
      sectionLabel: '08. Contact',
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
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      linksLaterNote: 'External LinkedIn URL can be updated anytime.',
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
      eyebrow: 'Welcome · Nairobi, Kenya',
      headline: 'Building Ideas. Engineering Possibilities. Creating Impact.',
      supportingText:
        'A multidisciplinary professional exploring the intersection of technology, artificial intelligence, pharmaceutical sciences and innovation.',
      primaryCta: 'ENTER PORTFOLIO',
      secondaryCta: 'EXPLORE MY WORK',
      visualTitle: 'Global Spatial Identity',
      visualCaption:
        'Nairobi origin connected to global technology and clinical research hubs',
      visualHint: 'Drag to orbit',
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
      backToTop: 'Back to top',
      rightsReserved: 'All rights reserved.',
    },
  },
  sw: {
    navItems: [
      { id: 'home', label: 'Mwanzo' },
      { id: 'about', label: 'Kuhusu' },
      { id: 'expertise', label: 'Utaalamu' },
      { id: 'projects', label: 'Miradi' },
      { id: 'journey', label: 'Safari' },
      { id: 'contact', label: 'Wasiliana' },
    ],
    navCta: 'Shirikiana',
    hero: {
      kicker: 'Wasifu Binafsi · Utambulisho wa Kidijitali',
      headline: 'Kujenga Mawazo. Kuunda Uwezekano. Kuleta Matokeo.',
      subheadline:
        'Kuchunguza makutano ya teknolojia, afya, akili bandia, ubunifu na uwezo wa binadamu.',
      primaryCta: 'Tazama Miradi',
      secondaryCta: 'Wasiliana na Michael',
      stageLabel: 'Fursa za Kimataifa · Vituo 20',
      stageAction: 'Lenga Kenya',
      globeHint: 'Buruta kuzungusha · Gusa nchi',
      globeResetKenyaBtn: 'Onyesha Kenya',
      kenyaRegionTag: 'Asili na Makazi · Afrika Mashariki',
      kenyaTitle: 'Kenya',
      kenyaLocation: 'Nairobi · 1.29° S, 36.82° E',
      kenyaCaption: 'Kutoka Kenya — kuunganisha vipaji na ubunifu wa kliniki na fursa za kimataifa.',
      scrollLabel: 'Sogeza chini kuchunguza',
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
      durationLabel: '01:30 · 1080p',
      videoAriaLabel: 'Gundua Safari Yangu — Filamu ya Wasifu wa Michael Muriuki',
      errorFallback: 'Imeshindikana kucheza video moja kwa moja hapa. Fungua kiungo hapa chini.',
      openDirectLabel: 'Tazama Filamu Moja kwa Moja',
    },
    about: {
      sectionLabel: '01. Kuhusu Michael Muriuki',
      heading:
        'Utaalamu mtambuka unaounganisha programu, akili bandia na huduma ya kitabibu.',
      scopeTag: 'Teknolojia · AI · Sayansi ya Famasia',
      paragraphs: [
        'Michael Muriuki anafanya kazi katika makutano ya uhandisi wa programu, akili bandia na sayansi ya famasia—akiunganisha umakini wa kisayansi wa afya ya kliniki na usanifu wa kisasa wa bidhaa za kidijitali.',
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
      portraitCaptionRole: 'Sayansi ya Famasia · Programu na AI',
      cvDownloadBtn: 'Pakua Wasifu (CV)',
      cvRequestBtn: 'Omba Wasifu (CV)',
      cvPendingNote: 'Upakuaji wa PDF utawashwa mara tu faili ya CV itakapowekwa.',
      cvPrefillSubject: 'Ombi la Wasifu (CV) — Michael Muriuki',
    },
    expertise: {
      sectionLabel: '02. Utaalamu na Uwezo',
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
    projects: {
      sectionLabel: '03. Miradi Teule',
      heading:
        'Bidhaa halisi za programu na mifumo ya akili ya kitabibu.',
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
      modalDiscussSubjectPrefix: 'Swali la Mradi —',
      items: [
        {
          id: 'opportunity-bridge',
          index: '01',
          title: 'OpportunityBridge',
          tagline:
            'Jukwaa la kidijitali linalowaunganisha watu na fursa kupitia uzoefu wa kisasa na rahisi kufikiwa.',
          domain: 'Usanifu wa Jukwaa · Ugunduzi wa Fursa',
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
          id: 'polypharm-ade',
          index: '02',
          title: 'Polypharm ADE',
          fullTitle:
            'Smart Clinical Support System for Preventing Adverse Drug Events Among Elderly Patients on Polypharmacy.',
          tagline:
            'Mfumo Janja wa Usaidizi wa Kitabibu wa Kuzuia Madhara ya Dawa kwa Wazee Wanaotumia Dawa Nyingi.',
          domain: 'Usaidizi wa Maamuzi ya Kitabibu · Tiba ya Wazee',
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
          id: 'ai-automation-systems',
          index: '03',
          title: 'Mifumo ya AI na Uotomatishaji',
          tagline:
            'Mtiririko wa kazi janja, uunganishaji wa LLM na majaribio ya mifumo inayotumia data.',
          domain: 'Akili Bandia · Uhandisi wa Kazi',
          stage: 'Utafiti na Majaribio Endelevu',
          image: '/src/assets/images/project_ai_automation_1795929490892.jpg',
          imageAlt:
            'Prizimu za kioo zilizounganishwa na njia nyembamba za data za fedha juu ya jiwe jeusi',
          summary:
            'Mfululizo wa majaribio na mifumo inayounganisha miundo mikubwa ya lugha (LLMs), API thabiti na hifadhidata ili kuondoa kazi za kujirudia na kuongeza ufanisi wa kiutendaji.',
          problemStatement:
            'Uchambuzi wa taarifa kwa mkono hupunguza kasi ya kazi huku matokeo ya AI yasiyothibitishwa yakihitaji udhibiti mkali kabla ya kutumika.',
          objectives: [
            'Kuunganisha uchambuzi wa LLM na ukaguzi thabiti wa muundo wa data ili matokeo yabaki ya kuaminika.',
            'Kuotomatisha ufupishaji wa nyaraka na uchakataji wa taarifa huku binadamu akibaki na udhibiti wa mwisho.',
            'Kujenga moduli zinazoweza kutumika tena katika sekta ya afya na bidhaa za kidijitali.',
          ],
          highlights: [
            {
              label: 'Uotomatishaji Janja',
              detail:
                'Mifumo inayounganisha uchambuzi wa LLM na ukaguzi wa uhakika wa miundo ya data.',
            },
            {
              label: 'Mtiririko wa Kazi wa AI',
              detail:
                'Ugawaji wa kazi, ufupishaji wa nyaraka na uchimbaji wa maarifa kwa kuzingatia mahitaji halisi.',
            },
            {
              label: 'Uunganishaji wa Programu',
              detail:
                'Uratibu wa kuaminika wa API unaounganisha tovuti, seva na vyanzo vya data.',
            },
            {
              label: 'Mifumo Inayozingatia Data',
              detail:
                'Mifumo inayofuatilika na rahisi kudhibitiwa kwa uangalizi wa karibu wa binadamu.',
            },
          ],
          developmentProcess: [
            'Kubaini sehemu za kazi zenye marudio zinazofaa kusaidiwa na mifumo ya AI.',
            'Kuweka mikataba thabiti ya JSON Schema kwa kila jibu la mfumo kabla ya kuhifadhiwa.',
            'Kuunganisha huduma za FastAPI na violesura vya ukaguzi wa kibinadamu.',
          ],
          architectureNotes: [
            'Mikataba ya maelekezo iliyopangwa na matokeo yaliyothibitishwa kwa JSON Schema',
            'Huduma za Python na TypeScript zinazoweza kuunganishwa kwa urahisi',
            'Hatua za ukaguzi wa kibinadamu kwa maamuzi nyeti',
          ],
          accomplishments: [
            'Kuunda mifumo imara ya uunganishaji wa LLM inayolindwa na uthibitisho wa miundo ya data.',
            'Kuunganisha violesura vya TypeScript/React na huduma za uotomatishaji za Python.',
          ],
          technologies: [
            'LLM Integrations',
            'Python',
            'TypeScript',
            'FastAPI',
            'Workflow Automation',
          ],
        },
      ],
    },
    journey: {
      sectionLabel: '04. Safari Yangu',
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
      sectionLabel: '05. Zana za Teknolojia',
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
      sectionLabel: '06. Usanifu wa Msimbo',
      heading: 'Mifano halisi ya msimbo inayoangaziwa unaposogeza chini.',
      subheading:
        'Sehemu halisi za msimbo zinazoonyesha usalama wa dawa kliniki, ugunduzi wa fursa duniani na mifumo ya AI yenye uthibitisho.',
      scrollCue: 'Sogeza chini kuona mistari husika ikiangaziwa',
      copyBtn: 'Nakili Msimbo',
      copiedBtn: 'Imenakiliwa',
      activeLinePrefix: 'Mistari Hai',
      samples: [
        {
          id: 'polypharm-engine',
          filename: 'polypharm_ade.py',
          language: 'Python · FastAPI',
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
          language: 'TypeScript · React',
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
          language: 'TypeScript · Mifumo ya AI',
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
        'teknolojia · sayansi ya afya · akili bandia · usanifu wa anga · uwezo wa binadamu ·',
      sectionLabel: '07. Zaidi ya Msimbo',
      heading: 'Udadisi wa kiakili, ufundi wa ubunifu na kujifunza daima.',
      photoCaptionTag: 'Mtazamo · Umbo na Kazi',
      photoQuote:
        '“Programu iliyobuniwa kwa uangalifu hubeba utulivu na uimara wa usanifu bora wa majengo.”',
      studioLabel: 'Mwelekeo wa Ubunifu',
      studioTitle: 'Kina cha Kukusudia · Mwanga Sahihi',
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
            'Kuuliza maswali ya kina katika taaluma mbalimbali—iwe ni kuchunguza mwingiliano wa dawa kwa wazee au kubuni mipaka safi ya mifumo.',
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
            'Kushughulikia kila mradi kama mazoezi ya studio yenye nidhamu—kuchanganya umakini wa kisayansi, ubunifu na maboresho endelevu.',
        },
      ],
    },
    contact: {
      sectionLabel: '08. Mawasiliano',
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
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      linksLaterNote: 'Kiungo cha LinkedIn kinaweza kusasishwa baadaye.',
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
      eyebrow: 'Karibu · Nairobi, Kenya',
      headline: 'Kujenga Mawazo. Kuunda Uwezekano. Kuleta Matokeo.',
      supportingText:
        'Mtaalamu wa nyanja mbalimbali anayechunguza makutano ya teknolojia, akili bandia, sayansi ya famasia na ubunifu.',
      primaryCta: 'INGIA KWENYE WASIFU',
      secondaryCta: 'GUNDUA KAZI ZANGU',
      visualTitle: 'Utambulisho wa Anga wa Kimataifa',
      visualCaption:
        'Asili ya Nairobi ikiunganishwa na vituo vya teknolojia na utafiti wa kliniki duniani',
      visualHint: 'Buruta kuzungusha',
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
      backToTop: 'Rudi juu',
      rightsReserved: 'Haki zote zimehifadhiwa.',
    },
  },
  fr: {
    navItems: [
      { id: 'home', label: 'Accueil' },
      { id: 'about', label: 'À propos' },
      { id: 'expertise', label: 'Expertise' },
      { id: 'projects', label: 'Projets' },
      { id: 'journey', label: 'Parcours' },
      { id: 'contact', label: 'Contact' },
    ],
    navCta: 'Collaborer',
    hero: {
      kicker: 'Portfolio Personnel · Identité Numérique',
      headline: 'Bâtir des Idées. Concevoir des Possibilités. Créer un Impact.',
      subheadline:
        "Explorer l'intersection de la technologie, de la santé, de l'intelligence artificielle, de l'innovation et du potentiel humain.",
      primaryCta: 'Explorer le Portfolio',
      secondaryCta: 'Contacter Michael',
      stageLabel: 'Opportunités Mondiales · 20 Pôles',
      stageAction: 'Centrer le Kenya',
      globeHint: 'Glisser pour pivoter · Cliquer un pôle',
      globeResetKenyaBtn: 'Centrer Kenya',
      kenyaRegionTag: 'Origine et Base · Afrique de l’Est',
      kenyaTitle: 'Kenya',
      kenyaLocation: 'Nairobi · 1.29° S, 36.82° E',
      kenyaCaption: 'Ancré au Kenya — relier les talents locaux et l’innovation clinique aux opportunités mondiales.',
      scrollLabel: 'Faites défiler pour explorer',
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
      durationLabel: '01:30 · 1080p',
      videoAriaLabel: 'Découvrir Mon Parcours — Film Portfolio de Michael Muriuki',
      errorFallback: 'Lecture directe impossible pour le moment. Ouvrez la vidéo ci-dessous.',
      openDirectLabel: 'Ouvrir le Film',
    },
    about: {
      sectionLabel: '01. À propos de Michael Muriuki',
      heading:
        'Une pratique multidisciplinaire reliant le code, l’intelligence et les soins cliniques.',
      scopeTag: 'Technologie · IA · Sciences Pharmaceutiques',
      paragraphs: [
        'Michael Muriuki évolue entre le génie logiciel, l’intelligence artificielle et les sciences pharmaceutiques—alliant la précision analytique de la santé clinique à une architecture produit moderne.',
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
      portraitCaptionRole: 'Sciences Pharmaceutiques · Logiciel et IA',
      cvDownloadBtn: 'Télécharger le CV (PDF)',
      cvRequestBtn: 'Demander le CV',
      cvPendingNote: 'Le téléchargement direct du PDF sera activé dès l’ajout du fichier CV.',
      cvPrefillSubject: 'Demande de CV — Michael Muriuki',
    },
    expertise: {
      sectionLabel: '02. Expertise et Compétences',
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
    projects: {
      sectionLabel: '03. Projets Phares',
      heading:
        'Produits logiciels en ligne et plateformes d’intelligence clinique.',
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
      modalDiscussSubjectPrefix: 'Demande Projet —',
      items: [
        {
          id: 'opportunity-bridge',
          index: '01',
          title: 'OpportunityBridge',
          tagline:
            'Une plateforme numérique conçue pour connecter chacun aux opportunités grâce à une expérience moderne et accessible.',
          domain: 'Architecture Plateforme · Découverte Mondiale',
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
            'Développé des vues modulaires React et TypeScript reliées à des contrats API typés et PostgreSQL.',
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
          id: 'polypharm-ade',
          index: '02',
          title: 'Polypharm ADE',
          fullTitle:
            'Smart Clinical Support System for Preventing Adverse Drug Events Among Elderly Patients on Polypharmacy.',
          tagline:
            'Système intelligent d’aide à la décision clinique pour prévenir les événements indésirables médicamenteux chez les patients âgés polymédiqués.',
          domain: 'Aide à la Décision Clinique · Pharmacothérapie Gériatrique',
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
            'Traduire les référentiels gériatriques reconnus—AGS Beers Criteria et critères STOPP/START—en flux numériques structurés.',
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
          id: 'ai-automation-systems',
          index: '03',
          title: 'Systèmes IA et Automatisation',
          tagline:
            'Flux de travail intelligents, intégrations de LLM et expérimentations logicielles guidées par les données.',
          domain: 'Intelligence Artificielle · Ingénierie de Flux',
          stage: 'R&D et Prototypage Continu',
          image: '/src/assets/images/project_ai_automation_1795929490892.jpg',
          imageAlt:
            'Prismes de verre dépoli imbriqués traversés par de fins faisceaux argentés sur pierre sombre',
          summary:
            'Un ensemble d’expérimentations appliquées reliant grands modèles de langage, API déterministes et bases de données structurées au sein de systèmes fiables réduisant les tâches répétitives.',
          problemStatement:
            'Le tri manuel ralentit les opérations tandis que les sorties brutes de modèles nécessitent une validation stricte avant intégration.',
          objectives: [
            'Associer le raisonnement probabiliste des LLM à une validation déterministe de schémas pour des sorties fiables.',
            'Automatiser la synthèse multi-étapes, le routage et l’extraction structurée tout en gardant un contrôle humain.',
            'Créer des modules Python et TypeScript réutilisables entre les domaines de la santé et du numérique.',
          ],
          highlights: [
            {
              label: 'Automatisation Intelligente',
              detail:
                'Pipelines événementiels combinant raisonnement LLM, validation stricte et contrôle de schéma.',
            },
            {
              label: 'Flux Propulsés par l’IA',
              detail:
                'Routage de tâches, synthèse documentaire et extraction structurée adaptées aux contraintes métier.',
            },
            {
              label: 'Intégrations Logicielles',
              detail:
                'Orchestration API fiable reliant interfaces web, services backend et sources de données externes.',
            },
            {
              label: 'Systèmes Guidés par les Données',
              detail:
                'Pipelines observables et maintenables conçus pour un comportement prévisible et supervisé.',
            },
          ],
          developmentProcess: [
            'Identifié les goulots d’étranglement répétitifs adaptés à une assistance structurée par IA.',
            'Défini des contrats JSON Schema stricts autour des appels de modèles pour préserver l’intégrité des données.',
            'Connecté des services FastAPI à des interfaces React de validation humaine.',
          ],
          architectureNotes: [
            'Contrats de prompts structurés et sorties validées par JSON Schema',
            'Intégrations de services composables en Python et TypeScript',
            'Points de contrôle humains pour les flux sensibles',
          ],
          accomplishments: [
            'Établi des modèles d’architecture réutilisables pour l’orchestration fiable de LLM.',
            'Créé des schémas d’intégration reliant frontends typés et services d’automatisation Python.',
          ],
          technologies: [
            'LLM Integrations',
            'Python',
            'TypeScript',
            'FastAPI',
            'Workflow Automation',
          ],
        },
      ],
    },
    journey: {
      sectionLabel: '04. Mon Parcours',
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
      sectionLabel: '05. Pile Technologique',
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
      sectionLabel: '06. Architecture en Code',
      heading: 'Des modèles d’ingénierie révélés au fil du défilement.',
      subheading:
        'Modules représentatifs couvrant l’aide à la décision clinique, la découverte mondiale d’opportunités et l’orchestration IA sécurisée.',
      scrollCue: 'Faites défiler les étapes pour illuminer les lignes exécutées',
      copyBtn: 'Copier l’Extrait',
      copiedBtn: 'Copié',
      activeLinePrefix: 'Lignes Actives',
      samples: [
        {
          id: 'polypharm-engine',
          filename: 'polypharm_ade.py',
          language: 'Python · FastAPI',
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
          language: 'TypeScript · React',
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
          language: 'TypeScript · Systèmes IA',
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
        'technologie · sciences cliniques · intelligence artificielle · architecture spatiale · potentiel humain ·',
      sectionLabel: '07. Au-delà du Code',
      heading: 'Curiosité intellectuelle, savoir-faire créatif et recherche continue.',
      photoCaptionTag: 'Perspective · Forme et Fonction',
      photoQuote:
        '« Un logiciel conçu avec soin partage la permanence sereine d’une belle architecture. »',
      studioLabel: 'Direction Créative',
      studioTitle: 'Profondeur Intentionnelle · Lumière Précise',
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
            'Poser des questions plus profondes d’une discipline à l’autre—qu’il s’agisse d’interactions médicamenteuses ou d’architecture logicielle.',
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
            'Aborder chaque projet comme une pratique de studio disciplinée—alliant rigueur scientifique, exploration créative et amélioration constante.',
        },
      ],
    },
    contact: {
      sectionLabel: '08. Contact',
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
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      linksLaterNote: 'Le lien LinkedIn externe peut être mis à jour à tout moment.',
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
      eyebrow: 'Bienvenue · Nairobi, Kenya',
      headline: 'Bâtir des Idées. Concevoir des Possibilités. Créer un Impact.',
      supportingText:
        'Un professionnel multidisciplinaire explorant la convergence de la technologie, de l’intelligence artificielle, des sciences pharmaceutiques et de l’innovation.',
      primaryCta: 'ENTRER DANS LE PORTFOLIO',
      secondaryCta: 'EXPLORER MES PROJETS',
      visualTitle: 'Identité Spatiale Mondiale',
      visualCaption:
        'Origine de Nairobi reliée aux pôles mondiaux de technologie et de recherche clinique',
      visualHint: 'Glisser pour pivoter',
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
      backToTop: 'Haut de page',
      rightsReserved: 'Tous droits réservés.',
    },
  },
  es: {
    navItems: [
      { id: 'home', label: 'Inicio' },
      { id: 'about', label: 'Sobre mí' },
      { id: 'expertise', label: 'Experiencia' },
      { id: 'projects', label: 'Proyectos' },
      { id: 'journey', label: 'Trayectoria' },
      { id: 'contact', label: 'Contacto' },
    ],
    navCta: 'Colaborar',
    hero: {
      kicker: 'Portafolio Personal · Identidad Digital',
      headline: 'Construyendo Ideas. Diseñando Posibilidades. Creando Impacto.',
      subheadline:
        'Explorando la intersección entre tecnología, salud, inteligencia artificial, innovación y potencial humano.',
      primaryCta: 'Explorar Portafolio',
      secondaryCta: 'Contactar a Michael',
      stageLabel: 'Oportunidades Globales · 20 Centros',
      stageAction: 'Enfocar Kenia',
      globeHint: 'Arrastra para girar · Toca cualquier país',
      globeResetKenyaBtn: 'Centrar Kenia',
      kenyaRegionTag: 'Origen y Base · África Oriental',
      kenyaTitle: 'Kenia',
      kenyaLocation: 'Nairobi · 1.29° S, 36.82° E',
      kenyaCaption: 'Arraigado en Kenia — conectando el talento local y la innovación clínica con oportunidades globales.',
      scrollLabel: 'Desplázate para explorar',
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
      durationLabel: '01:30 · 1080p',
      videoAriaLabel: 'Descubre Mi Trayectoria — Video Portafolio de Michael Muriuki',
      errorFallback: 'No se pudo reproducir directamente aquí. Abre el video abajo.',
      openDirectLabel: 'Ver Video Directamente',
    },
    about: {
      sectionLabel: '01. Sobre Michael Muriuki',
      heading:
        'Una práctica multidisciplinaria que une código, inteligencia y atención clínica.',
      scopeTag: 'Tecnología · IA · Ciencias Farmacéuticas',
      paragraphs: [
        'Michael Muriuki trabaja entre la ingeniería de software, la inteligencia artificial y las ciencias farmacéuticas—combinando la precisión analítica de la salud clínica con una arquitectura moderna de productos.',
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
      portraitCaptionRole: 'Ciencias Farmacéuticas · Software e IA',
      cvDownloadBtn: 'Descargar CV (PDF)',
      cvRequestBtn: 'Solicitar CV',
      cvPendingNote: 'La descarga directa en PDF se activará cuando se adjunte el archivo del CV.',
      cvPrefillSubject: 'Solicitud de CV — Michael Muriuki',
    },
    expertise: {
      sectionLabel: '02. Experiencia y Capacidades',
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
    projects: {
      sectionLabel: '03. Proyectos Destacados',
      heading:
        'Productos de software en vivo y plataformas de inteligencia clínica.',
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
      modalDiscussSubjectPrefix: 'Consulta de Proyecto —',
      items: [
        {
          id: 'opportunity-bridge',
          index: '01',
          title: 'OpportunityBridge',
          tagline:
            'Una plataforma digital diseñada para conectar a las personas con oportunidades mediante una experiencia moderna y accesible.',
          domain: 'Arquitectura de Plataforma · Descubrimiento Global',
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
          id: 'polypharm-ade',
          index: '02',
          title: 'Polypharm ADE',
          fullTitle:
            'Smart Clinical Support System for Preventing Adverse Drug Events Among Elderly Patients on Polypharmacy.',
          tagline:
            'Sistema Inteligente de Soporte Clínico para Prevenir Eventos Adversos por Medicamentos en Adultos Mayores con Polifarmacia.',
          domain: 'Soporte a la Decisión Clínica · Farmacoterapia Geriátrica',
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
          id: 'ai-automation-systems',
          index: '03',
          title: 'Sistemas de IA y Automatización',
          tagline:
            'Flujos inteligentes aplicados, integraciones de LLM y experimentos de software basados en datos.',
          domain: 'Inteligencia Artificial · Ingeniería de Flujos',
          stage: 'I+D y Prototipado Continuo',
          image: '/src/assets/images/project_ai_automation_1795929490892.jpg',
          imageAlt:
            'Prismas de cristal esmerilado entrelazados con finas rutas de datos plateadas sobre piedra oscura',
          summary:
            'Una serie de experimentos aplicados centrados en conectar modelos de lenguaje, APIs deterministas y bases de datos estructuradas en sistemas confiables que eliminan fricción operativa repetitiva.',
          problemStatement:
            'La clasificación manual de información ralentiza los flujos de trabajo mientras las respuestas sin validar de los modelos no pueden integrarse directamente.',
          objectives: [
            'Combinar el razonamiento probabilístico de los LLM con validación estricta de esquemas para lograr salidas fiables.',
            'Automatizar síntesis en múltiples pasos, enrutamiento y extracción estructurada manteniendo supervisión humana.',
            'Construir módulos reutilizables en Python y TypeScript adaptables a entornos de salud y producto digital.',
          ],
          highlights: [
            {
              label: 'Automatización Inteligente',
              detail:
                'Pipelines orientados a eventos que unen razonamiento LLM con validación determinista de esquemas.',
            },
            {
              label: 'Flujos Impulsados por IA',
              detail:
                'Clasificación de tareas, síntesis documental y extracción de conocimiento adaptadas al dominio.',
            },
            {
              label: 'Integraciones de Software',
              detail:
                'Orquestación fiable de APIs conectando interfaces web, servicios backend y fuentes externas.',
            },
            {
              label: 'Sistemas Basados en Datos',
              detail:
                'Pipelines observables y mantenibles diseñados para ofrecer comportamiento predecible y control humano.',
            },
          ],
          developmentProcess: [
            'Identificamos cuellos de botella repetitivos adecuados para asistencia estructurada con IA.',
            'Definimos contratos estrictos con JSON Schema alrededor de cada llamada al modelo.',
            'Integramos endpoints en FastAPI con interfaces React de revisión y aprobación humana.',
          ],
          architectureNotes: [
            'Contratos de prompts estructurados y salidas validadas mediante JSON Schema',
            'Integraciones modulares entre servicios en Python y TypeScript',
            'Puntos de revisión humana para flujos de trabajo sensibles',
          ],
          accomplishments: [
            'Definición de patrones arquitectónicos reutilizables para orquestación segura de LLM.',
            'Creación de plantillas modulares que enlazan frontends tipados con automatización en Python.',
          ],
          technologies: [
            'LLM Integrations',
            'Python',
            'TypeScript',
            'FastAPI',
            'Workflow Automation',
          ],
        },
      ],
    },
    journey: {
      sectionLabel: '04. Mi Trayectoria',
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
      sectionLabel: '05. Stack Tecnológico',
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
      sectionLabel: '06. Arquitectura en Código',
      heading: 'Patrones de ingeniería revelados al desplazarte.',
      subheading:
        'Módulos representativos en soporte clínico, descubrimiento global de oportunidades y orquestación de IA validada.',
      scrollCue: 'Desplázate por los pasos para resaltar las líneas ejecutadas',
      copyBtn: 'Copiar Código',
      copiedBtn: 'Copiado',
      activeLinePrefix: 'Líneas Activas',
      samples: [
        {
          id: 'polypharm-engine',
          filename: 'polypharm_ade.py',
          language: 'Python · FastAPI',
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
          language: 'TypeScript · React',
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
          language: 'TypeScript · Sistemas IA',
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
        'tecnología · ciencias clínicas · inteligencia artificial · arquitectura espacial · potencial humano ·',
      sectionLabel: '07. Más Allá del Código',
      heading: 'Curiosidad intelectual, oficio creativo e investigación continua.',
      photoCaptionTag: 'Perspectiva · Forma y Función',
      photoQuote:
        '«El software bien diseñado comparte la permanencia serena de la buena arquitectura.»',
      studioLabel: 'Dirección Creativa',
      studioTitle: 'Profundidad Intencional · Luz Precisa',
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
            'Hacer preguntas profundas entre disciplinas—ya sea analizando interacciones farmacológicas o diseñando sistemas limpios.',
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
            'Asumir cada proyecto como una práctica disciplinada de estudio—uniendo rigor científico, exploración creativa e iteración constante.',
        },
      ],
    },
    contact: {
      sectionLabel: '08. Contacto',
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
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      linksLaterNote: 'El enlace externo de LinkedIn puede actualizarse en cualquier momento.',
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
      eyebrow: 'Bienvenido · Nairobi, Kenia',
      headline: 'Construyendo Ideas. Diseñando Posibilidades. Creando Impacto.',
      supportingText:
        'Un profesional multidisciplinario que explora la intersección entre tecnología, inteligencia artificial, ciencias farmacéuticas e innovación.',
      primaryCta: 'ENTRAR AL PORTAFOLIO',
      secondaryCta: 'EXPLORAR MI TRABAJO',
      visualTitle: 'Identidad Espacial Global',
      visualCaption:
        'Origen en Nairobi conectado con centros globales de tecnología e investigación clínica',
      visualHint: 'Arrastra para girar',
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
      backToTop: 'Volver arriba',
      rightsReserved: 'Todos los derechos reservados.',
    },
  },
};
