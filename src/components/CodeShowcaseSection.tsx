import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { Check, Code2, Copy } from 'lucide-react';
import { usePortfolioContent } from '../hooks/usePortfolioContent';
import { useSpatialMotion } from '../hooks/useSpatialMotion';

const KEYWORD_SET = new Set([
  'from',
  'import',
  'def',
  'class',
  'if',
  'else',
  'elif',
  'return',
  'export',
  'interface',
  'function',
  'const',
  'let',
  'async',
  'await',
  'throw',
  'new',
  'for',
  'in',
  'and',
  'or',
  'not',
]);

const BOOLEAN_SET = new Set(['True', 'False', 'None', 'true', 'false', 'null', 'undefined']);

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

type TokenKind =
  | 'comment'
  | 'decorator'
  | 'string'
  | 'keyword'
  | 'boolean'
  | 'type'
  | 'function'
  | 'number'
  | 'operator'
  | 'identifier'
  | 'plain';

function renderHighlightedLine(line: string) {
  if (!line.trim()) {
    return <span>&nbsp;</span>;
  }

  // Tokenize comments, decorators, strings, identifiers, numbers, and operators cleanly without raw HTML injection
  const tokenRegex =
    /(#.*$|\/\/.*$|@[A-Za-z_][A-Za-z0-9_]*|'[^']*'|"[^"]*"|\b[A-Za-z_][A-Za-z0-9_]*\b|\b\d+\b|->|===|!==|<=|>=|=>|[+\-*/=<>!&|?:]+)/g;
  const parts: { text: string; kind: TokenKind }[] = [];
  let lastIndex = 0;

  let match: RegExpExecArray | null;
  while ((match = tokenRegex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      parts.push({ text: line.slice(lastIndex, match.index), kind: 'plain' });
    }
    const token = match[0];
    const nextChar = line[tokenRegex.lastIndex];

    if (token.startsWith('#') || token.startsWith('//')) {
      parts.push({ text: token, kind: 'comment' });
    } else if (token.startsWith('@')) {
      parts.push({ text: token, kind: 'decorator' });
    } else if (token.startsWith("'") || token.startsWith('"')) {
      parts.push({ text: token, kind: 'string' });
    } else if (/^\d+$/.test(token)) {
      parts.push({ text: token, kind: 'number' });
    } else if (BOOLEAN_SET.has(token)) {
      parts.push({ text: token, kind: 'boolean' });
    } else if (KEYWORD_SET.has(token)) {
      parts.push({ text: token, kind: 'keyword' });
    } else if (TYPE_SET.has(token)) {
      parts.push({ text: token, kind: 'type' });
    } else if (/^[A-Za-z_]/.test(token) && nextChar === '(') {
      parts.push({ text: token, kind: 'function' });
    } else if (/^[A-Za-z_]/.test(token)) {
      parts.push({ text: token, kind: 'identifier' });
    } else {
      parts.push({ text: token, kind: 'operator' });
    }
    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < line.length) {
    parts.push({ text: line.slice(lastIndex), kind: 'plain' });
  }

  const classByKind: Record<TokenKind, string> = {
    comment: 'italic text-[#64748B] dark:text-[#94A3B8]',
    decorator: 'font-medium text-[#BE185D] dark:text-[#F472B6]',
    keyword: 'font-semibold text-[#7E22CE] dark:text-[#C084FC]',
    boolean: 'font-medium text-[#C2410C] dark:text-[#FDBA74]',
    string: 'text-[#047857] dark:text-[#6EE7B7]',
    type: 'font-medium text-[#0E7490] dark:text-[#67E8F9]',
    function: 'text-[#1D4ED8] dark:text-[#7DD3FC]',
    number: 'text-[#C2410C] dark:text-[#FDBA74]',
    operator: 'text-[#475569] dark:text-[#CBD5E1]',
    identifier: 'text-[#0F172A] dark:text-[#F1F5F9]',
    plain: 'text-[#64748B] dark:text-[#94A3B8]',
  };

  return (
    <>
      {parts.map((part, idx) => (
        <Fragment key={idx}>
          <span className={classByKind[part.kind]}>{part.text}</span>
        </Fragment>
      ))}
    </>
  );
}

export function CodeShowcaseSection() {
  const showcase = usePortfolioContent().codeShowcase;
  const { reducedMotion, enableScrollReveal } = useSpatialMotion();
  const [selectedSampleId, setSelectedSampleId] = useState<string>(
    showcase.samples[0].id,
  );
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const stepRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const copyTimerRef = useRef<number | null>(null);
  const hasSwitchedSampleRef = useRef(false);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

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

    let cancelled = false;
    let revertCtx: (() => void) | undefined;

    import('../lib/gsap').then(
      ({ animateScrollReveal, ensureGsapRegistered, getGsapMotionProfile, gsap }) => {
        if (cancelled || !sectionRef.current) return;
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

        revertCtx = () => ctx.revert();
      },
    );

    return () => {
      cancelled = true;
      revertCtx?.();
    };
  }, [enableScrollReveal, reducedMotion]);

  // Synchronize active code lines via ScrollTrigger on desktop sticky split layout only
  useEffect(() => {
    if (!enableScrollReveal || !sectionRef.current) return;

    let cancelled = false;
    let revertCtx: (() => void) | undefined;

    import('../lib/gsap').then(
      ({ ensureGsapRegistered, gsap, scheduleScrollTriggerRefresh, ScrollTrigger }) => {
        if (cancelled || !sectionRef.current) return;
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

        revertCtx = () => ctx.revert();
      },
    );

    return () => {
      cancelled = true;
      revertCtx?.();
    };
  }, [selectedSampleId, enableScrollReveal]);

  const handleCopyCode = async () => {
    let ok = false;
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(activeSample.code);
        ok = true;
      } catch {
        ok = false;
      }
    }
    if (!ok) {
      const textarea = document.createElement('textarea');
      textarea.value = activeSample.code;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      textarea.style.pointerEvents = 'none';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        ok = document.execCommand('copy');
      } catch {
        ok = false;
      }
      textarea.remove();
    }
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    setCopied(ok);
    if (ok) {
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
        copyTimerRef.current = null;
      }, 2000);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="code-architecture"
      className="relative z-20 scroll-mt-24 px-4 py-12 sm:px-6 sm:py-20 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="code-header flex flex-col gap-5 border-b border-[var(--border-subtle)] pb-6 lg:flex-row lg:items-end lg:justify-between lg:gap-6 lg:pb-8">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-[var(--fg-secondary)] uppercase">
              {showcase.sectionLabel}
            </p>
            <h2 className="mt-2 max-w-2xl font-display text-3xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-4xl [text-wrap:balance]">
              {showcase.heading}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
              {showcase.subheading}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Select code sample"
            className="flex flex-wrap items-center gap-x-6 gap-y-1 shrink-0"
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
                  className="action-link action-subtle font-mono text-xs font-medium"
                >
                  {sample.filename}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Interactive Architecture Step Cards */}
          <div className="code-steps-col space-y-3 lg:col-span-5">
            {activeSample.steps.map((step, idx) => {
              const isActive = idx === activeStepIndex;
              return (
                <button
                  key={step.id}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveStepIndex(idx)}
                  className={`code-step-card block w-full rounded-[1rem] p-5 text-left transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--fg-primary)] focus-visible:outline-offset-2 ${
                    isActive
                      ? 'bg-[var(--bg-elevated)]'
                      : 'bg-[var(--bg-secondary)] hover:bg-[var(--bg-elevated)]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <h3 className="font-display text-lg font-bold text-[var(--fg-primary)]">
                      {step.title}
                    </h3>
                    <span className={`font-mono text-[13px] tabular-nums shrink-0 ${isActive ? 'text-[var(--fg-primary)]' : 'text-[var(--fg-muted)]'}`}>
                      L{step.startLine} to L{step.endLine}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--fg-secondary)]">
                    {step.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right: Sticky Monochrome Code Window (inner div animated so sticky stays intact) */}
          <div className="lg:sticky lg:top-24 lg:col-span-7">
            <div className="code-window-reveal overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
              {/* IDE Header Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-5 py-3.5">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-[var(--fg-muted)]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-subtle)]" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--fg-primary)] truncate">
                    <Code2 className="h-3.5 w-3.5 text-[var(--fg-secondary)] shrink-0" aria-hidden="true" />
                    <span>{activeSample.filename}</span>
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="hidden text-xs text-[var(--fg-muted)] sm:inline">
                    {activeSample.language}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    aria-label={`${showcase.copyBtn}: ${activeSample.filename}`}
                    className="action-link action-subtle text-xs font-medium whitespace-nowrap"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[var(--fg-primary)]" aria-hidden="true" />
                        <span>{showcase.copiedBtn}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{showcase.copyBtn}</span>
                      </>
                    )}
                  </button>
                  <span className="sr-only" role="status" aria-live="polite">
                    {copied ? `${activeSample.filename}: ${showcase.copiedBtn}` : ''}
                  </span>
                </div>
              </div>

              {/* Code Surface (All lines permanently visible at opacity 1) */}
              <div className="overflow-x-auto py-4 font-mono text-xs leading-6 sm:text-[15px]">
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
                          className={`flex items-start border-l-2 px-4 transition-colors duration-200 ${
                            isHighlighted
                              ? 'border-[#B84700] bg-[var(--surface-active)]'
                              : 'border-transparent'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`mr-4 w-6 shrink-0 select-none text-right tabular-nums ${
                              isHighlighted
                                ? 'font-semibold text-[var(--fg-primary)]'
                                : 'text-[var(--fg-muted)]'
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

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-5 py-3 text-xs text-[var(--fg-secondary)]">
                <span className="truncate font-medium text-[var(--fg-primary)]">
                  {activeStep.title}
                </span>
                <span className="font-mono text-[13px] text-[var(--fg-secondary)] tabular-nums">
                  {showcase.activeLinePrefix}: {activeStep.startLine} to {activeStep.endLine}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
