import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CASE_STUDIES, CaseStudyItem } from '../data/caseStudies';
import { usePortfolioContent } from '../hooks/usePortfolioContent';
import { CaseStudyModal } from './CaseStudyModal';

export function CaseStudiesSection() {
  const { language } = useLanguage();
  const copy = usePortfolioContent().caseStudies;
  const [selectedStudy, setSelectedStudy] = useState<CaseStudyItem | null>(null);

  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-heading"
      className="relative z-20 scroll-mt-24 bg-[var(--bg-primary)] px-4 py-16 text-[var(--fg-primary)] transition-colors duration-200 sm:px-6 sm:py-24 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="border-b border-[var(--border-subtle)] pb-6 sm:pb-8">
          <p className="text-xs font-medium tracking-[0.18em] text-[var(--fg-secondary)] uppercase">
            {copy.sectionLabel}
          </p>
          <h2
            id="case-studies-heading"
            className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-4xl [text-wrap:balance]"
          >
            {copy.heading}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
            {copy.subtitle}
          </p>
        </div>

        <div className="divide-y divide-[var(--border-subtle)] border-b border-[var(--border-subtle)]">
          {CASE_STUDIES.map((study) => {
            const localized = study.localized[language] ?? study.localized.en;

            return (
              <article
                key={study.id}
                className="group grid grid-cols-1 gap-6 py-8 transition-colors duration-200 hover:bg-[var(--bg-secondary)] sm:px-4 md:grid-cols-12 md:items-center md:gap-8 md:py-10"
              >
                <div className="md:col-span-4">
                  <button
                    type="button"
                    onClick={() => setSelectedStudy(study)}
                    aria-label={`${copy.openStudyBtn}: ${localized.title}`}
                    className="block w-full overflow-hidden rounded-sm bg-[var(--bg-secondary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fg-primary)]"
                  >
                    <img
                      src={study.coverImage}
                      alt={study.coverAlt}
                      width={640}
                      height={360}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/9] w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                    />
                  </button>
                </div>

                <div className="min-w-0 md:col-span-5">
                  <p className="text-xs font-medium tracking-[0.14em] text-[var(--fg-secondary)] uppercase">
                    {localized.category}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold leading-snug text-[var(--fg-primary)]">
                    <button
                      type="button"
                      onClick={() => setSelectedStudy(study)}
                      className="rounded-sm text-left transition-colors hover:text-[#B84700] dark:hover:text-[#FF8A4C] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--fg-primary)]"
                    >
                      {localized.title}
                    </button>
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--fg-secondary)]">
                    {localized.overview}
                  </p>
                  <p className="mt-3 font-mono text-xs text-[var(--fg-muted)]">
                    {localized.statusLabel}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 md:col-span-3 md:flex-col md:items-end md:text-right">
                  <button
                    type="button"
                    onClick={() => setSelectedStudy(study)}
                    className="action-link action-primary text-xs tracking-[0.06em] uppercase whitespace-nowrap"
                  >
                    <span>{copy.openStudyBtn}</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </button>

                  {study.liveUrl && (
                    <a
                      href={study.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="action-link action-subtle text-xs font-medium whitespace-nowrap"
                    >
                      <span>{copy.liveLinkBtn}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <CaseStudyModal study={selectedStudy} onClose={() => setSelectedStudy(null)} />
    </section>
  );
}
