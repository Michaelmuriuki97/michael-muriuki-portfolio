import { Language } from '../context/LanguageContext';

export type DevelopmentCategoryId =
  | 'academic'
  | 'certifications'
  | 'training'
  | 'ongoing';

export type DevelopmentStatus = 'completed' | 'in_progress';

export interface DevelopmentLocalizedText {
  title: string;
  institution: string;
  description: string;
}

export interface DevelopmentEntry {
  id: string;
  category: DevelopmentCategoryId;
  status: DevelopmentStatus;
  /**
   * Optional verified completion date or year (e.g. '2025' or 'Nov 2026').
   * Leave undefined until confirmed; unverified entries display a localized pending label.
   */
  date?: string;
  /**
   * Optional URL to a genuine issued certificate or credential verification page.
   * Only rendered when supplied.
   */
  certificateUrl?: string;
  /**
   * Set to true for editable template rows that do not yet contain verified credentials.
   * Remove this flag once replaced with real, confirmed information.
   */
  isPlaceholder?: boolean;
  localized: Record<Language, DevelopmentLocalizedText>;
}

/**
 * Editable source of truth for Professional Development entries.
 *
 * To add a verified qualification, certification, or training item:
 * 1. Add a new object to PROFESSIONAL_DEVELOPMENT_ENTRIES (or replace a placeholder row).
 * 2. Omit `isPlaceholder` (or set it to false).
 * 3. Provide `date` and `certificateUrl` only when confirmed.
 * 4. Fill localized text for en, es, fr, and sw.
 */
export const DEVELOPMENT_CATEGORY_ORDER: DevelopmentCategoryId[] = [
  'academic',
  'certifications',
  'training',
  'ongoing',
];

export const PROFESSIONAL_DEVELOPMENT_ENTRIES: DevelopmentEntry[] = [
  {
    id: 'academic-placeholder',
    category: 'academic',
    status: 'completed',
    isPlaceholder: true,
    localized: {
      en: {
        title: 'Academic qualification (to be added)',
        institution: 'Institution name pending verification',
        description:
          'Reserved for verified degree, diploma, or formal academic program details, including graduation year and major.',
      },
      es: {
        title: 'Cualificación académica (por añadir)',
        institution: 'Nombre de la institución pendiente de verificación',
        description:
          'Reservado para los detalles verificados de titulación, diploma o programa académico formal, incluido el año de finalización y la especialidad.',
      },
      fr: {
        title: 'Diplôme académique (à ajouter)',
        institution: 'Nom de l’établissement à vérifier',
        description:
          'Réservé aux informations vérifiées concernant le diplôme ou le programme universitaire officiel, y compris l’année d’obtention et la spécialisation.',
      },
      sw: {
        title: 'Sifa ya kitaaluma (itaongezwa)',
        institution: 'Jina la taasisi linasubiri uthibitisho',
        description:
          'Imetengwa kwa maelezo yaliyothibitishwa ya shahada, stashahada, au programu rasmi ya masomo ikijumuisha mwaka wa kuhitimu na fani.',
      },
    },
  },
  {
    id: 'certification-placeholder',
    category: 'certifications',
    status: 'completed',
    isPlaceholder: true,
    localized: {
      en: {
        title: 'Professional certification (to be added)',
        institution: 'Issuing organization pending verification',
        description:
          'Reserved for verified professional certifications with issuing body, completion date, and optional verification link.',
      },
      es: {
        title: 'Certificación profesional (por añadir)',
        institution: 'Organización emisora pendiente de verificación',
        description:
          'Reservado para certificaciones profesionales verificadas con entidad emisora, fecha de obtención y enlace opcional de verificación.',
      },
      fr: {
        title: 'Certification professionnelle (à ajouter)',
        institution: 'Organisme émetteur à vérifier',
        description:
          'Réservé aux certifications professionnelles vérifiées avec organisme émetteur, date d’obtention et lien de vérification facultatif.',
      },
      sw: {
        title: 'Cheti cha kitaaluma (kitaongezwa)',
        institution: 'Shirika linalotoa cheti linasubiri uthibitisho',
        description:
          'Imetengwa kwa vyeti vya kitaaluma vilivyothibitishwa pamoja na shirika lililotoa, tarehe ya kukamilisha, na kiungo cha uthibitisho ikiwa kipo.',
      },
    },
  },
  {
    id: 'training-placeholder',
    category: 'training',
    status: 'completed',
    isPlaceholder: true,
    localized: {
      en: {
        title: 'Technical course or training (to be added)',
        institution: 'Training provider pending verification',
        description:
          'Reserved for verified workshops, bootcamps, or specialized technical courses across software engineering, AI, or digital health.',
      },
      es: {
        title: 'Curso o formación técnica (por añadir)',
        institution: 'Proveedor de formación pendiente de verificación',
        description:
          'Reservado para talleres, programas intensivos o cursos técnicos verificados en ingeniería de software, IA o salud digital.',
      },
      fr: {
        title: 'Cours ou formation technique (à ajouter)',
        institution: 'Organisme de formation à vérifier',
        description:
          'Réservé aux ateliers, programmes intensifs ou cours techniques vérifiés en génie logiciel, IA ou santé numérique.',
      },
      sw: {
        title: 'Kozi au mafunzo ya kiufundi (itaongezwa)',
        institution: 'Mtoa mafunzo anasubiri uthibitisho',
        description:
          'Imetengwa kwa warsha, mafunzo ya vitendo, au kozi maalum zilizothibitishwa katika uhandisi wa programu, AI, au afya ya kidijitali.',
      },
    },
  },
  {
    id: 'ongoing-placeholder',
    category: 'ongoing',
    status: 'in_progress',
    isPlaceholder: true,
    localized: {
      en: {
        title: 'Active study or ongoing program (to be added)',
        institution: 'Platform or institution pending confirmation',
        description:
          'Reserved for current coursework, research reading tracks, or continuous professional development currently in progress.',
      },
      es: {
        title: 'Estudio activo o programa en curso (por añadir)',
        institution: 'Plataforma o institución pendiente de confirmación',
        description:
          'Reservado para cursos actuales, líneas de estudio e investigación o desarrollo profesional continuo en progreso.',
      },
      fr: {
        title: 'Formation active ou programme en cours (à ajouter)',
        institution: 'Plateforme ou établissement à confirmer',
        description:
          'Réservé aux cours actuels, lectures de recherche ou activités de développement professionnel continu en cours.',
      },
      sw: {
        title: 'Masomo au programu inayoendelea (itaongezwa)',
        institution: 'Jukwaa au taasisi inasubiri uthibitisho',
        description:
          'Imetengwa kwa kozi zinazoendelea sasa, usomaji wa utafiti, au maendeleo endelevu ya kitaaluma yanayofanyika kwa sasa.',
      },
    },
  },
];
