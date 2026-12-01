import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { Check, Code2, Copy, Terminal } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PORTFOLIO_CONTENT } from '../data/portfolio';
import { useSpatialMotion } from '../hooks/useSpatialMotion';
import {
  animateScrollReveal,
  ensureGsapRegistered,
  getGsapMotionProfile,
  gsap,
  scheduleScrollTriggerRefresh,
  ScrollTrigger,
} from '../lib/gsap';

const KEYWORD_SET = new Set([
  'from',
  'import',
  'def',
  'class',
  'if',
  'return',
  'export',
  'interface',
  'function',
  'const',
  'async',
  'await',
  'throw',
  'new',
  'true',
  'false',
  'for',
  'in',
]);

const TYPE_SET = new Set([
  'dataclass',
  'List',
  'RegimenRisk',
  'Opportunity',
  'SynthesisPacket',
  'Promise',
  'Error',
  'Date',
  'Array',
  'string',
  'number',
  'boolean',
  'int',
  'str',
]);

function renderHighlightedLine(line: string) {
  if (!line.trim()) {
    return <span>&nbsp;</span>;
  }

  // Tokenize strings, words, numbers and symbols cleanly without raw HTML injection
  const tokenRegex = /('[^']*'|"[^"]*"|\b[A-Za-z_][A-Za-z0-9_]*\b|\b\d+\b)/g;
  const parts: { text: string; kind: 'string' | 'keyword' | 'type' | 'number' | 'plain' }[] = [];
  let lastIndex = 0;

  let match: RegExpExecArray | null;
  while ((match = tokenRegex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      parts.push({ text: line.slice(lastIndex, match.index), kind: 'plain' });
    }
    const token = match[0];
    if (token.startsWith("'") || token.startsWith('"')) {
      parts.push({ text: token, kind: 'string' });
    } else if (/^\d+$/.test(token)) {
      parts.push({ text: token, kind: 'number' });
    } else if (KEYWORD_SET.has(token)) {
      parts.push({ text: token, kind: 'keyword' });
    } else if (TYPE_SET.has(token)) {
      parts.push({ text: token, kind: 'type' });
    } else {
      parts.push({ text: token, kind: 'plain' });
    }
    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < line.length) {
    parts.push({ text: line.slice(lastIndex), kind: 'plain' });
  }

  return (
    <>
      {parts.map((part, idx) => {
        if (part.kind === 'keyword') {
          return (
            <span key={idx} className="font-medium text-[#B79CED]">
              {part.text}
            </span>
          );
        }
        if (part.kind === 'string') {
          return (
            <span key={idx} className="text-[#F4B6C7]">
              {part.text}
            </span>
          );
        }
        if (part.kind === 'type') {
          return (
            <span key={idx} className="text-[#E5D5FA]">
              {part.text}
            </span>
          );
        }
        if (part.kind === 'number') {
          return (
            <span key={idx} className="text-[#D9D9E0]">
              {part.text}
            </span>
          );
        }
        return (
          <Fragment key={idx}>
            <span className="text-[#D9D9E0]/90">{part.text}</span>
          </Fragment>
        );
      })}
    </>
  );
}

export function CodeShowcaseSection() {
  const { language } = useLanguage();
  const showcase = PORTFOLIO_CONTENT[language].codeShowcase;
  const { reducedMotion, enableScrollReveal } = useSpatialMotion();
  const [selectedSampleId, setSelectedSampleId] = useState<string>(
    showcase.samples[0].id,
  );
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const stepRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const hasSwitchedSampleRef = useRef(false);

  const activeSample =
    showcase.samples.find((s) => s.id === selectedSampleId) ??
    showcase.samples[0];
  const activeStep =
    activeSample.steps[activeStepIndex] ?? activeSample.steps[0];
  const highlightedLines = useMemo(
    () => activeSample.code.split('\n').map((line) => renderHighlightedLine(line)),
    [activeSample.code],
  );

  // Desktop-only staggered scroll-triggered reveals
  useEffect(() => {
    if (!enableScrollReveal || !sectionRef.current) return;

    ensureGsapRegistered();
    const profile = getGsapMotionProfile(reducedMotion);

    const ctx = gsap.context(() => {
      animateScrollReveal('.code-header', profile, {
        y: Math.round(profile.yOffset * 0.8),
      });

      animateScrollReveal('.code-step-card', profile, {
        trigger: '.code-steps-col',
        y: Math.round(profile.yOffset * 0.7),
        stagger: 0.06,
      });

      animateScrollReveal('.code-window-reveal', profile, {
        trigger: '.code-window-reveal',
        y: profile.yOffset,
        scale: profile.scaleFrom,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [enableScrollReveal, reducedMotion]);

  // Synchronize active code lines via ScrollTrigger on desktop sticky split layout only
  useEffect(() => {
    if (!enableScrollReveal || !sectionRef.current) return;
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      stepRefs.current.forEach((el, idx) => {
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: 'top 52%',
          end: 'bottom 42%',
          onToggle: (self) => {
            if (self.isActive) {
              setActiveStepIndex((prev) => (prev === idx ? prev : idx));
            }
          },
        });
      });
    }, sectionRef);

    if (hasSwitchedSampleRef.current) {
      scheduleScrollTriggerRefresh(80);
    }
    return () => ctx.revert();
  }, [selectedSampleId, enableScrollReveal]);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(activeSample.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="code-architecture"
      className="relative z-20 scroll-mt-24 px-4 py-12 sm:px-6 sm:py-20 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="code-header flex flex-col gap-5 border-b border-white/10 pb-6 lg:flex-row lg:items-end lg:justify-between lg:gap-6 lg:pb-8">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-[#8063B5] uppercase">
              {showcase.sectionLabel}
            </p>
            <h2 className="mt-2 max-w-2xl font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              {showcase.heading}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#D9D9E0]/80 sm:text-base">
              {showcase.subheading}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Select code sample"
            className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-white/10 bg-[#15151B]/95 p-1.5 shrink-0"
          >
            {showcase.samples.map((sample) => {
              const active = sample.id === activeSample.id;
              return (
                <button
                  key={sample.id}
                  id={`code-tab-${sample.id}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    hasSwitchedSampleRef.current = true;
                    setSelectedSampleId(sample.id);
                    setActiveStepIndex(0);
                  }}
                  className={`min-h-[42px] rounded-xl px-3.5 py-2 font-mono text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8063B5] ${
                    active
                      ? 'bg-[#4A071F] text-white'
                      : 'text-[#D9D9E0]/80 hover:bg-white/[0.05] hover:text-white'
                  }`}
                >
                  {sample.filename}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Scroll-Synced Step Cards */}
          <div className="code-steps-col space-y-4 lg:col-span-5">
            <p className="flex items-center gap-2 text-xs text-[#D9D9E0]/75">
              <Terminal className="h-3.5 w-3.5 text-[#8063B5]" aria-hidden="true" />
              <span>{showcase.scrollCue}</span>
            </p>

            {activeSample.steps.map((step, idx) => {
              const isActive = idx === activeStepIndex;
              return (
                <button
                  key={step.id}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => setActiveStepIndex(idx)}
                  className={`code-step-card block w-full rounded-2xl border p-5 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8063B5] ${
                    isActive
                      ? 'border-[#8063B5]/70 bg-[#1A1523] shadow-[0_18px_45px_-16px_rgba(74,7,31,0.55)]'
                      : 'border-white/10 bg-[#121218] hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span
                      className={`font-mono font-semibold tabular-nums ${
                        isActive ? 'text-[#D9D9E0]' : 'text-[#D9D9E0]/65'
                      }`}
                    >
                      {step.stepLabel}
                    </span>
                    <span className="font-mono text-[11px] text-[#8063B5] tabular-nums">
                      L{step.startLine}–L{step.endLine}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#D9D9E0]/85">
                    {step.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right: Sticky Obsidian Code Window (inner div animated so sticky stays intact) */}
          <div className="lg:sticky lg:top-24 lg:col-span-7">
            <div className="code-window-reveal overflow-hidden rounded-3xl border border-white/14 bg-[#0B0B11] shadow-[0_28px_70px_-20px_rgba(0,0,0,0.9)]">
              {/* IDE Header Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#13131B] px-5 py-3.5">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#4A071F]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#8063B5]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#D9D9E0]/45" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-white truncate">
                    <Code2 className="h-3.5 w-3.5 text-[#8063B5] shrink-0" aria-hidden="true" />
                    <span>{activeSample.filename}</span>
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="hidden text-xs text-[#D9D9E0]/70 sm:inline">
                    {activeSample.language}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1 text-xs font-medium text-[#D9D9E0] transition-colors hover:bg-white/[0.1] hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8063B5]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                        <span>{showcase.copiedBtn}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{showcase.copyBtn}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Code Surface (All lines permanently visible at opacity 1) */}
              <div className="overflow-x-auto py-4 font-mono text-xs leading-6 sm:text-[13px]">
                <pre className="min-w-full">
                  <code>
                    {highlightedLines.map((renderedLine, i) => {
                      const lineNumber = i + 1;
                      const isHighlighted =
                        lineNumber >= activeStep.startLine &&
                        lineNumber <= activeStep.endLine;
                      return (
                        <div
                          key={`${activeSample.id}-${lineNumber}`}
                          className={`flex items-start px-4 transition-colors duration-200 ${
                            isHighlighted ? 'bg-[#4A071F]/32' : ''
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`mr-4 w-6 shrink-0 select-none text-right tabular-nums ${
                              isHighlighted
                                ? 'font-semibold text-[#E5D5FA]'
                                : 'text-[#D9D9E0]/40'
                            }`}
                          >
                            {lineNumber}
                          </span>
                          <span className="whitespace-pre">{renderedLine}</span>
                        </div>
                      );
                    })}
                  </code>
                </pre>
              </div>

              {/* Active Execution Trace Footer */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#121219] px-5 py-3 text-xs text-[#D9D9E0]/80">
                <span className="truncate font-medium text-white">
                  {activeStep.stepLabel} · {activeStep.title}
                </span>
                <span className="font-mono text-[11px] text-[#8063B5] tabular-nums">
                  {showcase.activeLinePrefix}: {activeStep.startLine}–{activeStep.endLine}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
