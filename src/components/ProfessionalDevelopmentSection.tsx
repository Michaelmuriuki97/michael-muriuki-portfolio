import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  DEVELOPMENT_CATEGORY_ORDER,
  DevelopmentCategoryId,
  PROFESSIONAL_DEVELOPMENT_ENTRIES,
} from '../data/professionalDevelopment';
import { usePortfolioContent } from '../hooks/usePortfolioContent';

export function ProfessionalDevelopmentSection() {
  const { language } = useLanguage();
  const copy = usePortfolioContent().development;
  const [activeCategory, setActiveCategory] = useState<'all' | DevelopmentCategoryId>('all');

  const visibleEntries = useMemo(() => {
    if (activeCategory === 'all') {
      return PROFESSIONAL_DEVELOPMENT_ENTRIES;
    }
    return PROFESSIONAL_DEVELOPMENT_ENTRIES.filter(
      (entry) => entry.category === activeCategory,
    );
  }, [activeCategory]);

  const hasPlaceholders = PROFESSIONAL_DEVELOPMENT_ENTRIES.some((entry) => entry.isPlaceholder);

  return (
    <section
      id="development"
      aria-labelledby="development-heading"
      className="relative z-20 scroll-mt-24 bg-[var(--bg-secondary)] px-4 py-16 text-[var(--fg-primary)] transition-colors duration-200 sm:px-6 sm:py-24 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="border-b border-[var(--border-subtle)] pb-6 sm:pb-8">
          <p className="text-xs font-medium tracking-[0.18em] text-[var(--fg-secondary)] uppercase">
            {copy.sectionLabel}
          </p>
          <h2
            id="development-heading"
            className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-4xl [text-wrap:balance]"
          >
            {copy.heading}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
            {copy.subtitle}
          </p>

          <div
            role="tablist"
            aria-label={copy.filterAriaLabel}
            className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-1 sm:gap-x-7"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => setActiveCategory('all')}
              className="action-link action-subtle text-xs font-medium whitespace-nowrap"
            >
              {copy.allLabel}
            </button>
            {DEVELOPMENT_CATEGORY_ORDER.map((categoryId) => (
              <button
                key={categoryId}
                type="button"
                role="tab"
                aria-selected={activeCategory === categoryId}
                onClick={() => setActiveCategory(categoryId)}
                className="action-link action-subtle text-xs font-medium whitespace-nowrap"
              >
                {copy.categories[categoryId]}
              </button>
            ))}
          </div>
        </div>

        {hasPlaceholders && (
          <p className="mt-6 text-xs leading-relaxed text-[var(--fg-muted)] sm:text-sm">
            {copy.verificationNote}
          </p>
        )}

        <div className="mt-4 divide-y divide-[var(--border-subtle)] border-b border-[var(--border-subtle)]">
          {visibleEntries.map((entry) => {
            const localized = entry.localized[language] ?? entry.localized.en;
            const isInProgress = entry.status === 'in_progress';
            const statusText = isInProgress ? copy.statusInProgress : copy.statusCompleted;
            const displayDate = entry.date ?? copy.datePending;

            return (
              <article
                key={entry.id}
                className="group grid grid-cols-1 gap-4 px-2 py-6 transition-colors duration-200 hover:bg-[var(--bg-elevated)] sm:px-4 md:grid-cols-12 md:items-start md:gap-6 md:py-7"
              >
                <div className="md:col-span-3">
                  <p className="text-xs font-medium tracking-[0.12em] text-[var(--fg-secondary)] uppercase">
                    {copy.categories[entry.category]}
                  </p>
                  <p className="mt-1.5 font-mono text-xs text-[var(--fg-muted)] tabular-nums">
                    {displayDate}
                  </p>
                </div>

                <div className="min-w-0 md:col-span-6">
                  <h3 className="font-display text-lg font-semibold leading-snug text-[var(--fg-primary)] sm:text-xl">
                    {localized.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[var(--fg-secondary)]">
                    {localized.institution}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--fg-secondary)]">
                    {localized.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 md:col-span-3 md:flex-col md:items-end md:text-right">
                  <span
                    className={`inline-flex items-center gap-2 text-xs font-medium ${
                      isInProgress
                        ? 'text-[#B84700] dark:text-[#FF8A4C]'
                        : 'text-[var(--fg-secondary)]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full ${
                        isInProgress ? 'bg-[#B84700] dark:bg-[#FF8A4C]' : 'bg-[var(--fg-muted)]'
                      }`}
                    />
                    <span>{statusText}</span>
                  </span>

                  {entry.isPlaceholder && (
                    <span className="font-mono text-xs text-[var(--fg-muted)]">
                      {copy.placeholderTag}
                    </span>
                  )}

                  {entry.certificateUrl && (
                    <a
                      href={entry.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="action-link action-subtle text-xs font-medium whitespace-nowrap"
                    >
                      <span>{copy.viewCertificateBtn}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
