import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  INSIGHT_ARTICLES,
  INSIGHT_CATEGORY_ORDER,
  InsightArticle,
  InsightCategoryId,
} from '../data/insightsArticles';
import { usePortfolioContent } from '../hooks/usePortfolioContent';
import { InsightArticleReader } from './InsightArticleReader';

function formatShortDate(isoDate: string, language: string): string {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  const localeMap: Record<string, string> = {
    en: 'en-US',
    es: 'es-ES',
    fr: 'fr-FR',
    sw: 'sw-KE',
  };
  return new Intl.DateTimeFormat(localeMap[language] ?? 'en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(parsed);
}

export function InsightsSection() {
  const { language } = useLanguage();
  const copy = usePortfolioContent().insights;
  const [selectedCategory, setSelectedCategory] = useState<'all' | InsightCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeArticle, setActiveArticle] = useState<InsightArticle | null>(null);

  // Support deep linking via #insights/<slug>
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      const prefix = '#insights/';
      if (hash.startsWith(prefix)) {
        const slug = decodeURIComponent(hash.slice(prefix.length));
        const match = INSIGHT_ARTICLES.find((a) => a.slug === slug);
        if (match) {
          setActiveArticle(match);
        }
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const handleOpenArticle = (article: InsightArticle) => {
    setActiveArticle(article);
    const nextHash = `#insights/${article.slug}`;
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}${nextHash}`);
    }
  };

  const handleCloseArticle = () => {
    setActiveArticle(null);
    if (window.location.hash.startsWith('#insights/')) {
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}#insights`);
    }
  };

  const filteredArticles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return INSIGHT_ARTICLES.filter((article) => {
      if (selectedCategory !== 'all' && article.category !== selectedCategory) {
        return false;
      }
      if (!query) return true;
      const localized = article.localized[language] ?? article.localized.en;
      const categoryLabel = copy.categories[article.category].toLowerCase();
      return (
        localized.title.toLowerCase().includes(query) ||
        localized.excerpt.toLowerCase().includes(query) ||
        categoryLabel.includes(query)
      );
    });
  }, [selectedCategory, searchQuery, language, copy.categories]);

  const allAreDrafts = INSIGHT_ARTICLES.every((article) => article.status === 'draft');

  return (
    <section
      id="insights"
      aria-labelledby="insights-heading"
      className="relative z-20 scroll-mt-24 bg-[var(--bg-primary)] px-4 py-16 text-[var(--fg-primary)] transition-colors duration-200 sm:px-6 sm:py-24 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="border-b border-[var(--border-subtle)] pb-6 sm:pb-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] text-[var(--fg-secondary)] uppercase">
                {copy.sectionLabel}
              </p>
              <h2
                id="insights-heading"
                className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-4xl [text-wrap:balance]"
              >
                {copy.heading}
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
                {copy.subtitle}
              </p>
            </div>

            <div className="relative w-full max-w-xs shrink-0">
              <label htmlFor="insights-search" className="sr-only">
                {copy.searchLabel}
              </label>
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--fg-muted)]"
                aria-hidden="true"
              />
              <input
                id="insights-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={copy.searchPlaceholder}
                className="w-full rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-2.5 pl-10 pr-9 text-sm text-[var(--fg-primary)] placeholder:text-[var(--fg-muted)] transition-colors focus:border-[var(--fg-primary)] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={copy.clearSearchLabel}
                  className="absolute right-2 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-sm text-[var(--fg-muted)] hover:text-[var(--fg-primary)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--fg-primary)]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div
            role="tablist"
            aria-label={copy.filterAriaLabel}
            className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-1 sm:gap-x-6"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className="action-link action-subtle text-xs font-medium whitespace-nowrap"
            >
              {copy.allLabel}
            </button>
            {INSIGHT_CATEGORY_ORDER.map((categoryId) => (
              <button
                key={categoryId}
                type="button"
                role="tab"
                aria-selected={selectedCategory === categoryId}
                onClick={() => setSelectedCategory(categoryId)}
                className="action-link action-subtle text-xs font-medium whitespace-nowrap"
              >
                {copy.categories[categoryId]}
              </button>
            ))}
          </div>
        </div>

        {allAreDrafts && (
          <p className="mt-6 text-xs leading-relaxed text-[var(--fg-muted)] sm:text-sm">
            {copy.draftNotice}
          </p>
        )}

        {filteredArticles.length === 0 ? (
          <div className="mt-8 border-b border-[var(--border-subtle)] py-12 text-center">
            <p className="text-sm text-[var(--fg-secondary)]">{copy.emptyState}</p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="action-link action-subtle mt-4 text-xs font-medium uppercase tracking-[0.08em]"
            >
              {copy.clearFiltersBtn}
            </button>
          </div>
        ) : (
          <div className="mt-4 divide-y divide-[var(--border-subtle)] border-b border-[var(--border-subtle)]">
            {filteredArticles.map((article) => {
              const localized = article.localized[language] ?? article.localized.en;
              const isDraft = article.status === 'draft';
              const dateLabel =
                !isDraft && article.publishedAt
                  ? formatShortDate(article.publishedAt, language)
                  : copy.draftDateLabel;

              return (
                <article
                  key={article.id}
                  className="group grid grid-cols-1 gap-4 px-2 py-6 transition-colors duration-200 hover:bg-[var(--bg-secondary)] sm:px-4 md:grid-cols-12 md:items-start md:gap-6 md:py-7"
                >
                  <div className="md:col-span-3">
                    <p className="text-xs font-medium tracking-[0.12em] text-[var(--fg-secondary)] uppercase">
                      {copy.categories[article.category]}
                    </p>
                    <p className="mt-1.5 font-mono text-xs text-[var(--fg-muted)] tabular-nums">
                      {dateLabel} · {article.readingTimeMinutes} {copy.readTimeSuffix}
                    </p>
                  </div>

                  <div className="min-w-0 md:col-span-6">
                    <h3 className="font-display text-lg font-semibold leading-snug text-[var(--fg-primary)] sm:text-xl">
                      <button
                        type="button"
                        onClick={() => handleOpenArticle(article)}
                        className="text-left transition-colors hover:text-[#B84700] dark:hover:text-[#FF8A4C] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--fg-primary)] rounded-sm"
                      >
                        {localized.title}
                      </button>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--fg-secondary)]">
                      {localized.excerpt}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 md:col-span-3 md:flex-col md:items-end md:text-right">
                    <span
                      className={`font-mono text-xs font-medium ${
                        isDraft
                          ? 'text-[#B84700] dark:text-[#FF8A4C]'
                          : 'text-[var(--fg-secondary)]'
                      }`}
                    >
                      {isDraft ? copy.statusDraft : copy.statusPublished}
                    </span>

                    <button
                      type="button"
                      onClick={() => handleOpenArticle(article)}
                      className="action-link action-subtle text-xs font-medium whitespace-nowrap"
                    >
                      <span>{isDraft ? copy.readDraftBtn : copy.readArticleBtn}</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      <InsightArticleReader article={activeArticle} onClose={handleCloseArticle} />
    </section>
  );
}
