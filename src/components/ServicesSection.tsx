import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SERVICE_ITEMS, ServiceItem } from '../data/services';
import { usePortfolioContent } from '../hooks/usePortfolioContent';

export function ServicesSection() {
  const { language } = useLanguage();
  const copy = usePortfolioContent().services;

  const handleEnquire = (service: ServiceItem) => {
    const localized = service.localized[language] ?? service.localized.en;
    window.dispatchEvent(
      new CustomEvent('mm:prefill-contact', {
        detail: { subject: localized.enquirySubject, intent: 'inquiry' },
      }),
    );
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative z-20 scroll-mt-24 bg-[var(--bg-secondary)] px-4 py-16 text-[var(--fg-primary)] transition-colors duration-200 sm:px-6 sm:py-24 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="border-b border-[var(--border-subtle)] pb-6 sm:pb-8">
          <p className="text-xs font-medium tracking-[0.18em] text-[var(--fg-secondary)] uppercase">
            {copy.sectionLabel}
          </p>
          <h2
            id="services-heading"
            className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-4xl [text-wrap:balance]"
          >
            {copy.heading}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
            {copy.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 divide-y divide-[var(--border-subtle)] border-b border-[var(--border-subtle)] md:grid-cols-2 md:divide-y-0">
          {SERVICE_ITEMS.map((service, index) => {
            const localized = service.localized[language] ?? service.localized.en;
            const isTopRow = index < 2;
            const isLeftCol = index % 2 === 0;

            return (
              <article
                key={service.id}
                className={`flex h-full flex-col justify-between py-8 transition-colors duration-200 hover:bg-[var(--bg-elevated)] sm:px-6 md:py-10 ${
                  isTopRow ? 'md:border-b md:border-[var(--border-subtle)]' : ''
                } ${isLeftCol ? 'md:border-r md:border-[var(--border-subtle)]' : ''}`}
              >
                <div>
                  <h3 className="font-display text-xl font-bold leading-snug text-[var(--fg-primary)] sm:text-2xl">
                    {localized.title}
                  </h3>
                  <p className="mt-3 max-w-lg text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
                    {localized.description}
                  </p>

                  <p className="mt-6 text-xs font-medium tracking-[0.14em] text-[var(--fg-muted)] uppercase">
                    {copy.deliverablesLabel}
                  </p>
                  <ul className="mt-3 space-y-2">
                    {localized.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--fg-secondary)]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--fg-muted)]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => handleEnquire(service)}
                    aria-label={`${copy.enquireBtn}: ${localized.title}`}
                    className="action-link action-subtle text-xs font-medium uppercase tracking-[0.08em] text-[#B84700] dark:text-[#FF8A4C]"
                  >
                    <span>{copy.enquireBtn}</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
