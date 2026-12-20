import { Language } from '../context/LanguageContext';

export type InsightCategoryId =
  | 'ai'
  | 'architecture'
  | 'automation'
  | 'healthtech'
  | 'entrepreneurship'
  | 'projects'
  | 'research';

export type InsightStatus = 'draft' | 'published';

export type ArticleBlock =
  | { type: 'heading'; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'code'; language: string; code: string; caption?: string }
  | { type: 'quote'; text: string };

export interface ArticleReference {
  label: string;
  url: string;
}

export interface InsightLocalizedContent {
  title: string;
  excerpt: string;
  blocks: ArticleBlock[];
}

export interface InsightArticle {
  id: string;
  slug: string;
  status: InsightStatus;
  category: InsightCategoryId;
  /**
   * ISO date string (e.g. '2026-12-20'). Set only when status is 'published'.
   */
  publishedAt?: string;
  /**
   * Estimated reading time in minutes.
   */
  readingTimeMinutes: number;
  /**
   * Optional cover image path (e.g. '/assets/photos/...') and descriptive alt text.
   */
  coverImage?: string;
  coverImageAlt?: string;
  /**
   * Optional verified references and external links. Do not add fabricated citations.
   */
  references?: ArticleReference[];
  localized: Record<Language, InsightLocalizedContent>;
}

/**
 * File-based article registry for Insights & Technical Writing.
 * No external CMS or backend is required.
 *
 * HOW TO ADD OR PUBLISH AN ARTICLE:
 * 1. Copy an entry below (or update one of the existing draft entries).
 * 2. Assign a unique `id` and URL-safe `slug` (accessible at `#insights/<slug>`).
 * 3. Change `status` from `'draft'` to `'published'` only once the article is complete.
 * 4. Add a verified `publishedAt` ISO date (e.g. '2026-12-20') and real `references` if used.
 * 5. Replace the planned outline blocks with full article content across en, es, fr, and sw.
 * 6. Run `npm run verify` and deploy.
 */
export const INSIGHT_CATEGORY_ORDER: InsightCategoryId[] = [
  'ai',
  'architecture',
  'automation',
  'healthtech',
  'entrepreneurship',
  'projects',
  'research',
];

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    id: 'practical-ai-applications',
    slug: 'building-practical-ai-applications',
    status: 'draft',
    category: 'ai',
    readingTimeMinutes: 6,
    localized: {
      en: {
        title: 'Building Practical AI Applications: From Idea to Deployment',
        excerpt:
          'Draft outline exploring how to move an AI concept from problem definition through evaluation, reliability guardrails, and production deployment.',
        blocks: [
          {
            type: 'paragraph',
            text: 'This entry is a planned draft outline. Full article content, verified examples, and technical notes will be written before publication.',
          },
          { type: 'heading', text: 'Planned Structure' },
          {
            type: 'list',
            items: [
              'Framing a real problem before selecting a model or framework.',
              'Separating prompt design, structured validation, and application state.',
              'Testing edge cases, latency trade-offs, and failure fallbacks.',
              'Deploying safely with server-side secret handling and clear user feedback.',
            ],
          },
          { type: 'heading', text: 'Illustrative Contract Pattern' },
          {
            type: 'code',
            language: 'typescript',
            caption: 'Outline example — generic response envelope shape (not tied to a specific benchmark).',
            code: `interface AiTaskResult<T> {\n  ok: boolean;\n  data?: T;\n  fallbackReason?: string;\n}`,
          },
        ],
      },
      es: {
        title: 'Construyendo Aplicaciones Prácticas de IA: De la Idea al Despliegue',
        excerpt:
          'Borrador que explora cómo llevar un concepto de IA desde la definición del problema hasta la evaluación, la fiabilidad y el despliegue.',
        blocks: [
          {
            type: 'paragraph',
            text: 'Esta entrada es un esquema en borrador. El contenido completo, ejemplos verificados y notas técnicas se redactarán antes de su publicación.',
          },
          { type: 'heading', text: 'Estructura Planificada' },
          {
            type: 'list',
            items: [
              'Definir un problema real antes de elegir un modelo o framework.',
              'Separar el diseño de prompts, la validación estructurada y el estado de la aplicación.',
              'Probar casos límite, latencia y alternativas ante fallos.',
              'Desplegar con seguridad gestionando claves en el servidor y retroalimentación clara.',
            ],
          },
          { type: 'heading', text: 'Patrón Ilustrativo de Respuesta' },
          {
            type: 'code',
            language: 'typescript',
            caption: 'Ejemplo conceptual genérico de estructura de respuesta.',
            code: `interface AiTaskResult<T> {\n  ok: boolean;\n  data?: T;\n  fallbackReason?: string;\n}`,
          },
        ],
      },
      fr: {
        title: 'Concevoir des Applications IA Pratiques : De l’Idée au Déploiement',
        excerpt:
          'Brouillon explorant le passage d’une idée IA à la définition du problème, l’évaluation, la fiabilité et le déploiement en production.',
        blocks: [
          {
            type: 'paragraph',
            text: 'Cet article est un plan provisoire (brouillon). Le contenu complet, les exemples vérifiés et les notes techniques seront rédigés avant publication.',
          },
          { type: 'heading', text: 'Structure Prévue' },
          {
            type: 'list',
            items: [
              'Formuler un problème concret avant de choisir un modèle ou un outil.',
              'Séparer les instructions, la validation structurée et l’état applicatif.',
              'Tester les cas limites, la latence et les solutions de repli.',
              'Déployer en sécurité avec gestion des clés côté serveur et retour utilisateur clair.',
            ],
          },
          { type: 'heading', text: 'Schéma de Réponse Illustratif' },
          {
            type: 'code',
            language: 'typescript',
            caption: 'Exemple générique illustrant une structure de résultat.',
            code: `interface AiTaskResult<T> {\n  ok: boolean;\n  data?: T;\n  fallbackReason?: string;\n}`,
          },
        ],
      },
      sw: {
        title: 'Kujenga Programu Vitendo za AI: Kutoka Wazo hadi Uzinduzi',
        excerpt:
          'Rasimu ya makala inayochunguza jinsi ya kupeleka wazo la AI kutoka kutambua tatizo hadi tathmini, uaminifu na uzinduzi rasmi.',
        blocks: [
          {
            type: 'paragraph',
            text: 'Hii ni rasimu ya mpangilio wa makala. Maudhui kamili, mifano iliyothibitishwa na maelezo ya kiufundi yataandikwa kabla ya kuchapishwa.',
          },
          { type: 'heading', text: 'Mpangilio Unaopangwa' },
          {
            type: 'list',
            items: [
              'Kuelewa tatizo halisi kabla ya kuchagua mfumo au zana ya AI.',
              'Kutenganisha maagizo (prompts), uthibitisho wa muundo na hali ya programu.',
              'Kupima hali ngumu, kasi ya majibu na njia mbadala wakati wa hitilafu.',
              'Kuzindua kwa usalama kwa kuhifadhi funguo upande wa seva.',
            ],
          },
          { type: 'heading', text: 'Mfano wa Muundo wa Majibu' },
          {
            type: 'code',
            language: 'typescript',
            caption: 'Mfano wa jumla wa muundo wa matokeo (si kipimo halisi).',
            code: `interface AiTaskResult<T> {\n  ok: boolean;\n  data?: T;\n  fallbackReason?: string;\n}`,
          },
        ],
      },
    },
  },
  {
    id: 'ai-agents-intelligent-automation',
    slug: 'understanding-ai-agents-and-intelligent-automation',
    status: 'draft',
    category: 'automation',
    readingTimeMinutes: 7,
    localized: {
      en: {
        title: 'Understanding AI Agents and Intelligent Automation',
        excerpt:
          'Draft outline examining where deterministic automation excels, where tool-using workflows help, and how to keep human oversight clear.',
        blocks: [
          {
            type: 'paragraph',
            text: 'This entry is a planned draft outline. Detailed analysis and practical examples will be added prior to publication.',
          },
          { type: 'heading', text: 'Planned Structure' },
          {
            type: 'list',
            items: [
              'Distinguishing fixed rule-based scripts from adaptive agentic workflows.',
              'Defining narrow tool permissions, input checks, and bounded execution steps.',
              'Recognizing when human review should remain mandatory.',
              'Observing workflow outcomes without over-automating critical decisions.',
            ],
          },
        ],
      },
      es: {
        title: 'Comprendiendo los Agentes de IA y la Automatización Inteligente',
        excerpt:
          'Borrador que analiza cuándo conviene la automatización determinista, dónde aportan valor los flujos con herramientas y cómo mantener supervisión humana.',
        blocks: [
          {
            type: 'paragraph',
            text: 'Esta entrada es un esquema en borrador. El análisis detallado y los ejemplos prácticos se añadirán antes de publicar.',
          },
          { type: 'heading', text: 'Estructura Planificada' },
          {
            type: 'list',
            items: [
              'Distinguir entre scripts deterministas y flujos basados en agentes.',
              'Definir permisos acotados, validación de entradas y pasos limitados.',
              'Identificar cuándo la revisión humana debe seguir siendo obligatoria.',
              'Evaluar resultados sin sobreautomatizar decisiones críticas.',
            ],
          },
        ],
      },
      fr: {
        title: 'Comprendre les Agents IA et l’Automatisation Intelligente',
        excerpt:
          'Brouillon examinant la place de l’automatisation déterministe, l’apport des flux outillés et le maintien d’une supervision humaine claire.',
        blocks: [
          {
            type: 'paragraph',
            text: 'Cet article est un plan provisoire (brouillon). L’analyse détaillée et les exemples concrets seront ajoutés avant publication.',
          },
          { type: 'heading', text: 'Structure Prévue' },
          {
            type: 'list',
            items: [
              'Distinguer les scripts à règles fixes des flux agentiques adaptatifs.',
              'Limiter les permissions d’outils, valider les entrées et borner les étapes.',
              'Déterminer les situations où la validation humaine reste indispensable.',
              'Suivre les résultats sans automatiser excessivement les décisions sensibles.',
            ],
          },
        ],
      },
      sw: {
        title: 'Kuelewa Mawakala wa AI na Mifumo Janja ya Kiotomatiki',
        excerpt:
          'Rasimu inayochambua tofauti kati ya uotomatishaji wa kawaida na mtiririko wa mawakala wa AI, pamoja na umuhimu wa usimamizi wa binadamu.',
        blocks: [
          {
            type: 'paragraph',
            text: 'Hii ni rasimu ya mpangilio wa makala. Uchambuzi wa kina na mifano halisi itaongezwa kabla ya kuchapishwa.',
          },
          { type: 'heading', text: 'Mpangilio Unaopangwa' },
          {
            type: 'list',
            items: [
              'Kutofautisha mifumo ya sheria thabiti na mtiririko wa kazi wa mawakala wa AI.',
              'Kuweka mipaka ya ruhusa, ukaguzi wa data na hatua zilizodhibitiwa.',
              'Kutambua maamuzi yanayohitaji ukaguzi wa binadamu.',
              'Kufuatilia matokeo bila kuachia maamuzi nyeti kwa mashine pekee.',
            ],
          },
        ],
      },
    },
  },
  {
    id: 'reliable-database-driven-apps',
    slug: 'designing-reliable-database-driven-applications',
    status: 'draft',
    category: 'architecture',
    readingTimeMinutes: 8,
    localized: {
      en: {
        title: 'Designing Reliable Database-Driven Applications',
        excerpt:
          'Draft outline covering schema design, data integrity, error handling, and maintainable API boundaries for full-stack software.',
        blocks: [
          {
            type: 'paragraph',
            text: 'This entry is a planned draft outline. Code walkthroughs and architecture notes will be authored before publication.',
          },
          { type: 'heading', text: 'Planned Structure' },
          {
            type: 'list',
            items: [
              'Modeling entities and constraints cleanly before building user interfaces.',
              'Using parameterized queries, validation schemas, and predictable error contracts.',
              'Designing safe pagination, indexing basics, and backward-compatible migrations.',
              'Planning backup, access control, and empty/failure UI states from day one.',
            ],
          },
        ],
      },
      es: {
        title: 'Diseño de Aplicaciones Fiables Basadas en Bases de Datos',
        excerpt:
          'Borrador sobre diseño de esquemas, integridad de datos, manejo de errores y fronteras de API mantenibles en aplicaciones full-stack.',
        blocks: [
          {
            type: 'paragraph',
            text: 'Esta entrada es un esquema en borrador. Los recorridos de código y notas de arquitectura se redactarán antes de publicar.',
          },
          { type: 'heading', text: 'Estructura Planificada' },
          {
            type: 'list',
            items: [
              'Modelar entidades y restricciones con claridad antes de diseñar la interfaz.',
              'Usar consultas parametrizadas, validación y contratos de error predecibles.',
              'Aplicar paginación segura, índices básicos y migraciones compatibles.',
              'Planificar copias de seguridad, control de acceso y estados vacíos o de fallo.',
            ],
          },
        ],
      },
      fr: {
        title: 'Concevoir des Applications Fiables Pilotées par Base de Données',
        excerpt:
          'Brouillon couvrant la modélisation de schéma, l’intégrité des données, la gestion des erreurs et des API maintenables.',
        blocks: [
          {
            type: 'paragraph',
            text: 'Cet article est un plan provisoire (brouillon). Les exemples de code et notes d’architecture seront ajoutés avant publication.',
          },
          { type: 'heading', text: 'Structure Prévue' },
          {
            type: 'list',
            items: [
              'Modéliser proprement les entités et contraintes avant l’interface utilisateur.',
              'Utiliser des requêtes paramétrées, une validation stricte et des erreurs claires.',
              'Mettre en place pagination, indexation de base et migrations compatibles.',
              'Prévoir sauvegardes, contrôle d’accès et états d’absence ou d’erreur.',
            ],
          },
        ],
      },
      sw: {
        title: 'Kubuni Programu Imara Zinazotegemea Hifadhidata',
        excerpt:
          'Rasimu inayohusu muundo wa hifadhidata, uadilifu wa taarifa, ushughulikiaji wa hitilafu na mipaka safi ya API.',
        blocks: [
          {
            type: 'paragraph',
            text: 'Hii ni rasimu ya mpangilio wa makala. Mifano ya msimbo na maelezo ya usanifu yataandikwa kabla ya kuchapishwa.',
          },
          { type: 'heading', text: 'Mpangilio Unaopangwa' },
          {
            type: 'list',
            items: [
              'Kuunda muundo safi wa jedwali na masharti kabla ya kujenga kiolesura.',
              'Kutumia maswali yaliyodhibitiwa, uthibitisho wa data na ujumbe wazi wa makosa.',
              'Kupanga mgawanyo wa kurasa, faharasa na mabadiliko salama ya hifadhidata.',
              'Kuzingatia nakala rudufu, udhibiti wa ruhusa na hali za hitilafu.',
            ],
          },
        ],
      },
    },
  },
  {
    id: 'digital-health-pharmaceutical-practice',
    slug: 'digital-health-and-the-future-of-pharmaceutical-practice',
    status: 'draft',
    category: 'healthtech',
    readingTimeMinutes: 7,
    localized: {
      en: {
        title: 'Digital Health and the Future of Pharmaceutical Practice',
        excerpt:
          'Draft outline exploring how clinical software, decision-support safeguards, and structured drug-safety workflows support pharmacy care.',
        blocks: [
          {
            type: 'paragraph',
            text: 'This entry is a planned draft outline. Verified clinical literature references and domain insights will be added before publication. This site does not present clinical advice.',
          },
          { type: 'heading', text: 'Planned Structure' },
          {
            type: 'list',
            items: [
              'Where digital tools assist information organization and medication-safety review.',
              'Why explainability and qualified professional judgment remain central.',
              'Privacy, consent, and data-minimization expectations in digital health.',
              'Building usable clinical interfaces for busy real-world environments.',
            ],
          },
        ],
      },
      es: {
        title: 'Salud Digital y el Futuro de la Práctica Farmacéutica',
        excerpt:
          'Borrador sobre cómo el software clínico, los resguardos de apoyo a la decisión y los flujos de seguridad farmacológica apoyan el cuidado farmacéutico.',
        blocks: [
          {
            type: 'paragraph',
            text: 'Esta entrada es un esquema en borrador. Las referencias clínicas verificadas se añadirán antes de publicar. Este sitio no ofrece consejo médico.',
          },
          { type: 'heading', text: 'Estructura Planificada' },
          {
            type: 'list',
            items: [
              'Dónde ayudan las herramientas digitales a organizar la información de seguridad farmacológica.',
              'Por qué la trazabilidad y el criterio profesional siguen siendo esenciales.',
              'Privacidad, consentimiento y minimización de datos en salud digital.',
              'Diseño de interfaces clínicas claras para entornos reales exigentes.',
            ],
          },
        ],
      },
      fr: {
        title: 'Santé Numérique et Avenir de la Pratique Pharmaceutique',
        excerpt:
          'Brouillon explorant le rôle des logiciels cliniques et de la sécurisation des workflows médicamenteux en pharmacie.',
        blocks: [
          {
            type: 'paragraph',
            text: 'Cet article est un plan provisoire (brouillon). Des références cliniques vérifiées seront ajoutées avant publication. Ce site ne constitue pas un avis médical.',
          },
          { type: 'heading', text: 'Structure Prévue' },
          {
            type: 'list',
            items: [
              'Comment les outils numériques facilitent l’organisation et la revue de sécurité médicamenteuse.',
              'Pourquoi la transparence et le jugement des professionnels restent centraux.',
              'Confidentialité, consentement et minimisation des données de santé.',
              'Concevoir des interfaces cliniques claires pour le terrain.',
            ],
          },
        ],
      },
      sw: {
        title: 'Afya ya Kidijitali na Mustakabali wa Taaluma ya Famasia',
        excerpt:
          'Rasimu inayochunguza jinsi programu za kitabibu na mtiririko wa usalama wa dawa zinavyoweza kusaidia huduma za famasia.',
        blocks: [
          {
            type: 'paragraph',
            text: 'Hii ni rasimu ya mpangilio wa makala. Marejeleo yaliyothibitishwa ya kitabibu yataongezwa kabla ya kuchapishwa. Tovuti hii haitoi ushauri wa kimatibabu.',
          },
          { type: 'heading', text: 'Mpangilio Unaopangwa' },
          {
            type: 'list',
            items: [
              'Maeneo ambapo zana za kidijitali husaidia kupanga taarifa na ukaguzi wa usalama wa dawa.',
              'Kwa nini uwazi na uamuzi wa mtaalamu wa afya hubaki kuwa msingi.',
              'Faragha, idhini na kupunguza ukusanyaji wa data katika afya ya kidijitali.',
              'Kubuni violesura rahisi kutumia katika mazingira halisi ya kazi.',
            ],
          },
        ],
      },
    },
  },
  {
    id: 'lessons-from-building-software-projects',
    slug: 'lessons-learned-from-building-real-world-software-projects',
    status: 'draft',
    category: 'projects',
    readingTimeMinutes: 5,
    localized: {
      en: {
        title: 'Lessons Learned from Building Real-World Software Projects',
        excerpt:
          'Draft outline prepared to document practical engineering reflections, trade-offs, and maintenance habits from actual builds.',
        blocks: [
          {
            type: 'paragraph',
            text: 'This entry is a planned draft outline. Specific, firsthand project reflections will be written directly by the author before publication.',
          },
          { type: 'heading', text: 'Planned Structure' },
          {
            type: 'list',
            items: [
              'Scoping small, shippable milestones instead of over-building early.',
              'Keeping accessibility, responsiveness, and clear navigation non-negotiable.',
              'Managing technical debt, documentation, and predictable verification checks.',
              'Communicating project limitations honestly alongside strengths.',
            ],
          },
        ],
      },
      es: {
        title: 'Lecciones Aprendidas al Construir Proyectos de Software Reales',
        excerpt:
          'Borrador preparado para documentar reflexiones prácticas de ingeniería, compromisos técnicos y hábitos de mantenimiento.',
        blocks: [
          {
            type: 'paragraph',
            text: 'Esta entrada es un esquema en borrador. Las reflexiones personales sobre proyectos reales se redactarán antes de publicar.',
          },
          { type: 'heading', text: 'Estructura Planificada' },
          {
            type: 'list',
            items: [
              'Definir entregables pequeños y útiles en lugar de sobreconstruir al inicio.',
              'Tratar la accesibilidad, el diseño adaptable y la navegación clara como base.',
              'Gestionar deuda técnica, documentación y verificaciones periódicas.',
              'Comunicar las limitaciones de cada proyecto con honestidad.',
            ],
          },
        ],
      },
      fr: {
        title: 'Leçons Tirées de la Création de Projets Logiciels Concrets',
        excerpt:
          'Brouillon destiné à documenter des retours d’expérience concrets en ingénierie, compromis techniques et maintenance.',
        blocks: [
          {
            type: 'paragraph',
            text: 'Cet article est un plan provisoire (brouillon). Les retours d’expérience réels seront rédigés par l’auteur avant publication.',
          },
          { type: 'heading', text: 'Structure Prévue' },
          {
            type: 'list',
            items: [
              'Découper en étapes livrables plutôt que sur-concevoir trop tôt.',
              'Faire de l’accessibilité, du responsive et de la clarté de navigation des acquis.',
              'Maîtriser la dette technique, la documentation et les vérifications.',
              'Présenter honnêtement les limites autant que les réussites d’un projet.',
            ],
          },
        ],
      },
      sw: {
        title: 'Masomo Kutokana na Kujenga Miradi Halisi ya Programu',
        excerpt:
          'Rasimu iliyoandaliwa kurekodi tafakari za vitendo za uhandisi, maamuzi ya kiufundi na tabia za utunzaji wa mifumo.',
        blocks: [
          {
            type: 'paragraph',
            text: 'Hii ni rasimu ya mpangilio wa makala. Tafakari halisi za mwandishi kuhusu miradi zitaandikwa kabla ya kuchapishwa.',
          },
          { type: 'heading', text: 'Mpangilio Unaopangwa' },
          {
            type: 'list',
            items: [
              'Kuweka malengo madogo yanayokamilika badala ya kujenga kupita kiasi mapema.',
              'Kuhakikisha ufikivu, mwonekano wa simu na urambazaji wazi ni msingi.',
              'Kudhibiti deni la kiufundi, nyaraka na ukaguzi wa mara kwa mara.',
              'Kueleza mipaka ya mradi kwa uwazi pamoja na mafanikio yake.',
            ],
          },
        ],
      },
    },
  },
];
