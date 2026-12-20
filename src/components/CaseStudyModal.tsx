import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowUpRight, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CaseStudyItem } from '../data/caseStudies';
import { usePortfolioContent } from '../hooks/usePortfolioContent';

interface CaseStudyModalProps {
  study: CaseStudyItem | null;
  onClose: () => void;
}

export function CaseStudyModal({ study, onClose }: CaseStudyModalProps) {
  const { language } = useLanguage();
  const copy = usePortfolioContent().caseStudies;
  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!study) return;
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

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [study, onClose]);

  if (!study) return null;

  const localized = study.localized[language] ?? study.localized.en;

  const handleDiscuss = () => {
    const subject = `${copy.enquirySubjectPrefix} ${localized.title}`;
    onClose();
    window.setTimeout(() => {
      window.dispatchEvent(
        new CustomEvent('mm:prefill-contact', {
          detail: { subject, intent: 'inquiry' },
        }),
      );
    }, 80);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/75 p-3 backdrop-blur-sm sm:items-center sm:p-6"
    >
      <div
        ref={panelRef}
        onClick={(e) => e.stopPropagation()}
        className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--fg-primary)]"
      >
        {/* Sticky top navigation bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] px-5 py-3.5 sm:px-8">
          <button
            type="button"
            onClick={onClose}
            className="action-link action-subtle text-xs font-medium whitespace-nowrap"
          >
            <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{copy.backBtn}</span>
          </button>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={copy.closeLabel}
            className="action-icon"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Cover image */}
        <div className="relative aspect-[16/8] w-full overflow-hidden bg-[var(--bg-secondary)]">
          <img
            src={study.coverImage}
            alt={study.coverAlt}
            width={1280}
            height={640}
            decoding="async"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-8 sm:right-8">
            <p className="text-xs font-medium tracking-[0.14em] text-white/85 uppercase">
              {localized.category}
            </p>
            <h2
              id="case-study-modal-title"
              className="mt-1.5 font-display text-2xl font-bold text-white sm:text-4xl"
            >
              {localized.title}
            </h2>
            <p className="mt-1 font-mono text-xs text-white/80">
              {localized.statusLabel}
            </p>
          </div>
        </div>

        {/* Detailed structured presentation */}
        <div className="space-y-9 px-5 py-8 sm:px-8 sm:py-10">
          {/* Overview + genuine screenshot */}
          <div
            className={`grid grid-cols-1 gap-8 ${
              study.screenshot ? 'md:grid-cols-12 md:items-start' : ''
            }`}
          >
            <div className={study.screenshot ? 'space-y-4 md:col-span-8' : 'space-y-4'}>
              <h3 className="text-xs font-medium tracking-[0.16em] text-[var(--fg-secondary)] uppercase">
                {copy.labels.overview}
              </h3>
              <p className="text-base leading-relaxed text-[var(--fg-primary)] sm:text-lg">
                {localized.overview}
              </p>

              <div className="pt-3">
                <h3 className="text-xs font-medium tracking-[0.16em] text-[var(--fg-secondary)] uppercase">
                  {copy.labels.problem}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
                  {localized.problem}
                </p>
              </div>
            </div>

            {study.screenshot && (
              <div className="flex justify-center md:col-span-4 md:justify-end">
                <figure className="w-[168px] overflow-hidden rounded-md bg-[var(--bg-secondary)] p-1.5">
                  <img
                    src={study.screenshot.src}
                    alt={study.screenshot.alt}
                    width={study.screenshot.width}
                    height={study.screenshot.height}
                    loading="lazy"
                    decoding="async"
                    className={`w-full rounded-sm object-cover object-top ${study.screenshot.aspectClass}`}
                  />
                </figure>
              </div>
            )}
          </div>

          {/* Objectives & Role */}
          <div className="grid grid-cols-1 gap-8 border-t border-[var(--border-subtle)] pt-8 md:grid-cols-2">
            <DetailList heading={copy.labels.objectives} items={localized.objectives} />
            <DetailList heading={copy.labels.role} items={localized.roleAndContributions} />
          </div>

          {/* Approach & Architecture */}
          <div className="grid grid-cols-1 gap-8 border-t border-[var(--border-subtle)] pt-8 md:grid-cols-2">
            <DetailList heading={copy.labels.approach} items={localized.approachAndImplementation} />
            <DetailList heading={copy.labels.architecture} items={localized.technologyAndArchitecture} />
          </div>

          {/* Design Decisions */}
          <div className="border-t border-[var(--border-subtle)] pt-8">
            <DetailList heading={copy.labels.designDecisions} items={localized.designDecisions} />
          </div>

          {/* Challenges & Solutions */}
          <div className="grid grid-cols-1 gap-8 border-t border-[var(--border-subtle)] pt-8 md:grid-cols-2">
            <DetailList heading={copy.labels.challenges} items={localized.challenges} />
            <DetailList heading={copy.labels.solutions} items={localized.solutions} />
          </div>

          {/* Completed vs Planned + Outcomes */}
          <div className="grid grid-cols-1 gap-8 border-t border-[var(--border-subtle)] pt-8 md:grid-cols-2">
            <DetailList
              heading={copy.labels.completed}
              items={localized.completedItems}
              accent="primary"
            />
            <DetailList heading={copy.labels.planned} items={localized.plannedItems} />
          </div>

          <div className="border-t border-[var(--border-subtle)] pt-8">
            <DetailList heading={copy.labels.outcomes} items={localized.outcomes} />
          </div>

          {/* Technologies */}
          <div className="border-t border-[var(--border-subtle)] pt-6">
            <h3 className="text-xs font-medium tracking-[0.16em] text-[var(--fg-secondary)] uppercase">
              {copy.labels.technologies}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--fg-primary)]">
              {study.technologies.join('  ')}
            </p>
          </div>

          {/* Links & actions */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[var(--border-subtle)] pt-6">
            {study.liveUrl && (
              <a
                href={study.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="action-link action-primary text-xs tracking-[0.08em] uppercase whitespace-nowrap"
              >
                <span>{copy.liveLinkBtn}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            )}

            {study.githubUrl && (
              <a
                href={study.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="action-link action-secondary text-xs font-medium whitespace-nowrap"
              >
                <span>{copy.githubLinkBtn}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            )}

            <button
              type="button"
              onClick={handleDiscuss}
              className="action-link action-secondary text-xs font-medium whitespace-nowrap"
            >
              <span>{copy.discussBtn}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="action-link action-subtle ml-auto text-xs font-medium whitespace-nowrap"
            >
              <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{copy.backBtn}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface DetailListProps {
  heading: string;
  items: string[];
  accent?: 'primary' | 'neutral';
}

function DetailList({ heading, items, accent = 'neutral' }: DetailListProps) {
  return (
    <div>
      <h3
        className={`text-xs font-medium tracking-[0.16em] uppercase ${
          accent === 'primary'
            ? 'text-[#B84700] dark:text-[#FF8A4C]'
            : 'text-[var(--fg-secondary)]'
        }`}
      >
        {heading}
      </h3>
      <ul className="mt-3 space-y-2.5">
        {items.map((item) => (
          <li
            key={item}
            className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--fg-secondary)]"
          >
            <span
              aria-hidden="true"
              className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                accent === 'primary'
                  ? 'bg-[#B84700] dark:bg-[#FF8A4C]'
                  : 'bg-[var(--fg-muted)]'
              }`}
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
