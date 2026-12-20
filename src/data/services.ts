import { Language } from '../context/LanguageContext';

export type ServiceId =
  | 'web-app-development'
  | 'ai-powered-applications'
  | 'workflow-automation'
  | 'database-backend-development';

export interface ServiceLocalizedContent {
  title: string;
  description: string;
  deliverables: string[];
  enquirySubject: string;
}

export interface ServiceItem {
  id: ServiceId;
  localized: Record<Language, ServiceLocalizedContent>;
}

/**
 * Services offered using concise, grounded descriptions without unverified claims.
 * Each enquiry action connects directly to the existing contact section workflow.
 */
export const SERVICE_ITEMS: ServiceItem[] = [
  {
    id: 'web-app-development',
    localized: {
      en: {
        title: 'Website and Application Development',
        description:
          'Building professional, responsive websites and practical digital applications.',
        deliverables: [
          'Responsive portfolio and informational websites',
          'Interactive web applications in React and TypeScript',
          'Accessible navigation and mobile friendly interfaces',
          'Clean deployment setups for modern web hosting',
        ],
        enquirySubject: 'Service Enquiry: Website and Application Development',
      },
      es: {
        title: 'Desarrollo de Sitios Web y Aplicaciones',
        description:
          'Creación de sitios web profesionales adaptables y aplicaciones digitales prácticas.',
        deliverables: [
          'Sitios web informativos y portafolios adaptables',
          'Aplicaciones web interactivas con React y TypeScript',
          'Navegación accesible e interfaces preparadas para móvil',
          'Despliegues limpios en plataformas modernas',
        ],
        enquirySubject: 'Consulta de Servicio: Desarrollo de Sitios Web y Aplicaciones',
      },
      fr: {
        title: 'Développement de Sites Web et Applications',
        description:
          'Création de sites web professionnels adaptatifs et d’applications numériques pratiques.',
        deliverables: [
          'Sites vitrines et portfolios adaptatifs',
          'Applications web interactives avec React et TypeScript',
          'Navigation accessible et interfaces pensées pour mobile',
          'Déploiements propres sur des hébergements web modernes',
        ],
        enquirySubject: 'Demande de Service : Développement Web et Applications',
      },
      sw: {
        title: 'Utengenezaji wa Tovuti na Programu',
        description:
          'Kujenga tovuti za kitaaluma zinazofaa vifaa vyote na programu vitendo za kidijitali.',
        deliverables: [
          'Tovuti za taarifa na wasifu zinazofaa simu na kompyuta',
          'Programu shirikishi za mtandaoni kwa React na TypeScript',
          'Urambazaji unaofikiwa kwa urahisi na muonekano safi',
          'Mipangilio bora ya uzinduzi wa tovuti mtandaoni',
        ],
        enquirySubject: 'Swali la Huduma: Utengenezaji wa Tovuti na Programu',
      },
    },
  },
  {
    id: 'ai-powered-applications',
    localized: {
      en: {
        title: 'AI Powered Applications',
        description:
          'Developing useful AI driven tools and intelligent applications that solve real problems.',
        deliverables: [
          'Server side language model integrations with safe API handling',
          'Structured prompt outputs with validation checks',
          'Assistant interfaces grounded in clear domain content',
          'Practical safeguards for failure states and human review',
        ],
        enquirySubject: 'Service Enquiry: AI Powered Applications',
      },
      es: {
        title: 'Aplicaciones Impulsadas por IA',
        description:
          'Desarrollo de herramientas útiles con inteligencia artificial para resolver problemas concretos.',
        deliverables: [
          'Integraciones de modelos de lenguaje desde el servidor',
          'Salidas estructuradas con validación de datos',
          'Interfaces de asistencia basadas en contenido claro',
          'Controles prácticos ante errores y revisión humana',
        ],
        enquirySubject: 'Consulta de Servicio: Aplicaciones Impulsadas por IA',
      },
      fr: {
        title: 'Applications Alimentées par l’IA',
        description:
          'Développement d’outils utiles appuyés sur l’intelligence artificielle pour répondre à des besoins concrets.',
        deliverables: [
          'Intégrations de modèles de langage côté serveur',
          'Réponses structurées avec validation des données',
          'Interfaces d’assistance ancrées dans un contenu vérifié',
          'Garde fous pratiques pour la gestion d’erreur et le contrôle humain',
        ],
        enquirySubject: 'Demande de Service : Applications IA',
      },
      sw: {
        title: 'Programu Zinazoendeshwa na AI',
        description:
          'Kuunda zana muhimu za akili bandia zinazotatua changamoto halisi kwa vitendo.',
        deliverables: [
          'Muunganisho salama wa mifumo ya AI upande wa seva',
          'Majibu yenye muundo maalum na ukaguzi wa data',
          'Violesura vya usaidizi vinavyoegemea taarifa sahihi',
          'Mifumo ya usalama kwa hitilafu na mapitio ya binadamu',
        ],
        enquirySubject: 'Swali la Huduma: Programu Zinazoendeshwa na AI',
      },
    },
  },
  {
    id: 'workflow-automation',
    localized: {
      en: {
        title: 'Workflow Automation',
        description:
          'Helping businesses simplify repetitive processes through intelligent automation.',
        deliverables: [
          'Structured data intake and routing workflows',
          'Automated formatting and summary pipelines',
          'Connections between existing web tools and APIs',
          'Clear human approval steps for sensitive actions',
        ],
        enquirySubject: 'Service Enquiry: Workflow Automation',
      },
      es: {
        title: 'Automatización de Procesos',
        description:
          'Ayudando a simplificar tareas repetitivas mediante flujos de automatización inteligentes.',
        deliverables: [
          'Flujos estructurados de recepción y enrutamiento de datos',
          'Procesos automatizados de formato y síntesis',
          'Conexiones entre herramientas web y API existentes',
          'Pasos claros de aprobación humana para acciones sensibles',
        ],
        enquirySubject: 'Consulta de Servicio: Automatización de Procesos',
      },
      fr: {
        title: 'Automatisation des Flux',
        description:
          'Aider à simplifier les tâches répétitives grâce à une automatisation claire et fiable.',
        deliverables: [
          'Flux structurés de collecte et d’orientation des données',
          'Chaînes automatisées de mise en forme et de synthèse',
          'Connexions entre outils web et API existants',
          'Étapes explicites de validation humaine pour les actions sensibles',
        ],
        enquirySubject: 'Demande de Service : Automatisation des Flux',
      },
      sw: {
        title: 'Uotomatishaji wa Kazi',
        description:
          'Kusaidia kurahisisha kazi zinazojirudia kupitia mifumo bora ya kiotomatiki.',
        deliverables: [
          'Mtiririko wa kupokea na kupanga taarifa kiotomatiki',
          'Mifumo ya kupanga na kufupisha data kwa mpangilio',
          'Kuunganisha zana za mtandaoni na API zilizopo',
          'Hatua wazi za idhini ya binadamu kwa maamuzi nyeti',
        ],
        enquirySubject: 'Swali la Huduma: Uotomatishaji wa Kazi',
      },
    },
  },
  {
    id: 'database-backend-development',
    localized: {
      en: {
        title: 'Database and Backend Development',
        description:
          'Building reliable application backends, database systems and API integrations.',
        deliverables: [
          'Relational schema modeling with PostgreSQL',
          'Typed REST API endpoints using Python and FastAPI',
          'Input validation and predictable error handling',
          'Server side integration layers connecting web apps and data',
        ],
        enquirySubject: 'Service Enquiry: Database and Backend Development',
      },
      es: {
        title: 'Desarrollo de Bases de Datos y Backend',
        description:
          'Construcción de servidores fiables, sistemas de bases de datos e integraciones de API.',
        deliverables: [
          'Modelado relacional de esquemas con PostgreSQL',
          'Endpoints REST tipados con Python y FastAPI',
          'Validación de entradas y manejo predecible de errores',
          'Capas de integración entre aplicaciones web y datos',
        ],
        enquirySubject: 'Consulta de Servicio: Desarrollo de Bases de Datos y Backend',
      },
      fr: {
        title: 'Développement Base de Données et Backend',
        description:
          'Construction de serveurs fiables, de bases de données structurées et d’intégrations API.',
        deliverables: [
          'Modélisation relationnelle avec PostgreSQL',
          'Points d’accès REST typés avec Python et FastAPI',
          'Validation des entrées et gestion claire des erreurs',
          'Couches d’intégration entre applications web et données',
        ],
        enquirySubject: 'Demande de Service : Base de Données et Backend',
      },
      sw: {
        title: 'Utengenezaji wa Hifadhidata na Backend',
        description:
          'Kujenga mifumo imara ya nyuma, hifadhidata na miunganisho ya API.',
        deliverables: [
          'Muundo safi wa hifadhidata kwa PostgreSQL',
          'Huduma za REST API kwa Python na FastAPI',
          'Uthibitisho wa taarifa na ushughulikiaji wazi wa hitilafu',
          'Muunganisho salama kati ya programu na hifadhidata',
        ],
        enquirySubject: 'Swali la Huduma: Hifadhidata na Backend',
      },
    },
  },
];
