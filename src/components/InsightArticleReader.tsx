import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowUpRight, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { InsightArticle } from '../data/insightsArticles';
import { usePortfolioContent } from '../hooks/usePortfolioContent';

interface InsightArticleReaderProps {
  article: InsightArticle | null;
  onClose: () => void;
}

function formatPublishedDate(isoDate: string, language: string): string {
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
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(parsed);
}

export function InsightArticleReader({ article, onClose }: InsightArticleReaderProps) {
  const { language } = useLanguage();
  const copy = usePortfolioContent().insights;
  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!article) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 20);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab' && panelRef.current) {
        const focusable = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        ).filter((el) => el.offsetParent !== null);
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);

    // Update document title & description only for published articles
    const prevTitle = document.title;
    const descMeta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const prevDesc = descMeta?.getAttribute('content') ?? null;

    if (article.status === 'published') {
      const localized = article.localized[language] ?? article.localized.en;
      document.title = `${localized.title} | Michael Muriuki`;
      if (descMeta) {
        descMeta.setAttribute('content', localized.excerpt);
      }
    }

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
      document.title = prevTitle;
      if (descMeta && prevDesc !== null) {
        descMeta.setAttribute('content', prevDesc);
      }
      previousFocusRef.current?.focus?.();
    };
  }, [article, language, onClose]);

  if (!article) return null;

  const localized = article.localized[language] ?? article.localized.en;
  const isDraft = article.status === 'draft';
  const dateLabel =
    !isDraft && article.publishedAt
      ? formatPublishedDate(article.publishedAt, language)
      : copy.draftDateLabel;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="insight-reader-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/75 p-3 backdrop-blur-sm sm:items-center sm:p-6"
    >
      <div
        ref={panelRef}
        onClick={(e) => e.stopPropagation()}
        className="relative my-auto max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--fg-primary)]"
      >
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] px-5 py-3.5 sm:px-8">
          <button
            type="button"
            onClick={onClose}
            className="action-link action-subtle text-xs font-medium whitespace-nowrap"
          >
            <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{copy.backToListBtn}</span>
          </button>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={copy.closeReaderLabel}
            className="action-icon"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Reading surface */}
        <article className="mx-auto max-w-[65ch] px-5 py-8 sm:px-8 sm:py-12">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
            <span className="font-medium tracking-[0.14em] text-[var(--fg-secondary)] uppercase">
              {copy.categories[article.category]}
            </span>
            <span
              className={`font-mono ${
                isDraft
                  ? 'text-[#B84700] dark:text-[#FF8A4C]'
                  : 'text-[var(--fg-muted)]'
              }`}
            >
              {isDraft ? copy.statusDraft : copy.statusPublished}
            </span>
            <span className="font-mono text-[var(--fg-muted)] tabular-nums">
              {article.readingTimeMinutes} {copy.readTimeSuffix}
            </span>
          </div>

          <h2
            id="insight-reader-title"
            className="mt-4 font-display text-2xl font-bold leading-tight tracking-tight text-[var(--fg-primary)] sm:text-4xl [text-wrap:balance]"
          >
            {localized.title}
          </h2>

          <p className="mt-3 font-mono text-xs text-[var(--fg-muted)]">
            {dateLabel}
          </p>

          <p className="mt-6 text-base leading-relaxed text-[var(--fg-secondary)] sm:text-lg">
            {localized.excerpt}
          </p>

          {article.coverImage && (
            <figure className="mt-8 overflow-hidden rounded-sm bg-[var(--bg-secondary)]">
              <img
                src={article.coverImage}
                alt={article.coverImageAlt ?? localized.title}
                loading="lazy"
                decoding="async"
                className="aspect-[16/9] w-full object-cover"
              />
            </figure>
          )}

          <div className="mt-8 space-y-6 border-t border-[var(--border-subtle)] pt-8">
            {localized.blocks.map((block, index) => {
              if (block.type === 'heading') {
                return (
                  <h3
                    key={index}
                    className="pt-2 font-display text-xl font-semibold leading-snug text-[var(--fg-primary)]"
                  >
                    {block.text}
                  </h3>
                );
              }

              if (block.type === 'paragraph') {
                return (
                  <p
                    key={index}
                    className="text-sm leading-[1.8] text-[var(--fg-secondary)] sm:text-base"
                  >
                    {block.text}
                  </p>
                );
              }

              if (block.type === 'list') {
                return (
                  <ul
                    key={index}
                    className="list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base"
                  >
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                );
              }

              if (block.type === 'quote') {
                return (
                  <blockquote
                    key={index}
                    className="border-l-2 border-[#B84700] pl-5 font-editorial text-xl italic leading-relaxed text-[var(--fg-primary)] sm:text-2xl"
                  >
                    {block.text}
                  </blockquote>
                );
              }

              return (
                <figure key={index} className="space-y-2">
                  <div className="overflow-x-auto rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
                    <pre className="font-mono text-xs leading-6 text-[var(--fg-primary)] sm:text-sm">
                      <code>{block.code}</code>
                    </pre>
                  </div>
                  {block.caption && (
                    <figcaption className="text-xs text-[var(--fg-muted)]">
                      {block.caption}
                    </figcaption>
                  )}
                </figure>
              );
            })}
          </div>

          {article.references && article.references.length > 0 && (
            <section className="mt-10 border-t border-[var(--border-subtle)] pt-6">
              <h3 className="text-xs font-medium tracking-[0.16em] text-[var(--fg-secondary)] uppercase">
                {copy.referencesHeading}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {article.references.map((ref) => (
                  <li key={ref.url}>
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-[var(--fg-primary)] underline decoration-[var(--border-strong)] underline-offset-4 transition-opacity hover:opacity-75"
                    >
                      <span>{ref.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <div className="mt-10 border-t border-[var(--border-subtle)] pt-6">
            <button
              type="button"
              onClick={onClose}
              className="action-link action-secondary text-xs font-medium uppercase tracking-[0.08em]"
            >
              <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{copy.backToListBtn}</span>
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}
