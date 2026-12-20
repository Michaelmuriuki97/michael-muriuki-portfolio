import { Language } from '../context/LanguageContext';

export interface TestimonialLocalizedText {
  quote: string;
  role: string;
  organization?: string;
}

export interface TestimonialItem {
  id: string;
  fullName: string;
  /**
   * Optional portrait path or URL when permission to publish has been granted.
   */
  photoUrl?: string;
  photoAlt?: string;
  localized: Record<Language, TestimonialLocalizedText>;
}

/**
 * Editable registry of verified testimonials and recommendations.
 *
 * Leave this array empty until genuine, approved recommendations are available.
 * Do not add fabricated names, roles, organizations or quotations.
 *
 * Example structure when adding a verified recommendation:
 * {
 *   id: 'unique-id',
 *   fullName: 'Full Name',
 *   photoUrl: '/assets/photos/person.webp',
 *   photoAlt: 'Portrait of Full Name',
 *   localized: {
 *     en: { quote: 'Approved quotation', role: 'Role or relationship', organization: 'Organization' },
 *     es: { quote: 'Cita aprobada', role: 'Cargo o relación', organization: 'Organización' },
 *     fr: { quote: 'Citation approuvée', role: 'Rôle ou relation', organization: 'Organisation' },
 *     sw: { quote: 'Nukuu iliyoidhinishwa', role: 'Wadhifa au uhusiano', organization: 'Shirika' }
 *   }
 * }
 */
export const VERIFIED_TESTIMONIALS: TestimonialItem[] = [];
