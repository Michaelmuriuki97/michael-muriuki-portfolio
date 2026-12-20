import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { VERIFIED_TESTIMONIALS } from '../data/testimonials';
import { usePortfolioContent } from '../hooks/usePortfolioContent';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { scrollToSectionById } from '../lib/scroll';

export function TestimonialsSection() {
  const { language } = useLanguage();
  const copy = usePortfolioContent().testimonials;
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative z-20 scroll-mt-24 bg-[var(--bg-primary)] px-4 py-16 text-[var(--fg-primary)] transition-colors duration-200 sm:px-6 sm:py-24 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="border-b border-[var(--border-subtle)] pb-6 sm:pb-8">
          <p className="text-xs font-medium tracking-[0.18em] text-[var(--fg-secondary)] uppercase">
            {copy.sectionLabel}
          </p>
          <h2
            id="testimonials-heading"
            className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-4xl [text-wrap:balance]"
          >
            {copy.heading}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
            {copy.subtitle}
          </p>
        </div>

        {VERIFIED_TESTIMONIALS.length === 0 ? (
          <div className="flex flex-col items-start justify-between gap-6 border-b border-[var(--border-subtle)] py-12 sm:py-16 md:flex-row md:items-center">
            <div className="max-w-xl">
              <h3 className="font-display text-xl font-semibold text-[var(--fg-primary)]">
                {copy.emptyTitle}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
                {copy.emptyDescription}
              </p>
            </div>
            <button
              type="button"
              onClick={() => scrollToSectionById('contact', reducedMotion)}
              className="action-link action-subtle shrink-0 text-xs font-medium uppercase tracking-[0.08em] text-[#B84700] dark:text-[#FF8A4C] whitespace-nowrap"
            >
              <span>{copy.emptyActionBtn}</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 divide-y divide-[var(--border-subtle)] border-b border-[var(--border-subtle)] md:grid-cols-2 md:divide-y-0">
            {VERIFIED_TESTIMONIALS.map((item) => {
              const localized = item.localized[language] ?? item.localized.en;
              return (
                <figure
                  key={item.id}
                  className="flex h-full flex-col justify-between py-8 sm:px-6 md:py-10"
                >
                  <blockquote className="font-editorial text-xl italic leading-relaxed text-[var(--fg-primary)] sm:text-2xl">
                    “{localized.quote}”
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3.5">
                    {item.photoUrl && (
                      <img
                        src={item.photoUrl}
                        alt={item.photoAlt ?? item.fullName}
                        width={48}
                        height={48}
                        loading="lazy"
                        decoding="async"
                        className="h-12 w-12 shrink-0 rounded-full object-cover"
                      />
                    )}
                    <div className="min-w-0">
                      <p className="font-display text-sm font-semibold text-[var(--fg-primary)]">
                        {item.fullName}
                      </p>
                      <p className="text-xs text-[var(--fg-secondary)]">
                        {localized.role}
                        {localized.organization ? `, ${localized.organization}` : ''}
                      </p>
                    </div>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
