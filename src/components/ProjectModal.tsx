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
import { useLanguage } from '../context/LanguageContext';
import { PORTFOLIO_CONTENT, ProjectItem } from '../data/portfolio';
import { scrollToSectionById } from '../lib/scroll';
import { TradingSpotlightPreview } from './TradingSpotlightPreview';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const WEBP_PROJECT_IMAGE_MAP: Record<string, string> = {
  '/src/assets/images/project_polypharm_ade_1795929490381.jpg': '/assets/optimized/project-polypharm-ade.webp',
  '/src/assets/images/project_opportunity_bridge_1795929489180.jpg': '/assets/optimized/project-opportunity-bridge.webp',
  '/src/assets/images/project_ai_automation_1795929490892.jpg': '/assets/optimized/project-ai-automation.webp',
};

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { language } = useLanguage();
  const projectsCopy = PORTFOLIO_CONTENT[language].projects;
  const [imgFailed, setImgFailed] = useState(false);
  const [screenshotFailed, setScreenshotFailed] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="spatial-glass-elevated relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-[#111117]"
          >
            <div className="relative aspect-[16/8.5] w-full overflow-hidden bg-[#15151B]">
              {project.id === 'trading-financial-markets' ? (
                <div className="flex h-full w-full items-center justify-center bg-[#09090D] px-4 pb-16 pt-4">
                  <TradingSpotlightPreview
                    mode="chart"
                    liveUrl={
                      project.liveUrl ||
                      'https://trading-journal-kappa-six.vercel.app/'
                    }
                  />
                </div>
              ) : !imgFailed ? (
                <picture className="block h-full w-full">
                  {WEBP_PROJECT_IMAGE_MAP[project.image] && (
                    <source srcSet={WEBP_PROJECT_IMAGE_MAP[project.image]} type="image/webp" />
                  )}
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    width={1376}
                    height={768}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="h-full w-full object-cover"
                  />
                </picture>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#290813] via-[#15151B] to-[#09090D] p-6">
                  <Layers className="h-10 w-10 text-[#D9D9E0]/70" aria-hidden="true" />
                  <p className="mt-3 font-display text-lg font-semibold text-white">
                    {project.title}
                  </p>
                </div>
              )}

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111117] via-[#111117]/45 to-transparent" />

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close project case study"
                className="action-icon absolute right-4 top-4 text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="absolute bottom-4 left-5 right-5 flex flex-col gap-3 sm:bottom-6 sm:left-8 sm:right-8 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#D9D9E0]/85">
                    <span>{project.domain}</span>
                    <span className="text-[#B79CED]">{project.stage}</span>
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
                    className="action-link action-primary w-fit text-xs tracking-[0.08em] uppercase whitespace-nowrap"
                  >
                    <span>{projectsCopy.liveWebsiteBtn}</span>
                  </a>
                )}
              </div>
            </div>

            <div className="space-y-8 p-5 sm:p-8">
              {/* 1. Project Overview + Live App Mobile Preview */}
              <div
                className={`grid grid-cols-1 gap-6 ${
                  project.screenshot && !screenshotFailed ? 'md:grid-cols-12 md:items-center' : ''
                }`}
              >
                <div className={project.screenshot && !screenshotFailed ? 'md:col-span-8' : ''}>
                  <p className="font-editorial text-xl italic text-[#D9D9E0] sm:text-2xl">
                    {project.fullTitle || project.tagline}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#D9D9E0]/85 sm:text-base">
                    {project.summary}
                  </p>
                </div>

                {project.screenshot && !screenshotFailed && (
                  <div className="flex justify-center md:col-span-4 md:justify-end">
                    <div className="w-[158px] overflow-hidden rounded-[22px] border border-white/20 bg-[#09090D] p-1 shadow-2xl">
                      <img
                        src={project.screenshot}
                        alt={project.screenshotAlt || project.title}
                        width={524}
                        height={project.id === 'polypharm-ade' ? 1048 : 928}
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() => setScreenshotFailed(true)}
                        className={`w-full rounded-[18px] object-cover object-top ${
                          project.id === 'polypharm-ade'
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
                <div className="spatial-glass rounded-2xl border-[#9E1946]/30 p-5 sm:p-6 lg:col-span-5">
                  <div className="flex items-center gap-2 text-xs font-medium tracking-[0.15em] text-[#E7A2B8] uppercase">
                    <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <h4>{projectsCopy.modalProblemHeading}</h4>
                  </div>
                  <p className="mt-3.5 text-sm leading-relaxed text-[#D9D9E0]/90">
                    {project.problemStatement}
                  </p>
                </div>

                <div className="spatial-glass rounded-2xl p-5 sm:p-6 lg:col-span-7">
                  <div className="flex items-center gap-2 text-xs font-medium tracking-[0.15em] text-[#D9D9E0]/75 uppercase">
                    <Target className="h-4 w-4 text-[#8063B5]" aria-hidden="true" />
                    <h4>{projectsCopy.modalObjectivesHeading}</h4>
                  </div>
                  <ul className="mt-3.5 space-y-2.5">
                    {project.objectives.map((objective) => (
                      <li
                        key={objective}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#D9D9E0]/90"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8063B5]"
                        />
                        <span>{objective}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* 4. Approach & Methodology + System Architecture */}
              <div className="grid grid-cols-1 gap-6 border-t border-white/10 pt-6 md:grid-cols-2">
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium tracking-[0.15em] text-[#D9D9E0]/75 uppercase">
                    <GitBranch className="h-4 w-4 text-[#8063B5]" aria-hidden="true" />
                    <h4>{projectsCopy.modalProcessHeading}</h4>
                  </div>
                  <ul className="mt-3.5 space-y-3">
                    {project.developmentProcess.map((step) => (
                      <li
                        key={step}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#D9D9E0]/85"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8063B5]"
                        />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-medium tracking-[0.15em] text-[#D9D9E0]/75 uppercase">
                    {projectsCopy.modalArchitectureHeading}
                  </h4>
                  <ul className="mt-3.5 space-y-2.5">
                    {project.architectureNotes.map((note) => (
                      <li
                        key={note}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#D9D9E0]/85"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#8063B5]"
                          aria-hidden="true"
                        />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* 5. Key Features Grid */}
              <div className="border-t border-white/10 pt-6">
                <h4 className="mb-3.5 text-xs font-medium tracking-[0.15em] text-[#D9D9E0]/75 uppercase">
                  {projectsCopy.modalFeaturesHeading}
                </h4>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {project.highlights.map((item) => (
                    <div
                      key={item.label}
                      className="spatial-glass rounded-2xl p-5"
                    >
                      <h5 className="font-display text-sm font-semibold text-white">
                        {item.label}
                      </h5>
                      <p className="mt-2 text-sm leading-relaxed text-[#D9D9E0]/80">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 6. Technologies + 7. Status + 8. Live Application Link */}
              <div className="grid grid-cols-1 gap-6 border-t border-white/10 pt-6 md:grid-cols-2">
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium tracking-[0.15em] text-[#D9D9E0]/75 uppercase">
                    <Award className="h-4 w-4 text-[#8063B5]" aria-hidden="true" />
                    <h4>{projectsCopy.modalAccomplishmentsHeading}</h4>
                  </div>
                  <ul className="mt-3.5 space-y-2.5">
                    {project.accomplishments.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#D9D9E0]/85"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400/80"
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
                      <h4 className="text-xs font-medium tracking-[0.15em] text-[#D9D9E0]/75 uppercase">
                        {projectsCopy.modalTechHeading}
                      </h4>
                      <p className="mt-2.5 text-sm leading-relaxed text-white">
                        {project.technologies.join(', ')}
                      </p>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                      <div className="flex items-center gap-2 text-[13px] font-medium tracking-[0.14em] text-[#B79CED] uppercase">
                        <Activity className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{projectsCopy.modalStatusHeading}</span>
                      </div>
                      <p className="mt-1 text-sm font-semibold text-white">
                        {project.stage}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-7 gap-y-2 pt-1">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="action-link action-primary text-xs tracking-[0.08em] uppercase whitespace-nowrap"
                      >
                        <span>{projectsCopy.liveWebsiteBtn}</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={handleDiscussProject}
                      className={`action-link text-xs tracking-[0.08em] uppercase sm:whitespace-nowrap ${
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
