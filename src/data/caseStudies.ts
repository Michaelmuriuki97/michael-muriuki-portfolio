import { Language } from '../context/LanguageContext';

export interface CaseStudyMedia {
  src: string;
  alt: string;
  width: number;
  height: number;
  aspectClass: string;
}

export interface CaseStudyLocalizedContent {
  title: string;
  category: string;
  statusLabel: string;
  overview: string;
  problem: string;
  objectives: string[];
  roleAndContributions: string[];
  approachAndImplementation: string[];
  technologyAndArchitecture: string[];
  designDecisions: string[];
  challenges: string[];
  solutions: string[];
  completedItems: string[];
  plannedItems: string[];
  outcomes: string[];
}

export interface CaseStudyItem {
  id: string;
  coverImage: string;
  coverAlt: string;
  screenshot?: CaseStudyMedia;
  liveUrl?: string;
  /**
   * Optional verified GitHub repository link for this specific project.
   * Leave undefined until a specific public repository URL is confirmed.
   */
  githubUrl?: string;
  technologies: string[];
  localized: Record<Language, CaseStudyLocalizedContent>;
}

/**
 * Interactive case studies strictly grounded in verified functionality already documented
 * across the portfolio. Completed features are explicitly separated from planned work.
 */
export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'polypharm-ade',
    coverImage: '/assets/photos/pharma-research-lab.jpg',
    coverAlt: 'Optical glass lenses and clinical equilibrium instruments',
    screenshot: {
      src: '/assets/aistudio/Screenshot_2026_1129_090418_ea49bee7.jpg',
      alt: 'Polypharm ADE clinical support interface',
      width: 524,
      height: 1048,
      aspectClass: 'aspect-[524/1048]',
    },
    liveUrl: 'https://polypharm-ade.vercel.app/',
    technologies: ['Clinical Pharmacy', 'Beers Criteria', 'STOPP/START', 'Python', 'FastAPI', 'React', 'Vercel'],
    localized: {
      en: {
        title: 'Polypharm ADE',
        category: 'Clinical Decision Support',
        statusLabel: 'Live Clinical Prototype',
        overview:
          'A clinical decision support prototype focused on identifying and helping prevent adverse drug events among older adults managing multiple concurrent prescriptions.',
        problem:
          'Manual review of complex medication regimens increases the chance of overlooking potentially inappropriate prescriptions and drug interactions during busy clinical workflows.',
        objectives: [
          'Organize geriatric medication review around structured digital screening',
          'Apply recognized clinical guidance such as AGS Beers Criteria and STOPP/START criteria',
          'Present clear reasoning that supports rather than replaces clinician judgment',
        ],
        roleAndContributions: [
          'Concept definition grounded in pharmaceutical sciences principles',
          'Design and implementation of the structured screening workflow and web interface',
          'Separation of clinical rule evaluation from presentation components',
        ],
        approachAndImplementation: [
          'Translated geriatric pharmacotherapy criteria into discrete programmatic checks',
          'Built a structured regimen intake flow and readable alert output',
          'Configured the prototype for mobile installation and browser access',
        ],
        technologyAndArchitecture: [
          'React frontend for accessible review on desktop and mobile screens',
          'Python and FastAPI backend validating regimen structure and rule checks',
          'Hosted live on Vercel as an interactive research demonstration',
        ],
        designDecisions: [
          'Keep clinical rules isolated from UI markup so criteria remain auditable',
          'Favor legible risk alerts and transparent context over opaque scoring',
          'Provide mobile friendly layout ergonomics for compact clinical screens',
        ],
        challenges: [
          'Translating nuanced clinical guidance into deterministic digital rules',
          'Maintaining clarity without implying autonomous prescribing authority',
        ],
        solutions: [
          'Structured alerts as transparent screening prompts requiring qualified clinician review',
          'Maintained explicit boundaries stating the tool is a prototype rather than medical advice',
        ],
        completedItems: [
          'Deployed live interactive clinical support prototype on Vercel',
          'Implemented structured Beers and STOPP/START aligned screening workflows',
          'Enabled installable progressive web app presentation for mobile access',
        ],
        plannedItems: [
          'Continued refinement of rule coverage and clinician feedback cycles',
          'No published clinical validation outcome claims are made at this stage',
        ],
        outcomes: [
          'Publicly accessible demonstration combining clinical pharmacy concepts and full stack software engineering',
          'Verified live URL available for review without login friction',
        ],
      },
      es: {
        title: 'Polypharm ADE',
        category: 'Apoyo a la Decisión Clínica',
        statusLabel: 'Prototipo Clínico en Vivo',
        overview:
          'Prototipo de apoyo a la decisión clínica centrado en identificar y ayudar a prevenir eventos adversos por medicamentos en adultos mayores con múltiples prescripciones.',
        problem:
          'La revisión manual de regímenes complejos incrementa la probabilidad de pasar por alto prescripciones inapropiadas o interacciones en entornos clínicos exigentes.',
        objectives: [
          'Organizar la revisión farmacológica geriátrica en un flujo digital estructurado',
          'Aplicar guías reconocidas como AGS Beers Criteria y criterios STOPP/START',
          'Mostrar razonamientos claros que apoyen el criterio profesional',
        ],
        roleAndContributions: [
          'Definición conceptual basada en principios de ciencias farmacéuticas',
          'Diseño e implementación del flujo de revisión y la interfaz web',
          'Separación entre evaluación de reglas clínicas y presentación visual',
        ],
        approachAndImplementation: [
          'Traducción de criterios geriátricos a comprobaciones programáticas concretas',
          'Creación de un formulario estructurado de regímenes y alertas legibles',
          'Configuración para acceso web y posible instalación en móvil',
        ],
        technologyAndArchitecture: [
          'Interfaz en React adaptable a escritorio y móvil',
          'Backend en Python y FastAPI para validación y evaluación de reglas',
          'Publicación en vivo en Vercel como demostración interactiva',
        ],
        designDecisions: [
          'Aislar las reglas clínicas del diseño visual para facilitar su auditoría',
          'Priorizar alertas explicables frente a puntuaciones opacas',
          'Mantener legibilidad clara en pantallas móviles',
        ],
        challenges: [
          'Convertir guías clínicas matizadas en reglas digitales deterministas',
          'Preservar claridad sin sugerir autoridad médica autónoma',
        ],
        solutions: [
          'Presentar las alertas como avisos de apoyo sujetos a revisión profesional',
          'Establecer límites explícitos indicando que es un prototipo educativo y de investigación',
        ],
        completedItems: [
          'Prototipo interactivo publicado en Vercel',
          'Flujos estructurados alineados con Beers y STOPP/START',
          'Soporte como aplicación web progresiva instalable',
        ],
        plannedItems: [
          'Ampliación gradual de reglas y ciclos de retroalimentación clínica',
          'No se publican métricas de validación clínica en esta etapa',
        ],
        outcomes: [
          'Demostración pública que integra farmacia clínica e ingeniería de software',
          'Enlace en vivo verificable para exploración directa',
        ],
      },
      fr: {
        title: 'Polypharm ADE',
        category: 'Aide à la Décision Clinique',
        statusLabel: 'Prototype Clinique en Ligne',
        overview:
          'Prototype d’aide à la décision clinique dédié au repérage et à la prévention des effets indésirables médicamenteux chez les personnes âgées polymédiquées.',
        problem:
          'La revue manuelle de traitements multiples augmente le risque d’oublier une prescription inappropriée ou une interaction dans un contexte clinique chargé.',
        objectives: [
          'Structurer la revue médicamenteuse gériatrique dans un parcours numérique clair',
          'Appliquer des référentiels reconnus tels que Beers Criteria et STOPP/START',
          'Présenter un raisonnement lisible qui accompagne le jugement clinique',
        ],
        roleAndContributions: [
          'Conception appuyée sur les principes des sciences pharmaceutiques',
          'Réalisation du parcours de vérification et de l’interface web',
          'Séparation nette entre logique de règles et affichage',
        ],
        approachAndImplementation: [
          'Traduction de critères gériatriques en vérifications programmatiques explicites',
          'Création d’une saisie structurée de traitement et d’alertes compréhensibles',
          'Configuration pour usage mobile et navigateur',
        ],
        technologyAndArchitecture: [
          'Interface React utilisable sur mobile et ordinateur',
          'Backend Python et FastAPI gérant la validation et les règles',
          'Hébergement en ligne sur Vercel comme démonstration interactive',
        ],
        designDecisions: [
          'Isoler les règles cliniques de l’interface afin de rester auditable',
          'Privilégier des alertes explicables plutôt que des scores opaques',
          'Assurer une lecture confortable sur petit écran',
        ],
        challenges: [
          'Transcrire des recommandations cliniques nuancées en règles déterministes',
          'Éviter toute ambiguïté sur le rôle strictement consultatif de l’outil',
        ],
        solutions: [
          'Afficher chaque alerte comme un repère soumis à l’examen d’un professionnel',
          'Indiquer explicitement qu’il s’agit d’un prototype et non d’un avis médical',
        ],
        completedItems: [
          'Prototype interactif déployé sur Vercel',
          'Parcours alignés sur Beers et STOPP/START',
          'Installation possible en application web progressive',
        ],
        plannedItems: [
          'Enrichissement progressif des règles et retours cliniques',
          'Aucune validation clinique chiffrée n’est revendiquée à ce stade',
        ],
        outcomes: [
          'Démonstration publique reliant pharmacie clinique et génie logiciel',
          'Application en ligne accessible pour consultation directe',
        ],
      },
      sw: {
        title: 'Polypharm ADE',
        category: 'Usaidizi wa Maamuzi ya Kitabibu',
        statusLabel: 'Mfano Hai wa Kitabibu',
        overview:
          'Mfano wa mfumo wa usaidizi wa kitabibu unaolenga kutambua na kusaidia kuzuia madhara ya dawa kwa wazee wanaotumia dawa nyingi kwa wakati mmoja.',
        problem:
          'Ukaguzi wa mkono wa orodha ngumu za dawa huongeza uwezekano wa kukosa maagizo yasiyofaa au mwingiliano wa dawa katika kazi za haraka za kliniki.',
        objectives: [
          'Kupanga ukaguzi wa dawa za wazee katika mtiririko wa kidijitali',
          'Kutumia miongozo inayotambulika kama AGS Beers Criteria na STOPP/START',
          'Kuwasilisha sababu zilizo wazi zinazosaidia uamuzi wa mtaalamu',
        ],
        roleAndContributions: [
          'Kubuni dhana kwa kutumia misingi ya sayansi ya famasia',
          'Kutengeneza mtiririko wa uchunguzi na kiolesura cha mtandaoni',
          'Kutenganisha mantiki ya sheria za kitabibu na sehemu ya muonekano',
        ],
        approachAndImplementation: [
          'Kutafsiri vigezo vya kitabibu kuwa ukaguzi wa kimantiki wa programu',
          'Kujenga sehemu ya kuingiza dawa na maonyo rahisi kusoma',
          'Kuandaa mfumo ufanye kazi vizuri kwenye simu na kompyuta',
        ],
        technologyAndArchitecture: [
          'Kiolesura cha React kwa matumizi ya simu na kompyuta',
          'Backend ya Python na FastAPI kwa uthibitisho na sheria',
          'Imezinduliwa moja kwa moja kwenye Vercel kama mfano shirikishi',
        ],
        designDecisions: [
          'Kutenga sheria za kitabibu mbali na muonekano ili ziwe rahisi kukaguliwa',
          'Kuchagua maonyo yanayoeleweka badala ya alama zisizoelezeka',
          'Kuhakikisha urahisi wa kusoma kwenye skrini ndogo za simu',
        ],
        challenges: [
          'Kugeuza miongozo ya kitabibu kuwa sheria thabiti za kidijitali',
          'Kudumisha uwazi bila kudai mfumo unaweza kuchukua nafasi ya daktari',
        ],
        solutions: [
          'Kuweka maonyo kama msaada unaohitaji mapitio ya mtaalamu wa afya',
          'Kuweka mipaka wazi kuwa huu ni mfano wa utafiti na si ushauri wa matibabu',
        ],
        completedItems: [
          'Mfano hai unaofanya kazi kwenye Vercel',
          'Mtiririko wa uchunguzi unaozingatia Beers na STOPP/START',
          'Uwezo wa kusakinishwa kwenye simu kama PWA',
        ],
        plannedItems: [
          'Kuboresha sheria na kupokea maoni ya wataalamu zaidi',
          'Hakuna matokeo ya majaribio ya kliniki yanayodaiwa kwa sasa',
        ],
        outcomes: [
          'Mfano halisi unaounganisha famasia ya kliniki na uhandisi wa programu',
          'Kiungo hai kinachoweza kutembelewa moja kwa moja',
        ],
      },
    },
  },
  {
    id: 'opportunity-bridge',
    coverImage: '/assets/photos/university-library.jpg',
    coverAlt: 'Translucent glass bridge connecting illuminated platforms',
    screenshot: {
      src: '/assets/aistudio/Screenshot_2026_1129_090317_0ddf86b1.jpg',
      alt: 'OpportunityBridge mobile interface showing opportunity discovery',
      width: 524,
      height: 928,
      aspectClass: 'aspect-[524/928]',
    },
    liveUrl: 'https://theopportunitybridge.vercel.app/',
    technologies: ['TypeScript', 'React', 'Next.js', 'Python', 'FastAPI', 'PostgreSQL', 'Vercel'],
    localized: {
      en: {
        title: 'OpportunityBridge',
        category: 'Platform Architecture and Discovery',
        statusLabel: 'Live Web Application',
        overview:
          'A live web application built to simplify discovery of scholarships, careers, grants, internships and learning pathways in one accessible platform.',
        problem:
          'Relevant opportunities are spread across scattered portals that are often difficult to scan reliably on mobile devices.',
        objectives: [
          'Group scholarships, funding, careers and learning pathways in one clear portal',
          'Reduce browsing clutter through straightforward category filtering',
          'Keep pages legible and responsive on both mobile and desktop screens',
        ],
        roleAndContributions: [
          'Product concept and user flow planning',
          'Frontend interface engineering with React and TypeScript',
          'Database schema planning and API layer structure',
        ],
        approachAndImplementation: [
          'Organized discovery around clear seeker categories with focused navigation',
          'Structured backend querying against relational PostgreSQL tables',
          'Published responsive production builds on Vercel',
        ],
        technologyAndArchitecture: [
          'React, Next.js and TypeScript component architecture',
          'REST API layer built with Python and FastAPI',
          'Relational data modeling using PostgreSQL',
        ],
        designDecisions: [
          'Prioritize high contrast typography and direct entry points for seekers',
          'Design mobile first layouts so browsing stays clear on smaller screens',
          'Separate data contracts cleanly between API and frontend views',
        ],
        challenges: [
          'Presenting diverse opportunity categories without creating visual clutter',
          'Keeping navigation simple across both phone and wide desktop views',
        ],
        solutions: [
          'Adopted consistent pathway grouping and concise listing summaries',
          'Balanced spacing and typography across responsive breakpoints',
        ],
        completedItems: [
          'Publicly accessible web application deployed on Vercel',
          'Organized discovery pathways across scholarships, careers, funding and learning',
          'Responsive mobile and desktop layouts with theme ergonomics',
        ],
        plannedItems: [
          'Ongoing curation refinement and user workflow improvements',
          'No unverified traffic or placement statistics are reported here',
        ],
        outcomes: [
          'Live production portal lowering friction for opportunity discovery',
          'Clear separation between frontend views, typed contracts and database structure',
        ],
      },
      es: {
        title: 'OpportunityBridge',
        category: 'Arquitectura de Plataforma y Descubrimiento',
        statusLabel: 'Aplicación Web en Vivo',
        overview:
          'Aplicación web creada para facilitar el descubrimiento de becas, empleos, subvenciones, prácticas y rutas de aprendizaje en un solo lugar.',
        problem:
          'Las oportunidades relevantes están dispersas en múltiples portales difíciles de recorrer desde dispositivos móviles.',
        objectives: [
          'Reunir becas, financiación, empleos y aprendizaje en un portal claro',
          'Reducir el desorden mediante filtros sencillos por categoría',
          'Mantener legibilidad adaptable tanto en móvil como en escritorio',
        ],
        roleAndContributions: [
          'Definición del producto y planificación de flujos de usuario',
          'Desarrollo de interfaz con React y TypeScript',
          'Diseño de esquema relacional y estructura de API',
        ],
        approachAndImplementation: [
          'Organización del contenido por categorías claras y navegación directa',
          'Consultas estructuradas sobre tablas relacionales en PostgreSQL',
          'Publicación continua en Vercel',
        ],
        technologyAndArchitecture: [
          'Arquitectura de componentes con React, Next.js y TypeScript',
          'Capa de API REST en Python y FastAPI',
          'Modelado relacional de datos con PostgreSQL',
        ],
        designDecisions: [
          'Priorizar tipografía de alto contraste y accesos directos',
          'Diseñar primero para pantallas móviles sin saturar la vista',
          'Mantener contratos de datos limpios entre API e interfaz',
        ],
        challenges: [
          'Mostrar múltiples tipos de oportunidades sin sobrecargar la interfaz',
          'Conservar navegación sencilla en móvil y escritorio',
        ],
        solutions: [
          'Agrupación coherente por categorías y resúmenes breves',
          'Espaciado equilibrado en todos los tamaños de pantalla',
        ],
        completedItems: [
          'Aplicación web pública desplegada en Vercel',
          'Categorías organizadas para becas, empleo, financiación y aprendizaje',
          'Diseño adaptable con buen soporte para temas claro y oscuro',
        ],
        plannedItems: [
          'Mejoras continuas en curación y experiencia de búsqueda',
          'No se publican cifras no verificadas de tráfico o colocación',
        ],
        outcomes: [
          'Portal en producción que facilita descubrir oportunidades',
          'Separación ordenada entre interfaz, contratos y base de datos',
        ],
      },
      fr: {
        title: 'OpportunityBridge',
        category: 'Architecture Plateforme et Découverte',
        statusLabel: 'Application Web en Ligne',
        overview:
          'Application web en ligne conçue pour simplifier la recherche de bourses, d’emplois, de subventions, de stages et de parcours d’apprentissage.',
        problem:
          'Les opportunités pertinentes sont dispersées sur de nombreux portails peu pratiques à consulter sur téléphone.',
        objectives: [
          'Rassembler bourses, financements, carrières et formations sur un portail clair',
          'Alléger la navigation par un filtrage simple par catégorie',
          'Garantir une lecture fluide sur mobile et ordinateur',
        ],
        roleAndContributions: [
          'Définition produit et parcours utilisateurs',
          'Développement de l’interface en React et TypeScript',
          'Conception du schéma de base de données et de la structure API',
        ],
        approachAndImplementation: [
          'Organisation claire des rubriques et navigation directe',
          'Requêtes structurées sur des tables relationnelles PostgreSQL',
          'Mise en ligne en production sur Vercel',
        ],
        technologyAndArchitecture: [
          'Architecture par composants React, Next.js et TypeScript',
          'Couche API REST développée avec Python et FastAPI',
          'Modélisation relationnelle sous PostgreSQL',
        ],
        designDecisions: [
          'Privilégier un fort contraste typographique et des entrées évidentes',
          'Concevoir d’abord pour les écrans mobiles',
          'Séparer proprement les contrats de données entre API et interface',
        ],
        challenges: [
          'Présenter des catégories variées sans encombrer la page',
          'Garder une navigation lisible sur toutes les tailles d’écran',
        ],
        solutions: [
          'Regroupement cohérent des parcours et synthèses concises',
          'Équilibre des espaces sur l’ensemble des points de rupture',
        ],
        completedItems: [
          'Application web publique en ligne sur Vercel',
          'Parcours classés pour bourses, emplois, financements et apprentissage',
          'Mises en page adaptatives mobile et ordinateur',
        ],
        plannedItems: [
          'Amélioration continue de la sélection et du parcours utilisateur',
          'Aucune statistique non vérifiée de trafic ou d’attribution n’est publiée',
        ],
        outcomes: [
          'Portail en production réduisant la friction de recherche',
          'Séparation claire entre interface, contrats typés et base relationnelle',
        ],
      },
      sw: {
        title: 'OpportunityBridge',
        category: 'Usanifu wa Jukwaa na Ugunduzi',
        statusLabel: 'Programu Hai Mtandaoni',
        overview:
          'Programu ya mtandaoni iliyojengwa kurahisisha upatikanaji wa ufadhili wa masomo, ajira, ruzuku, mafunzo kwa vitendo na njia za kujifunza sehemu moja.',
        problem:
          'Fursa muhimu zimetawanyika katika tovuti nyingi ambazo mara nyingi ni ngumu kutumia kwa urahisi kwenye simu.',
        objectives: [
          'Kuweka ufadhili wa masomo, ajira, ruzuku na kujifunza katika jukwaa moja',
          'Kupunguza msongamano kwa vichujio rahisi vya kategoria',
          'Kuhakikisha urahisi wa kusoma kwenye simu na kompyuta',
        ],
        roleAndContributions: [
          'Kupanga wazo la bidhaa na mtiririko wa mtumiaji',
          'Kujenga kiolesura kwa React na TypeScript',
          'Kupanga muundo wa hifadhidata na safu ya API',
        ],
        approachAndImplementation: [
          'Kupanga fursa katika kategoria zilizo wazi zenye urambazaji rahisi',
          'Kutumia maswali ya PostgreSQL kwa mpangilio',
          'Kuzindua jukwaa rasmi kwenye Vercel',
        ],
        technologyAndArchitecture: [
          'Muundo wa vipengele kwa React, Next.js na TypeScript',
          'Huduma za REST API kwa Python na FastAPI',
          'Hifadhidata ya PostgreSQL',
        ],
        designDecisions: [
          'Kutoa kipaumbele kwa maandishi yanayosomeka vizuri na hatua wazi',
          'Kuanza na mwonekano wa simu ili urambazaji ubaki rahisi',
          'Kutenganisha mikataba ya data kati ya API na kiolesura',
        ],
        challenges: [
          'Kuonyesha aina nyingi za fursa bila kuleta msongamano wa muonekano',
          'Kuweka urambazaji mwepesi kwenye simu na skrini kubwa',
        ],
        solutions: [
          'Kutumia makundi yaliyo wazi na muhtasari mfupi wa kila fursa',
          'Kusawazisha nafasi na maandishi kwenye vifaa vyote',
        ],
        completedItems: [
          'Programu hai inayofikiwa na umma kwenye Vercel',
          'Kategoria zilizopangwa kwa ufadhili, ajira na masomo',
          'Muonekano unaobadilika vizuri kwa simu na kompyuta',
        ],
        plannedItems: [
          'Kuboresha mpangilio wa maudhui na uzoefu wa mtumiaji',
          'Hakuna takwimu zisizothibitishwa za watumiaji zinazodaiwa hapa',
        ],
        outcomes: [
          'Jukwaa hai linalorahisisha utafutaji wa fursa',
          'Mpangilio safi kati ya kiolesura, API na hifadhidata',
        ],
      },
    },
  },
  {
    id: 'trading-financial-markets',
    coverImage: '/assets/photos/trading-workstation.jpg',
    coverAlt: 'Multi monitor trading workstations displaying financial charts',
    liveUrl: 'https://trading-journal-kappa-six.vercel.app/',
    technologies: ['MetaTrader 5', 'XAUUSD', 'Smart Money Concepts', 'Trading Analytics', 'Risk Management', 'Vercel'],
    localized: {
      en: {
        title: 'Trading Journal',
        category: 'Trading Technology and Markets',
        statusLabel: 'Live Journal Application',
        overview:
          'Michael Trading Journal known as PIP MINIMALIST is a dedicated MetaTrader 5 web interface built to record trading decisions, monitor performance discipline and review technical setups.',
        problem:
          'Market review loses consistency when entries, risk limits and post trade notes remain scattered across unconnected screenshots.',
        objectives: [
          'Centralize trade logs, decision notes and post trade reviews in one platform',
          'Document structured setups using Smart Money Concepts and price action',
          'Reinforce disciplined risk planning before entering any market position',
        ],
        roleAndContributions: [
          'Workflow definition tailored around daily MetaTrader 5 review habits',
          'Design and deployment of the authenticated web journaling interface',
          'Creation of the illustrative XAUUSD structural study inside the portfolio',
        ],
        approachAndImplementation: [
          'Organized trade records around entry, stop loss, take profit and session context',
          'Paired journal records with a repeatable risk review checklist',
          'Deployed the web application to Vercel for convenient access',
        ],
        technologyAndArchitecture: [
          'Authenticated web interface hosted on Vercel',
          'Structured record keeping aligned with MetaTrader 5 activity',
          'Illustrative client side chart study used for educational context',
        ],
        designDecisions: [
          'Favor a calm minimalist interface that highlights review clarity over visual noise',
          'Separate educational chart illustrations clearly from live account balances',
          'Focus on process discipline rather than speculative claims',
        ],
        challenges: [
          'Keeping journaling fast enough to stay consistent across trading sessions',
          'Communicating market concepts transparently without implying guaranteed returns',
        ],
        solutions: [
          'Streamlined journaling fields around essential decision rationale and risk ratios',
          'Labeled all portfolio market charts clearly as illustrative educational studies',
        ],
        completedItems: [
          'Shipped PIP MINIMALIST trading journal web app on Vercel',
          'Integrated interactive illustrative XAUUSD chart study in the portfolio',
        ],
        plannedItems: [
          'Continued exploration of custom range engine indicators and analytical tooling',
          'No profitability claims or unverified performance figures are published',
        ],
        outcomes: [
          'Live journaling platform supporting structured trade documentation',
          'Transparent educational approach grounded in disciplined risk review',
        ],
      },
      es: {
        title: 'Trading Journal',
        category: 'Tecnología de Trading y Mercados',
        statusLabel: 'Aplicación de Diario en Vivo',
        overview:
          'Michael Trading Journal conocido como PIP MINIMALIST es una interfaz web dedicada a MetaTrader 5 para registrar decisiones operativas, disciplina y análisis técnico.',
        problem:
          'El seguimiento pierde consistencia cuando entradas, límites de riesgo y notas quedan dispersos en capturas sin conexión.',
        objectives: [
          'Centralizar registros, notas de decisión y revisiones posteriores',
          'Documentar configuraciones técnicas mediante estructura de mercado y acción del precio',
          'Reforzar la gestión disciplinada del riesgo antes de operar',
        ],
        roleAndContributions: [
          'Definición del flujo diario adaptado a MetaTrader 5',
          'Diseño y despliegue de la interfaz web autenticada',
          'Creación del estudio ilustrativo de estructura XAUUSD en el portafolio',
        ],
        approachAndImplementation: [
          'Organización de cada operación por entrada, límite de pérdida, objetivo y sesión',
          'Integración de una lista clara de revisión de riesgo',
          'Publicación web en Vercel para acceso directo',
        ],
        technologyAndArchitecture: [
          'Interfaz web autenticada alojada en Vercel',
          'Registro estructurado alineado con la actividad en MetaTrader 5',
          'Gráfico educativo ilustrativo integrado en el portafolio',
        ],
        designDecisions: [
          'Mantener una interfaz minimalista enfocada en claridad de revisión',
          'Distinguir con transparencia entre ejemplos ilustrativos y cuentas reales',
          'Enfocar el diseño en disciplina de proceso',
        ],
        challenges: [
          'Hacer el registro suficientemente rápido para mantener constancia',
          'Explicar conceptos de mercado sin sugerir beneficios garantizados',
        ],
        solutions: [
          'Simplificar campos a los datos esenciales de decisión y riesgo',
          'Etiquetar claramente cada gráfico como estudio educativo ilustrativo',
        ],
        completedItems: [
          'Aplicación PIP MINIMALIST publicada en Vercel',
          'Estudio interactivo ilustrativo de XAUUSD incluido en el portafolio',
        ],
        plannedItems: [
          'Exploración continua de indicadores personalizados y herramientas analíticas',
          'No se publican promesas de rentabilidad ni métricas no verificadas',
        ],
        outcomes: [
          'Plataforma en vivo que apoya la documentación disciplinada',
          'Enfoque transparente basado en gestión del riesgo',
        ],
      },
      fr: {
        title: 'Trading Journal',
        category: 'Technologie de Trading et Marchés',
        statusLabel: 'Journal en Ligne',
        overview:
          'Michael Trading Journal appelé PIP MINIMALIST est une interface web dédiée à MetaTrader 5 conçue pour consigner les décisions, suivre la discipline et analyser les configurations techniques.',
        problem:
          'Le suivi perd en régularité lorsque les entrées, limites de risque et notes restent éparpillées dans des captures isolées.',
        objectives: [
          'Centraliser journaux d’ordres, notes et bilans après séance',
          'Documenter des scénarios techniques fondés sur la structure de marché',
          'Renforcer la rigueur de gestion du risque avant chaque prise de position',
        ],
        roleAndContributions: [
          'Conception du flux de suivi quotidien adapté à MetaTrader 5',
          'Réalisation et mise en ligne de l’interface web authentifiée',
          'Intégration de l’étude graphique illustrative XAUUSD dans le portfolio',
        ],
        approachAndImplementation: [
          'Organisation des fiches autour de l’entrée, du stop loss, de l’objectif et de la session',
          'Ajout d’une grille claire de contrôle du risque',
          'Déploiement sur Vercel pour un accès direct',
        ],
        technologyAndArchitecture: [
          'Interface web authentifiée hébergée sur Vercel',
          'Suivi structuré aligné sur MetaTrader 5',
          'Étude graphique illustrative côté client à visée pédagogique',
        ],
        designDecisions: [
          'Choisir une présentation épurée centrée sur la lisibilité du bilan',
          'Séparer clairement les schémas pédagogiques des comptes réels',
          'Mettre l’accent sur la discipline du processus',
        ],
        challenges: [
          'Garder une saisie suffisamment rapide pour durer dans le temps',
          'Présenter les concepts de marché sans promesse de performance',
        ],
        solutions: [
          'Limiter les champs aux critères essentiels de décision et de risque',
          'Identifier chaque graphique du portfolio comme étude illustrative',
        ],
        completedItems: [
          'Application PIP MINIMALIST déployée sur Vercel',
          'Étude interactive illustrative XAUUSD intégrée au portfolio',
        ],
        plannedItems: [
          'Exploration continue d’indicateurs et d’outils d’analyse dédiés',
          'Aucune promesse de rendement ni donnée non vérifiée n’est présentée',
        ],
        outcomes: [
          'Outil en ligne facilitant une documentation structurée',
          'Approche pédagogique claire centrée sur la gestion du risque',
        ],
      },
      sw: {
        title: 'Trading Journal',
        category: 'Teknolojia ya Masoko na Biashara',
        statusLabel: 'Programu Hai ya Kumbukumbu',
        overview:
          'Michael Trading Journal inayojulikana kama PIP MINIMALIST ni jukwaa la mtandaoni la MetaTrader 5 lililojengwa kurekodi maamuzi ya biashara, nidhamu na mapitio ya chati.',
        problem:
          'Ufuatiliaji hupoteza uthabiti pale maelezo ya biashara, viwango vya hatari na tafakari zinapotawanyika katika picha zisizounganishwa.',
        objectives: [
          'Kukusanya kumbukumbu zote za biashara na mapitio sehemu moja',
          'Kurekodi mipango ya kiufundi kwa muundo wa soko',
          'Kuimarisha nidhamu ya udhibiti wa hatari kabla ya kuingia sokoni',
        ],
        roleAndContributions: [
          'Kupanga mtiririko wa kila siku unaoendana na MetaTrader 5',
          'Kujenga na kuzindua kiolesura cha kumbukumbu chenye ulinzi wa kuingia',
          'Kuandaa mfano wa somo la chati ya XAUUSD ndani ya wasifu',
        ],
        approachAndImplementation: [
          'Kupanga kumbukumbu kwa kuingia, kuzuia hasara, lengo na muda wa soko',
          'Kuunganisha orodha ya ukaguzi wa hatari',
          'Kuzindua jukwaa kwenye Vercel kwa ufikiaji rahisi',
        ],
        technologyAndArchitecture: [
          'Kiolesura cha mtandaoni kinacholindwa kwenye Vercel',
          'Kumbukumbu zilizoandaliwa sambamba na shughuli za MetaTrader 5',
          'Mfano wa chati ya mafunzo kwa ajili ya ufafanuzi',
        ],
        designDecisions: [
          'Kuchagua muonekano rahisi unaotilia mkazo uwazi wa mapitio',
          'Kutofautisha mifano ya mafunzo na akaunti halisi kwa uwazi',
          'Kuzingatia nidhamu ya mchakato badala ya ahadi za faida',
        ],
        challenges: [
          'Kufanya uandishi wa kumbukumbu uwe wa haraka kila siku',
          'Kueleza dhana za soko bila kudai uhakika wa faida',
        ],
        solutions: [
          'Kupunguza sehemu za kujaza hadi taarifa muhimu za uamuzi na hatari',
          'Kuweka alama wazi kuwa chati zote za wasifu ni mifano ya elimu',
        ],
        completedItems: [
          'Programu ya PIP MINIMALIST imezinduliwa kwenye Vercel',
          'Somo shirikishi la chati ya XAUUSD limejumuishwa kwenye wasifu',
        ],
        plannedItems: [
          'Kuendelea kuchunguza viashiria maalum na zana za uchambuzi',
          'Hakuna takwimu za faida zisizothibitishwa zinazotolewa',
        ],
        outcomes: [
          'Jukwaa hai linalosaidia utunzaji mzuri wa kumbukumbu',
          'Mtazamo wa uwazi unaojengwa juu ya udhibiti wa hatari',
        ],
      },
    },
  },
  {
    id: 'ai-automation-systems',
    coverImage: '/assets/photos/software-workspace.jpg',
    coverAlt: 'Translucent glass prisms representing structured data pathways',
    technologies: ['LLM Integrations', 'Server Side APIs', 'Python', 'FastAPI', 'TypeScript', 'Automation'],
    localized: {
      en: {
        title: 'AI Automation',
        category: 'AI Applications and Workflows',
        statusLabel: 'Implemented Integrations and Ongoing Research',
        overview:
          'Practical software work combining language model APIs with strict server side boundaries and deterministic validation, clearly separated from ongoing workflow experiments.',
        problem:
          'Raw unvalidated model outputs cannot be trusted directly inside structured software workflows and exposing API keys in client code creates security risks.',
        objectives: [
          'Keep model API calls safely behind server side endpoints',
          'Validate input and output contracts predictably',
          'Explore supervised multi step automation without removing human oversight',
        ],
        roleAndContributions: [
          'Implemented the portfolio server side streaming assistant endpoint',
          'Designed request validation, origin checks and fallback handling',
          'Documented clear boundaries separating shipped integrations from prototypes',
        ],
        approachAndImplementation: [
          'Connected React interfaces to server side API routes using structured contracts',
          'Applied sliding window rate limiting and grounded portfolio context',
          'Evaluated repeatable workflow templates in Python and TypeScript',
        ],
        technologyAndArchitecture: [
          'Server side streaming API endpoint keeping credentials private',
          'Typed TypeScript and Python modules enforcing predictable schemas',
          'Exploratory blueprint patterns for human reviewed workflow steps',
        ],
        designDecisions: [
          'Never place private model keys in browser code',
          'Prefer narrow verifiable tasks over broad autonomous claims',
          'Present completed features honestly alongside early experiments',
        ],
        challenges: [
          'Balancing flexible language model responses with deterministic application rules',
          'Handling network interruptions or unexpected model failures cleanly',
        ],
        solutions: [
          'Wrapped responses in explicit validation and clear fallback error states',
          'Added rate limits and origin checks around server side routes',
        ],
        completedItems: [
          'Live portfolio chat assistant served through a server side streaming endpoint',
          'Input validation, origin verification and rate limiting safeguards',
        ],
        plannedItems: [
          'Ongoing prototyping of event driven triage and structured synthesis pipelines',
          'Exploratory concepts for supervised multi step research workflows',
        ],
        outcomes: [
          'Functional server side AI integration running inside this portfolio without client side key exposure',
          'Reusable engineering pattern separating reliable core APIs from future experiments',
        ],
      },
      es: {
        title: 'AI Automation',
        category: 'Aplicaciones de IA y Flujos',
        statusLabel: 'Integraciones Implementadas e Investigación Activa',
        overview:
          'Trabajo práctico que combina APIs de modelos de lenguaje con límites claros en el servidor y validación determinista, separado de experimentos en curso.',
        problem:
          'Las salidas sin validar no pueden confiarse directamente a sistemas estructurados y exponer claves en el navegador implica riesgos de seguridad.',
        objectives: [
          'Mantener las llamadas a modelos detrás de endpoints del servidor',
          'Validar entradas y salidas con contratos predecibles',
          'Explorar automatización supervisada sin eliminar el control humano',
        ],
        roleAndContributions: [
          'Implementación del asistente en streaming del portafolio desde el servidor',
          'Diseño de validación de peticiones, control de origen y manejo de fallos',
          'Separación clara entre funciones reales y prototipos conceptuales',
        ],
        approachAndImplementation: [
          'Conexión de interfaces React con rutas del servidor mediante contratos claros',
          'Limitación de tasa y contexto acotado del portafolio',
          'Evaluación de plantillas reutilizables en Python y TypeScript',
        ],
        technologyAndArchitecture: [
          'Endpoint de streaming del lado del servidor protegiendo credenciales',
          'Módulos tipados en TypeScript y Python con esquemas claros',
          'Diseño conceptual para pasos revisados por personas',
        ],
        designDecisions: [
          'Nunca incluir claves privadas en código del navegador',
          'Priorizar tareas verificables sobre afirmaciones autónomas exageradas',
          'Presentar con honestidad lo terminado frente a lo experimental',
        ],
        challenges: [
          'Combinar respuestas flexibles de modelos con reglas estrictas de software',
          'Gestionar interrupciones o errores inesperados con claridad',
        ],
        solutions: [
          'Aplicar validación explícita y mensajes claros de alternativa ante fallos',
          'Incorporar límites de uso y comprobación de origen en las rutas',
        ],
        completedItems: [
          'Asistente interactivo del portafolio funcionando mediante streaming en servidor',
          'Validación de entrada, control de origen y límites de solicitudes',
        ],
        plannedItems: [
          'Prototipos en curso para clasificación de eventos y síntesis estructurada',
          'Conceptos exploratorios para flujos supervisados de investigación',
        ],
        outcomes: [
          'Integración funcional de IA en este portafolio sin exponer claves en cliente',
          'Patrón reutilizable que distingue APIs estables de experimentos futuros',
        ],
      },
      fr: {
        title: 'AI Automation',
        category: 'Applications IA et Automatisation',
        statusLabel: 'Intégrations Actives et Recherche en Cours',
        overview:
          'Travaux logiciels combinant API de modèles de langage, frontières serveur strictes et validation déterministe, nettement distingués des pistes expérimentales.',
        problem:
          'Des sorties brutes non validées ne sont pas fiables dans un logiciel structuré et exposer des clés dans le navigateur présente un risque de sécurité.',
        objectives: [
          'Isoler les appels aux modèles derrière des points d’accès serveur',
          'Valider les contrats d’entrée et de sortie de façon prévisible',
          'Explorer une automatisation encadrée sans retirer le contrôle humain',
        ],
        roleAndContributions: [
          'Mise en place de l’assistant conversationnel côté serveur du portfolio',
          'Conception de la validation des requêtes, des contrôles d’origine et du repli',
          'Distinction claire entre fonctions livrées et concepts à venir',
        ],
        approachAndImplementation: [
          'Liaison des interfaces React aux routes serveur via des contrats structurés',
          'Limitation de débit et contexte ancré dans le contenu du portfolio',
          'Expérimentation de modèles réutilisables en Python et TypeScript',
        ],
        technologyAndArchitecture: [
          'Route de streaming côté serveur protégeant les identifiants',
          'Modules typés TypeScript et Python appliquant des schémas stricts',
          'Plans conceptuels pour des étapes soumises à validation humaine',
        ],
        designDecisions: [
          'Ne jamais exposer de clés privées dans le navigateur',
          'Cibler des tâches vérifiables plutôt que des promesses autonomes vagues',
          'Distinguer honnêtement l’existant des expérimentations',
        ],
        challenges: [
          'Concilier la souplesse des modèles avec la rigueur applicative',
          'Gérer proprement les coupures réseau ou erreurs de réponse',
        ],
        solutions: [
          'Encadrer les réponses par des contrôles explicites et des états de repli',
          'Ajouter contrôle d’origine et limitation de fréquence côté serveur',
        ],
        completedItems: [
          'Assistant de discussion actif sur le portfolio via endpoint serveur',
          'Validation des entrées, contrôle d’origine et limitation de requêtes',
        ],
        plannedItems: [
          'Prototypes de tri événementiel et de synthèse structurée',
          'Concepts exploratoires pour des flux de recherche supervisés',
        ],
        outcomes: [
          'Intégration IA fonctionnelle dans ce portfolio sans fuite de clé',
          'Base technique réutilisable séparant l’existant des recherches futures',
        ],
      },
      sw: {
        title: 'AI Automation',
        category: 'Programu za AI na Mtiririko',
        statusLabel: 'Miunganisho Iliyokamilika na Utafiti Unaoendelea',
        overview:
          'Kazi ya vitendo inayounganisha huduma za AI na mipaka salama ya seva pamoja na uthibitisho wa data, ikitofautishwa wazi na majaribio yanayoendelea.',
        problem:
          'Majibu ya AI yasiyokaguliwa hayawezi kuaminiwa moja kwa moja ndani ya mifumo muhimu na kuweka funguo kwenye kivinjari huleta hatari ya usalama.',
        objectives: [
          'Kuweka miunganisho ya AI nyuma ya seva salama',
          'Kuthibitisha data inayotumwa na inayorudi kwa mpangilio',
          'Kuchunguza uotomatishaji unaosimamiwa na binadamu',
        ],
        roleAndContributions: [
          'Kutengeneza huduma ya msaidizi wa mazungumzo upande wa seva',
          'Kuunda ukaguzi wa maombi, uthibitisho wa chanzo na njia mbadala za hitilafu',
          'Kuonyesha tofauti wazi kati ya kazi iliyokamilika na majaribio',
        ],
        approachAndImplementation: [
          'Kuunganisha kiolesura cha React na seva kupitia mikataba safi ya data',
          'Kuweka kikomo cha maombi na muktadha wa wasifu',
          'Kujaribu mifumo ya kazi inayoweza kutumika tena kwa Python na TypeScript',
        ],
        technologyAndArchitecture: [
          'Huduma ya streaming upande wa seva inayolinda funguo za siri',
          'Moduli za TypeScript na Python zenye miundo thabiti',
          'Mchoro wa dhana kwa hatua zinazopitiwa na binadamu',
        ],
        designDecisions: [
          'Kutoweka funguo za siri ndani ya msimbo wa kivinjari',
          'Kuzingatia kazi zinazoweza kuthibitishwa badala ya ahadi zisizo halisi',
          'Kuonyesha kwa uwazi kipi kimekamilika na kipi bado ni jaribio',
        ],
        challenges: [
          'Kulinganisha majibu huru ya AI na sheria thabiti za programu',
          'Kushughulikia hitilafu za mtandao au majibu yasiyotarajiwa',
        ],
        solutions: [
          'Kukagua majibu na kuonyesha ujumbe wazi wakati wa hitilafu',
          'Kuweka vikomo vya maombi na ukaguzi wa chanzo upande wa seva',
        ],
        completedItems: [
          'Msaidizi hai wa mazungumzo anayefanya kazi kupitia seva ya wasifu huu',
          'Uthibitisho wa maombi, ukaguzi wa chanzo na vikomo vya usalama',
        ],
        plannedItems: [
          'Majaribio yanayoendelea ya kupanga matukio na kufupisha taarifa',
          'Dhana za utafiti kwa mtiririko unaosimamiwa na binadamu',
        ],
        outcomes: [
          'Muunganisho halisi wa AI ndani ya wasifu huu bila kufichua funguo',
          'Msingi safi unaotenganisha huduma imara na majaribio yajayo',
        ],
      },
    },
  },
];
