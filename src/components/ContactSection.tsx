import { useEffect, useRef, useState } from 'react';
import { Phone, Copy, Check, X } from 'lucide-react';
import { useConsent } from '../context/ConsentContext';
import { CONTACT_INFO } from '../data/portfolio';
import { usePortfolioContent } from '../hooks/usePortfolioContent';
import { useSpatialMotion } from '../hooks/useSpatialMotion';
import { trackAnalyticsEvent } from '../lib/analytics';
import { TiltCard } from './TiltCard';
import {
  GitHubColorIcon,
  GmailColorIcon,
  InstagramColorIcon,
  WhatsAppColorIcon,
} from './BrandSocialIcons';

export interface ContactPrefill {
  subject: string;
  intent: 'cv' | 'inquiry';
  requestedAt: number;
}

interface ContactSectionProps {
  prefill?: ContactPrefill | null;
  onClearPrefill?: () => void;
}

export function ContactSection({ prefill = null, onClearPrefill }: ContactSectionProps) {
  const { analyticsConsent } = useConsent();
  const content = usePortfolioContent();
  const contact = content.contact;
  const { reducedMotion, enableScrollReveal } = useSpatialMotion();
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | 'message' | null>(null);
  const [statusMessage, setStatusMessage] = useState('');

  const sectionRef = useRef<HTMLElement | null>(null);
  const prefillCardRef = useRef<HTMLDivElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!prefill) return;
    const label =
      prefill.intent === 'cv' ? content.about.cvPrefillSubject : prefill.subject;
    setStatusMessage(`${contact.prefill.eyebrow}: ${label}`);
    const timer = window.setTimeout(() => {
      prefillCardRef.current?.focus({ preventScroll: true });
    }, 180);
    return () => window.clearTimeout(timer);
  }, [prefill, contact.prefill.eyebrow, content.about.cvPrefillSubject]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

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
          animateScrollReveal('.contact-header', profile, {
            y: Math.round(profile.yOffset * 0.8),
          });

          animateScrollReveal('.contact-info-card', profile, {
            trigger: '.contact-grid',
            y: Math.round(profile.yOffset * 0.8),
            stagger: profile.stagger,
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

  const trackContact = (channel: string, action: 'open' | 'copy') => {
    trackAnalyticsEvent(
      'contact_interaction',
      { channel, action },
      analyticsConsent,
    );
  };

  const fallbackCopyText = (value: string): boolean => {
    const textarea = document.createElement('textarea');
    textarea.value = value;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    }
    textarea.remove();
    return ok;
  };

  const copyText = async (value: string, field: 'email' | 'phone' | 'message') => {
    let copied = false;
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(value);
        copied = true;
      } catch {
        copied = fallbackCopyText(value);
      }
    } else {
      copied = fallbackCopyText(value);
    }

    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }

    if (copied) {
      trackContact(field, 'copy');
      setCopiedField(field);
      setStatusMessage(
        field === 'email'
          ? `${contact.emailLabel}: ${contact.copiedBtn}`
          : field === 'phone'
            ? `${contact.phoneLabel}: ${contact.copiedBtn}`
            : contact.prefill.copiedMessageBtn,
      );
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedField(null);
        setStatusMessage('');
        copyTimerRef.current = null;
      }, 2200);
    } else {
      setCopiedField(null);
      setStatusMessage('');
    }
  };

  const activeSubject = prefill
    ? prefill.intent === 'cv'
      ? content.about.cvPrefillSubject
      : prefill.subject
    : '';
  const activeBody = prefill
    ? prefill.intent === 'cv'
      ? contact.prefill.cvBody
      : `${contact.prefill.defaultBodyPrefix} ${prefill.subject}\n\n`
    : '';
  const activePlainMessage = prefill ? `${activeSubject}\n\n${activeBody}` : '';
  const activeMailtoHref = prefill
    ? `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(activeSubject)}&body=${encodeURIComponent(activeBody)}`
    : '';
  const activeWhatsappHref = prefill
    ? `${CONTACT_INFO.whatsappUrl}?text=${encodeURIComponent(activePlainMessage)}`
    : '';

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative z-20 scroll-mt-24 px-4 py-12 sm:px-6 sm:py-20 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <span className="sr-only" role="status" aria-live="polite">
          {statusMessage}
        </span>
        <div className="contact-header border-b border-[var(--border-subtle)] pb-6 sm:pb-8">
          <p className="text-xs font-medium tracking-[0.18em] text-[var(--fg-secondary)] uppercase">
            {contact.sectionLabel}
          </p>
          <h2 className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-5xl [text-wrap:balance]">
            {contact.heading}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--fg-secondary)]">
            {contact.intro}
          </p>
        </div>

        <div className="contact-grid mt-8 grid grid-cols-1 gap-5 sm:mt-12 md:grid-cols-2 lg:gap-6">
          {prefill && (
            <div
              ref={prefillCardRef}
              tabIndex={-1}
              className="rounded-md border border-[#B84700]/45 bg-[var(--bg-secondary)] p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84700] sm:p-8 md:col-span-2"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs font-medium tracking-[0.16em] text-[#B84700] dark:text-[#FF8A4C] uppercase">
                    {contact.prefill.eyebrow}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold text-[var(--fg-primary)] sm:text-2xl">
                    {activeSubject}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--fg-secondary)]">
                    {contact.prefill.description}
                  </p>
                </div>
                {onClearPrefill && (
                  <button
                    type="button"
                    onClick={onClearPrefill}
                    aria-label={contact.prefill.dismissLabel}
                    className="action-icon -mr-2 -mt-2 shrink-0"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a
                  href={activeMailtoHref}
                  onClick={() =>
                    trackContact(prefill.intent === 'cv' ? 'cv_email' : 'inquiry_email', 'open')
                  }
                  className="action-link action-primary text-xs tracking-[0.08em] uppercase whitespace-nowrap"
                >
                  <span>{contact.prefill.emailBtn}</span>
                </a>
                <a
                  href={activeWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackContact(
                      prefill.intent === 'cv' ? 'cv_whatsapp' : 'inquiry_whatsapp',
                      'open',
                    )
                  }
                  className="action-link action-secondary inline-flex items-center gap-2 text-xs font-medium whitespace-nowrap"
                >
                  <WhatsAppColorIcon className="h-4 w-4 shrink-0" />
                  <span>{contact.prefill.whatsappBtn}</span>
                </a>
                <button
                  type="button"
                  onClick={() => copyText(activePlainMessage, 'message')}
                  className="action-link action-secondary text-xs font-medium whitespace-nowrap"
                >
                  {copiedField === 'message' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[var(--fg-primary)]" aria-hidden="true" />
                      <span>{contact.prefill.copiedMessageBtn}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{contact.prefill.copyMessageBtn}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          <div className="contact-info-card">
            <TiltCard maxTiltDeg={2}>
              <div className="flex h-full flex-col justify-between rounded-md bg-[var(--bg-secondary)] p-6 sm:p-8">
                <div>
                  <p className="text-xs font-medium tracking-[0.14em] text-[var(--fg-muted)] uppercase">
                    {contact.emailLabel}
                  </p>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    onClick={() => trackContact('email', 'open')}
                    className="mt-2.5 inline-flex items-center gap-2.5 font-display text-lg font-semibold text-[var(--fg-primary)] transition-opacity hover:opacity-75 break-all"
                  >
                    <GmailColorIcon className="h-5 w-5 shrink-0" />
                    <span>{CONTACT_INFO.email}</span>
                  </a>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    onClick={() => trackContact('email', 'open')}
                    className="action-link action-primary text-xs tracking-[0.08em] uppercase whitespace-nowrap"
                  >
                    <span>{contact.openMailBtn}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => copyText(CONTACT_INFO.email, 'email')}
                    aria-label={`${contact.copyBtn} (${CONTACT_INFO.email})`}
                    className="action-link action-secondary text-xs font-medium whitespace-nowrap"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[var(--fg-primary)]" aria-hidden="true" />
                        <span>{contact.copiedBtn}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{contact.copyBtn}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </TiltCard>
          </div>

          <div className="contact-info-card">
            <TiltCard maxTiltDeg={2}>
              <div className="flex h-full flex-col justify-between rounded-md bg-[var(--bg-secondary)] p-6 sm:p-8">
                <div>
                  <p className="text-xs font-medium tracking-[0.14em] text-[var(--fg-muted)] uppercase">
                    {contact.phoneLabel}
                  </p>
                  <a
                    href={CONTACT_INFO.phoneHref}
                    onClick={() => trackContact('phone', 'open')}
                    className="mt-2.5 inline-flex items-center gap-2.5 font-display text-lg font-semibold text-[var(--fg-primary)] transition-opacity hover:opacity-75 tabular-nums"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[var(--fg-primary)]" aria-hidden="true" />
                    <span>{CONTACT_INFO.phoneDisplay}</span>
                  </a>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
                  <a
                    href={CONTACT_INFO.phoneHref}
                    onClick={() => trackContact('phone', 'open')}
                    className="action-link action-primary text-xs tracking-[0.08em] uppercase whitespace-nowrap"
                  >
                    <span>{contact.callBtn}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => copyText(CONTACT_INFO.phoneDisplay, 'phone')}
                    aria-label={`${contact.copyPhoneBtn} (${CONTACT_INFO.phoneDisplay})`}
                    className="action-link action-secondary text-xs font-medium whitespace-nowrap"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[var(--fg-primary)]" aria-hidden="true" />
                        <span>{contact.copiedBtn}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{contact.copyPhoneBtn}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </TiltCard>
          </div>

          <div className="contact-info-card rounded-md bg-[var(--bg-secondary)] px-6 py-5 sm:px-8 md:col-span-2">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackContact('whatsapp', 'open')}
                className="action-link action-subtle w-full justify-start text-sm font-medium text-[var(--fg-primary)]"
              >
                <span className="inline-flex min-w-0 items-center gap-2.5">
                  <WhatsAppColorIcon className="h-5 w-5 shrink-0" />
                  <span>{contact.whatsappLabel}</span>
                </span>
              </a>

              <a
                href={CONTACT_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackContact('github', 'open')}
                className="action-link action-subtle w-full justify-start text-sm font-medium text-[var(--fg-primary)]"
              >
                <span className="inline-flex min-w-0 items-center gap-2.5">
                  <GitHubColorIcon className="h-5 w-5 shrink-0" />
                  <span>{contact.githubLabel}</span>
                </span>
              </a>

              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackContact('instagram', 'open')}
                className="action-link action-subtle w-full justify-start text-sm font-medium text-[var(--fg-primary)]"
              >
                <span className="inline-flex min-w-0 items-center gap-2.5">
                  <InstagramColorIcon className="h-5 w-5 shrink-0" />
                  <span>{contact.instagramLabel}</span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
