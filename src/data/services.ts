import { Language } from '../context/LanguageContext';

export type ServiceId =
  | 'web-app-development'
  | 'ai-powered-applications'
  | 'workflow-automation'
  | 'database-backend-development'
  | 'digital-health-solutions';

export interface ServiceLocalizedContent {
  title: string;
  description: string;
  focusPoints: string[];
}

export interface ServiceItem {
  id: ServiceId;
  index: string;
  localized: Record<Language, ServiceLocalizedContent>;
}

/**
 * Concise service entries structured to match the Journey section listing format.
 * Copy uses natural language with zero hyphens joining words, decorative dots or Oxford commas.
 */
export const SERVICE_ITEMS: ServiceItem[] = [
  {
    id: 'web-app-development',
    index: '01',
    localized: {
      en: {
        title: 'Website and Application Development',
        description:
          'Building clear, responsive websites and practical digital applications shaped for mobile and desktop screens.',
        focusPoints: [
          'Responsive Websites',
          'React and TypeScript',
          'Accessible Interfaces',
        ],
      },
      es: {
        title: 'Desarrollo de Sitios Web y Aplicaciones',
        description:
          'Creación de sitios web claros y aplicaciones digitales prácticas adaptadas a pantallas móviles y de escritorio.',
        focusPoints: [
          'Sitios Adaptables',
          'React y TypeScript',
          'Interfaces Accesibles',
        ],
      },
      fr: {
        title: 'Développement de Sites Web et Applications',
        description:
          'Création de sites web clairs et d’applications numériques pratiques adaptés aux écrans mobiles et de bureau.',
        focusPoints: [
          'Sites Adaptatifs',
          'React et TypeScript',
          'Interfaces Accessibles',
        ],
      },
      sw: {
        title: 'Utengenezaji wa Tovuti na Programu',
        description:
          'Kujenga tovuti zilizo wazi na programu vitendo za kidijitali zinazofanya kazi vizuri kwenye simu na kompyuta.',
        focusPoints: [
          'Tovuti Zinazobadilika',
          'React na TypeScript',
          'Violesura Rahisi',
        ],
      },
    },
  },
  {
    id: 'ai-powered-applications',
    index: '02',
    localized: {
      en: {
        title: 'AI Powered Applications',
        description:
          'Developing focused AI tools and intelligent software applications with safe server side integration and clear human oversight.',
        focusPoints: [
          'Model Integrations',
          'Structured Outputs',
          'Human Oversight',
        ],
      },
      es: {
        title: 'Aplicaciones Impulsadas por IA',
        description:
          'Desarrollo de herramientas útiles con inteligencia artificial mediante integración segura en servidor y revisión humana clara.',
        focusPoints: [
          'Integración de Modelos',
          'Salidas Estructuradas',
          'Supervisión Humana',
        ],
      },
      fr: {
        title: 'Applications Alimentées par l’IA',
        description:
          'Développement d’outils utiles appuyés sur l’intelligence artificielle avec intégration serveur sécurisée et contrôle humain clair.',
        focusPoints: [
          'Intégration de Modèles',
          'Réponses Structurées',
          'Contrôle Humain',
        ],
      },
      sw: {
        title: 'Programu Zinazoendeshwa na AI',
        description:
          'Kuunda zana muhimu za akili bandia zenye muunganisho salama wa seva na uangalizi wa wazi wa binadamu.',
        focusPoints: [
          'Muunganisho wa AI',
          'Majibu Yenye Muundo',
          'Uangalizi wa Binadamu',
        ],
      },
    },
  },
  {
    id: 'workflow-automation',
    index: '03',
    localized: {
      en: {
        title: 'Workflow Automation',
        description:
          'Simplifying repetitive digital processes through reliable automated pipelines connecting tools, data and review steps.',
        focusPoints: [
          'Data Intake Flows',
          'Tool Connections',
          'Approval Steps',
        ],
      },
      es: {
        title: 'Automatización de Procesos',
        description:
          'Simplificación de tareas digitales repetitivas mediante flujos fiables que conectan herramientas, datos y pasos de revisión.',
        focusPoints: [
          'Flujos de Datos',
          'Conexión de Herramientas',
          'Pasos de Aprobación',
        ],
      },
      fr: {
        title: 'Automatisation des Flux',
        description:
          'Simplification des tâches numériques répétitives grâce à des flux fiables reliant outils, données et étapes de validation.',
        focusPoints: [
          'Collecte de Données',
          'Outils Connectés',
          'Étapes de Validation',
        ],
      },
      sw: {
        title: 'Uotomatishaji wa Kazi',
        description:
          'Kurahisisha kazi za kidijitali zinazojirudia kupitia mifumo imara inayounganisha zana, data na hatua za ukaguzi.',
        focusPoints: [
          'Mtiririko wa Data',
          'Muunganisho wa Zana',
          'Hatua za Idhini',
        ],
      },
    },
  },
  {
    id: 'database-backend-development',
    index: '04',
    localized: {
      en: {
        title: 'Database and Backend Development',
        description:
          'Architecting structured relational databases, clean APIs and dependable server side foundations for modern web software.',
        focusPoints: [
          'PostgreSQL Schemas',
          'Python and FastAPI',
          'API Validation',
        ],
      },
      es: {
        title: 'Desarrollo de Bases de Datos y Backend',
        description:
          'Diseño de bases de datos relacionales estructuradas, APIs limpias y cimientos fiables de servidor para software web moderno.',
        focusPoints: [
          'Esquemas PostgreSQL',
          'Python y FastAPI',
          'Validación de APIs',
        ],
      },
      fr: {
        title: 'Développement Base de Données et Backend',
        description:
          'Conception de bases relationnelles structurées, d’API propres et de fondations serveur fiables pour le logiciel web moderne.',
        focusPoints: [
          'Schémas PostgreSQL',
          'Python et FastAPI',
          'Validation d’API',
        ],
      },
      sw: {
        title: 'Utengenezaji wa Hifadhidata na Backend',
        description:
          'Kujenga hifadhidata zilizopangwa vyema, API safi na misingi imara ya seva kwa programu za kisasa za mtandaoni.',
        focusPoints: [
          'Hifadhidata za PostgreSQL',
          'Python na FastAPI',
          'Uthibitisho wa API',
        ],
      },
    },
  },
  {
    id: 'digital-health-solutions',
    index: '05',
    localized: {
      en: {
        title: 'Digital Health Solutions',
        description:
          'Applying pharmaceutical sciences knowledge alongside software engineering to design thoughtful tools that support medication safety and clinical workflows.',
        focusPoints: [
          'Clinical Support Tools',
          'Medication Safety',
          'Evidence Guided Logic',
        ],
      },
      es: {
        title: 'Soluciones de Salud Digital',
        description:
          'Aplicación de conocimientos en ciencias farmacéuticas junto con ingeniería de software para diseñar herramientas que apoyen la seguridad de medicamentos y los flujos clínicos.',
        focusPoints: [
          'Apoyo Clínico',
          'Seguridad Farmacológica',
          'Lógica Basada en Evidencia',
        ],
      },
      fr: {
        title: 'Solutions de Santé Numérique',
        description:
          'Alliance des sciences pharmaceutiques et du génie logiciel pour concevoir des outils réfléchis soutenant la sécurité médicamenteuse et les parcours cliniques.',
        focusPoints: [
          'Aide Clinique',
          'Sécurité Médicamenteuse',
          'Logique Fondée sur les Preuves',
        ],
      },
      sw: {
        title: 'Suluhisho za Afya ya Kidijitali',
        description:
          'Kutumia ujuzi wa sayansi ya famasia pamoja na uhandisi wa programu kubuni zana zinazosaidia usalama wa dawa na kazi za kitabibu.',
        focusPoints: [
          'Zana za Kitabibu',
          'Usalama wa Dawa',
          'Mantiki ya Ushahidi',
        ],
      },
    },
  },
];
