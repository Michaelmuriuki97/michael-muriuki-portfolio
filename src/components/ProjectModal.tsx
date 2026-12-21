import { useEffect, useRef, useState } from 'react';
import {
  X,
  Layers,
  CheckCircle2,
  Target,
  GitBranch,
  Award,
  AlertTriangle,
  Activity,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ProjectItem } from '../data/portfolio';
import { usePortfolioContent } from '../hooks/usePortfolioContent';
import { scrollToSectionById } from '../lib/scroll';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const projectsCopy = usePortfolioContent().projects;
  const [imgFailed, setImgFailed] = useState(false);
  const [screenshotFailed, setScreenshotFailed] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const dialogPanelRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setImgFailed(false);
    setScreenshotFailed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab' && dialogPanelRef.current) {
        const focusable = Array.from(
          dialogPanelRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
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
    document.addEventListener('keydown', onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocusRef.current?.focus?.();
    };
  }, [project, onClose]);

  const handleDiscussProject = () => {
    if (!project) return;
    const subject = `${projectsCopy.modalDiscussSubjectPrefix} ${project.title}`;
    onClose();
    window.setTimeout(() => {
      window.dispatchEvent(
        new CustomEvent('mm:prefill-contact', { detail: { subject } }),
      );
      scrollToSectionById('contact', false);
    }, 80);
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-md sm:p-6"
        >
          <motion.div
            ref={dialogPanelRef}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--fg-primary)]"
          >
            <div className="relative aspect-[16/8.5] w-full overflow-hidden bg-[#0A0A0A]">
              {!imgFailed ? (
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  width={1280}
                  height={720}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-[var(--bg-elevated)] p-6">
                  <Layers className="h-10 w-10 text-[var(--fg-muted)]" aria-hidden="true" />
                  <p className="mt-3 font-display text-lg font-semibold text-[var(--fg-primary)]">
                    {project.title}
                  </p>
                </div>
              )}

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close project case study"
                className="action-icon absolute right-4 top-4 bg-black/50 text-white hover:bg-black/70 hover:text-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="absolute bottom-4 left-5 right-5 flex flex-col gap-3 sm:bottom-6 sm:left-8 sm:right-8 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-white/80">
                    <span>{project.domain}</span>
                    <span className="text-white">{project.stage}</span>
                  </p>
                  <h3
                    id="project-modal-title"
                    className="mt-1.5 font-display text-2xl font-bold text-white sm:text-3xl"
                  >
                    {project.title}
                  </h3>
                </div>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title} ${projectsCopy.liveWebsiteBtn} in a new tab`}
                    className="action-link action-primary w-fit text-xs tracking-[0.06em] uppercase whitespace-nowrap"
                  >
                    <span>{projectsCopy.liveWebsiteBtn}</span>
                  </a>
                )}
              </div>
            </div>

            <div className="space-y-8 p-5 sm:p-8">
              {/* 1. Project Overview + Full-Color Live App Mobile Screenshot */}
              <div
                className={`grid grid-cols-1 gap-6 ${
                  project.screenshot && !screenshotFailed ? 'md:grid-cols-12 md:items-center' : ''
                }`}
              >
                <div className={project.screenshot && !screenshotFailed ? 'md:col-span-8' : ''}>
                  <p className="font-editorial text-xl italic text-[var(--fg-primary)] sm:text-2xl">
                    {project.fullTitle || project.tagline}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
                    {project.summary}
                  </p>
                </div>

                {project.screenshot && !screenshotFailed && (
                  <div className="flex justify-center md:col-span-4 md:justify-end">
                    <div className="w-[158px] overflow-hidden rounded-lg bg-[var(--bg-elevated)] p-1">
                      <img
                        src={project.screenshot}
                        alt={project.screenshotAlt || project.title}
                        width={524}
                        height={
                          project.id === 'trading-financial-markets'
                            ? 1050
                            : project.id === 'polypharm-ade'
                              ? 1048
                              : 928
                        }
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() => setScreenshotFailed(true)}
                        className={`w-full rounded-md object-cover object-top ${
                          project.id === 'trading-financial-markets'
                            ? 'aspect-[524/1050]'
                            : project.id === 'polypharm-ade'
                              ? 'aspect-[524/1048]'
                              : 'aspect-[524/928]'
                        }`}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* 2. Problem Addressed + 3. Project Objectives */}
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                <div className="rounded-md bg-[var(--bg-secondary)] p-5 sm:p-6 lg:col-span-5">
                  <div className="flex items-center gap-2 text-xs font-medium tracking-[0.15em] text-[var(--fg-primary)] uppercase">
                    <AlertTriangle className="h-4 w-4 shrink-0 text-[var(--fg-secondary)]" aria-hidden="true" />
                    <h4>{projectsCopy.modalProblemHeading}</h4>
                  </div>
                  <p className="mt-3.5 text-sm leading-relaxed text-[var(--fg-secondary)]">
                    {project.problemStatement}
                  </p>
                </div>

                <div className="rounded-md bg-[var(--bg-secondary)] p-5 sm:p-6 lg:col-span-7">
                  <div className="flex items-center gap-2 text-xs font-medium tracking-[0.15em] text-[var(--fg-primary)] uppercase">
                    <Target className="h-4 w-4 text-[var(--fg-secondary)]" aria-hidden="true" />
                    <h4>{projectsCopy.modalObjectivesHeading}</h4>
                  </div>
                  <ul className="mt-3.5 space-y-2.5">
                    {project.objectives.map((objective) => (
                      <li
                        key={objective}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--fg-secondary)]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--fg-muted)]"
                        />
                        <span>{objective}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* 4. Approach & Methodology + System Architecture */}
              <div className="grid grid-cols-1 gap-6 border-t border-[var(--border-subtle)] pt-6 md:grid-cols-2">
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium tracking-[0.15em] text-[var(--fg-primary)] uppercase">
                    <GitBranch className="h-4 w-4 text-[var(--fg-secondary)]" aria-hidden="true" />
                    <h4>{projectsCopy.modalProcessHeading}</h4>
                  </div>
                  <ul className="mt-3.5 space-y-3">
                    {project.developmentProcess.map((step) => (
                      <li
                        key={step}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--fg-secondary)]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--fg-muted)]"
                        />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-medium tracking-[0.15em] text-[var(--fg-primary)] uppercase">
                    {projectsCopy.modalArchitectureHeading}
                  </h4>
                  <ul className="mt-3.5 space-y-2.5">
                    {project.architectureNotes.map((note) => (
                      <li
                        key={note}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--fg-secondary)]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--fg-primary)]"
                          aria-hidden="true"
                        />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* 5. Key Features Grid */}
              <div className="border-t border-[var(--border-subtle)] pt-6">
                <h4 className="mb-3.5 text-xs font-medium tracking-[0.15em] text-[var(--fg-primary)] uppercase">
                  {projectsCopy.modalFeaturesHeading}
                </h4>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {project.highlights.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-md bg-[var(--bg-secondary)] p-5"
                    >
                      <h5 className="font-display text-sm font-semibold text-[var(--fg-primary)]">
                        {item.label}
                      </h5>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--fg-secondary)]">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 6. Technologies + 7. Status + 8. Live Application Link */}
              <div className="grid grid-cols-1 gap-6 border-t border-[var(--border-subtle)] pt-6 md:grid-cols-2">
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium tracking-[0.15em] text-[var(--fg-primary)] uppercase">
                    <Award className="h-4 w-4 text-[var(--fg-secondary)]" aria-hidden="true" />
                    <h4>{projectsCopy.modalAccomplishmentsHeading}</h4>
                  </div>
                  <ul className="mt-3.5 space-y-2.5">
                    {project.accomplishments.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--fg-secondary)]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--fg-primary)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-xs font-medium tracking-[0.15em] text-[var(--fg-muted)] uppercase">
                        {projectsCopy.modalTechHeading}
                      </h4>
                      <p className="mt-2.5 text-sm leading-relaxed text-[var(--fg-primary)]">
                        {project.technologies.join(', ')}
                      </p>
                    </div>

                    <div className="rounded-md bg-[var(--bg-secondary)] px-4 py-3">
                      <div className="flex items-center gap-2 text-[13px] font-medium tracking-[0.14em] text-[var(--fg-secondary)] uppercase">
                        <Activity className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{projectsCopy.modalStatusHeading}</span>
                      </div>
                      <p className="mt-1 text-sm font-semibold text-[var(--fg-primary)]">
                        {project.stage}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="action-link action-primary text-xs tracking-[0.06em] uppercase whitespace-nowrap"
                      >
                        <span>{projectsCopy.liveWebsiteBtn}</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={handleDiscussProject}
                      className={`action-link text-xs tracking-[0.06em] uppercase sm:whitespace-nowrap ${
                        project.liveUrl ? 'action-secondary' : 'action-primary'
                      }`}
                    >
                      <span>{projectsCopy.modalDiscussBtn}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
