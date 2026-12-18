import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  Mail,
  Phone,
  Instagram,
  Github,
  Copy,
  Check,
  Send,
  AlertCircle,
  CheckCircle2,
  Loader2,
} from 'lucide-react';
import { useConsent } from '../context/ConsentContext';
import { CONTACT_INFO } from '../data/portfolio';
import { usePortfolioContent } from '../hooks/usePortfolioContent';
import { useSpatialMotion } from '../hooks/useSpatialMotion';
import { trackAnalyticsEvent } from '../lib/analytics';
import { TiltCard } from './TiltCard';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
  companyWebsite: string;
}

type FieldKey = 'name' | 'email' | 'subject' | 'message';

const QUICK_TOPICS = [
  { label: 'Engineering Role', subject: 'Software Engineering Role Inquiry' },
  { label: 'AI Workflow', subject: 'AI Systems & Automation Collaboration' },
  { label: 'Clinical Tech', subject: 'Clinical Decision Support & Health Tech Inquiry' },
  { label: 'Request CV', subject: 'CV Request: Michael Muriuki' },
];

export function ContactSection({ initialSubject = '' }: { initialSubject?: string }) {
  const { analyticsConsent } = useConsent();
  const content = usePortfolioContent();
  const contact = content.contact;
  const { reducedMotion, enableScrollReveal } = useSpatialMotion();
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: initialSubject,
    message: '',
    companyWebsite: '',
  });
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<FieldKey, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const sectionRef = useRef<HTMLElement | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!initialSubject) return;
    setValues((prev) => ({ ...prev, subject: initialSubject }));
    setFieldErrors((prev) => ({ ...prev, subject: undefined }));
  }, [initialSubject]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const onPrefill = (event: Event) => {
      const custom = event as CustomEvent<{ subject?: string; message?: string }>;
      const nextSubject = custom.detail?.subject?.trim();
      const nextMessage = custom.detail?.message?.trim();

      if (nextSubject || nextMessage) {
        setValues((prev) => ({
          ...prev,
          subject: nextSubject || prev.subject,
          message: nextMessage || prev.message,
        }));
        setFieldErrors((prev) => ({
          ...prev,
          subject: undefined,
          message: nextMessage ? undefined : prev.message,
        }));
        setSubmitStatus(null);
        window.setTimeout(() => {
          nameInputRef.current?.focus({ preventScroll: true });
        }, 120);
      }
    };

    window.addEventListener('mm:prefill-contact', onPrefill);
    return () => window.removeEventListener('mm:prefill-contact', onPrefill);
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

  const trackContact = (
    channel: string,
    action: 'open' | 'copy' | 'submit' | 'submit_error',
  ) => {
    trackAnalyticsEvent(
      'contact_interaction',
      { channel, action },
      analyticsConsent,
    );
  };

  const copyText = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      trackContact(field, 'copy');
      setCopiedField(field);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedField(null);
        copyTimerRef.current = null;
      }, 2200);
    } catch {
      setCopiedField(null);
    }
  };

  const validateClient = (draft: FormValues): Partial<Record<FieldKey, string>> => {
    const errors: Partial<Record<FieldKey, string>> = {};
    if (draft.name.trim().length < 2) {
      errors.name = contact.form.errName;
    }
    if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/.test(draft.email.trim())) {
      errors.email = contact.form.errEmail;
    }
    if (draft.subject.trim().length < 3) {
      errors.subject = contact.form.errSubject;
    }
    if (draft.message.trim().length < 10) {
      errors.message = contact.form.errMessage;
    }
    return errors;
  };

  const handleFieldChange = (field: FieldKey, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitStatus) {
      setSubmitStatus(null);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    const clientErrors = validateClient(values);
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setSubmitStatus({
        type: 'error',
        text: contact.form.errSummary,
      });
      return;
    }

    setSubmitting(true);
    setFieldErrors({});
    setSubmitStatus(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
          companyWebsite: values.companyWebsite,
        }),
      });

      let payload: {
        ok?: boolean;
        error?: string;
        message?: string;
        fieldErrors?: Partial<Record<FieldKey, string>>;
      } | null = null;

      try {
        payload = (await response.json()) as {
          ok?: boolean;
          error?: string;
          message?: string;
          fieldErrors?: Partial<Record<FieldKey, string>>;
        };
      } catch {
        payload = null;
      }

      if (!response.ok || !payload?.ok) {
        if (payload?.fieldErrors) {
          setFieldErrors(payload.fieldErrors);
        }
        trackContact('form', 'submit_error');
        setSubmitStatus({
          type: 'error',
          text: payload?.error || contact.form.errNetwork,
        });
        return;
      }

      trackContact('form', 'submit');
      setValues({
        name: '',
        email: '',
        subject: '',
        message: '',
        companyWebsite: '',
      });
      setSubmitStatus({
        type: 'success',
        text: payload.message || contact.form.successFallback,
      });
    } catch {
      trackContact('form', 'submit_error');
      setSubmitStatus({
        type: 'error',
        text: contact.form.errNetwork,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const inputBaseClass =
    'mt-2 w-full rounded-xl border bg-[#0B0B10]/90 px-4 py-3 text-sm text-white placeholder:text-[#D9D9E0]/45 transition-colors focus:outline-none focus:ring-2 focus:ring-[#B79CED]';

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative z-20 scroll-mt-24 px-4 py-12 sm:px-6 sm:py-20 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="contact-header border-b border-white/10 pb-6 sm:pb-8">
          <p className="text-xs font-medium tracking-[0.18em] text-[#9F83D5] uppercase">
            {contact.sectionLabel}
          </p>
          <h2 className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight text-white sm:text-5xl [text-wrap:balance]">
            {contact.heading}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#D9D9E0]/85">
            {contact.intro}
          </p>
        </div>

        <div className="contact-grid mt-8 grid grid-cols-1 gap-6 sm:mt-12 lg:grid-cols-12 lg:items-start lg:gap-8">
          {/* Left Column: Direct Channels */}
          <div className="space-y-5 lg:col-span-5">
            <div className="contact-info-card">
              <TiltCard maxTiltDeg={3}>
                <div className="spatial-glass-elevated flex flex-col justify-between rounded-2xl p-6">
                  <div>
                    <p className="text-xs font-medium tracking-[0.14em] text-[#D9D9E0]/75 uppercase">
                      {contact.emailLabel}
                    </p>
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      onClick={() => trackContact('email', 'open')}
                      className="mt-2.5 inline-flex items-center gap-2.5 font-display text-lg font-semibold text-white transition-colors hover:text-[#D9D9E0] break-all"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-[#8063B5]" aria-hidden="true" />
                      <span>{CONTACT_INFO.email}</span>
                    </a>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-2">
                    <button
                      type="button"
                      onClick={() => copyText(CONTACT_INFO.email, 'email')}
                      className="action-link action-subtle text-xs font-medium whitespace-nowrap"
                    >
                      {copiedField === 'email' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                          <span>{contact.copiedBtn}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{contact.copyBtn}</span>
                        </>
                      )}
                    </button>
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      onClick={() => trackContact('email', 'open')}
                      className="action-link action-primary text-xs tracking-[0.08em] uppercase whitespace-nowrap"
                    >
                      <span>{contact.openMailBtn}</span>
                    </a>
                  </div>
                </div>
              </TiltCard>
            </div>

            <div className="contact-info-card">
              <TiltCard maxTiltDeg={3}>
                <div className="spatial-glass-elevated flex flex-col justify-between rounded-2xl p-6">
                  <div>
                    <p className="text-xs font-medium tracking-[0.14em] text-[#D9D9E0]/75 uppercase">
                      {contact.phoneLabel}
                    </p>
                    <a
                      href={CONTACT_INFO.phoneHref}
                      onClick={() => trackContact('phone', 'open')}
                      className="mt-2.5 inline-flex items-center gap-2.5 font-display text-lg font-semibold text-white transition-colors hover:text-[#D9D9E0] tabular-nums"
                    >
                      <Phone className="h-4 w-4 shrink-0 text-[#8063B5]" aria-hidden="true" />
                      <span>{CONTACT_INFO.phoneDisplay}</span>
                    </a>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-2">
                    <button
                      type="button"
                      onClick={() => copyText(CONTACT_INFO.phoneDisplay, 'phone')}
                      className="action-link action-subtle text-xs font-medium whitespace-nowrap"
                    >
                      {copiedField === 'phone' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                          <span>{contact.copiedBtn}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{contact.copyBtn}</span>
                        </>
                      )}
                    </button>
                    <a
                      href={CONTACT_INFO.phoneHref}
                      onClick={() => trackContact('phone', 'open')}
                      className="action-link action-primary text-xs tracking-[0.08em] uppercase whitespace-nowrap"
                    >
                      <span>{contact.callBtn}</span>
                    </a>
                  </div>
                </div>
              </TiltCard>
            </div>

            <div className="contact-info-card spatial-glass rounded-2xl p-5 space-y-2">
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackContact('whatsapp', 'open')}
                className="action-link action-subtle w-full justify-start text-sm font-medium text-white"
              >
                <span className="inline-flex min-w-0 items-center gap-2.5">
                  <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#8063B5]" />
                  <span className="shrink-0">{contact.whatsappLabel}</span>
                  <span className="truncate font-mono text-xs text-[#D9D9E0]/75 tabular-nums">
                    {CONTACT_INFO.whatsappNumber}
                  </span>
                </span>
              </a>

              <a
                href={CONTACT_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackContact('github', 'open')}
                className="action-link action-subtle w-full justify-start text-sm font-medium text-white"
              >
                <span className="inline-flex min-w-0 items-center gap-2.5">
                  <Github className="h-4 w-4 shrink-0 text-[#8063B5]" aria-hidden="true" />
                  <span>{contact.githubLabel}</span>
                  <span className="truncate font-mono text-xs text-[#D9D9E0]/75">
                    Michaelmuriuki97
                  </span>
                </span>
              </a>

              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackContact('instagram', 'open')}
                className="action-link action-subtle w-full justify-start text-sm font-medium text-white"
              >
                <span className="inline-flex min-w-0 items-center gap-2.5">
                  <Instagram className="h-4 w-4 shrink-0 text-[#8063B5]" aria-hidden="true" />
                  <span className="shrink-0">{contact.instagramLabel}</span>
                  <span className="truncate font-mono text-xs text-[#D9D9E0]/75">
                    @{CONTACT_INFO.instagramHandle}
                  </span>
                </span>
              </a>
            </div>
          </div>

          {/* Right Column: Quick Message Form */}
          <div className="contact-info-card lg:col-span-7">
            <form
              noValidate
              onSubmit={handleSubmit}
              className="spatial-glass-elevated rounded-2xl p-6 sm:p-8"
            >
              <div className="flex flex-col gap-3 border-b border-white/10 pb-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-white sm:text-xl">
                    {contact.form.submitBtn}
                  </h3>
                  <span className="font-mono text-xs text-[#D9D9E0]/60">
                    {contact.form.validationHint}
                  </span>
                </div>

                {/* Quick Subject Presets (clean text tabs, zero pills) */}
                <div
                  role="group"
                  aria-label="Quick inquiry topics"
                  className="flex flex-wrap items-center gap-x-5 gap-y-1 pt-1"
                >
                  {QUICK_TOPICS.map((topic) => {
                    const isSelected = values.subject === topic.subject;
                    return (
                      <button
                        key={topic.label}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => handleFieldChange('subject', topic.subject)}
                        className={`action-link action-subtle text-xs font-medium whitespace-nowrap ${
                          isSelected ? 'is-active' : ''
                        }`}
                      >
                        <span>{topic.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Honeypot anti-spam field */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-company-website">Company Website</label>
                <input
                  id="contact-company-website"
                  name="companyWebsite"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.companyWebsite}
                  onChange={(e) =>
                    setValues((prev) => ({ ...prev, companyWebsite: e.target.value }))
                  }
                />
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium tracking-[0.1em] text-[#D9D9E0]/85 uppercase"
                  >
                    {contact.form.nameLabel}
                  </label>
                  <input
                    ref={nameInputRef}
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    maxLength={120}
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    placeholder={contact.form.namePlaceholder}
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined}
                    className={`${inputBaseClass} ${
                      fieldErrors.name
                        ? 'border-rose-400/80'
                        : 'border-white/15 hover:border-white/25'
                    }`}
                  />
                  {fieldErrors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs text-rose-300">
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium tracking-[0.1em] text-[#D9D9E0]/85 uppercase"
                  >
                    {contact.form.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    maxLength={160}
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    placeholder={contact.form.emailPlaceholder}
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
                    className={`${inputBaseClass} ${
                      fieldErrors.email
                        ? 'border-rose-400/80'
                        : 'border-white/15 hover:border-white/25'
                    }`}
                  />
                  {fieldErrors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs text-rose-300">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium tracking-[0.1em] text-[#D9D9E0]/85 uppercase"
                >
                  {contact.form.subjectLabel}
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  maxLength={160}
                  value={values.subject}
                  onChange={(e) => handleFieldChange('subject', e.target.value)}
                  placeholder={contact.form.subjectPlaceholder}
                  aria-invalid={Boolean(fieldErrors.subject)}
                  aria-describedby={fieldErrors.subject ? 'contact-subject-error' : undefined}
                  className={`${inputBaseClass} ${
                    fieldErrors.subject
                      ? 'border-rose-400/80'
                      : 'border-white/15 hover:border-white/25'
                  }`}
                />
                {fieldErrors.subject && (
                  <p id="contact-subject-error" className="mt-1.5 text-xs text-rose-300">
                    {fieldErrors.subject}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium tracking-[0.1em] text-[#D9D9E0]/85 uppercase"
                >
                  {contact.form.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  maxLength={3000}
                  value={values.message}
                  onChange={(e) => handleFieldChange('message', e.target.value)}
                  placeholder={contact.form.messagePlaceholder}
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={fieldErrors.message ? 'contact-message-error' : undefined}
                  className={`${inputBaseClass} resize-y ${
                    fieldErrors.message
                      ? 'border-rose-400/80'
                      : 'border-white/15 hover:border-white/25'
                  }`}
                />
                {fieldErrors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs text-rose-300">
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              {submitStatus && (
                <div
                  role={submitStatus.type === 'error' ? 'alert' : 'status'}
                  className={`mt-5 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm ${
                    submitStatus.type === 'success'
                      ? 'border-emerald-400/35 bg-emerald-950/30 text-emerald-200'
                      : 'border-rose-400/35 bg-rose-950/30 text-rose-200'
                  }`}
                >
                  {submitStatus.type === 'success' ? (
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                  ) : (
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-rose-400"
                      aria-hidden="true"
                    />
                  )}
                  <span>{submitStatus.text}</span>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <button
                  type="submit"
                  disabled={submitting}
                  className="action-link action-primary text-xs tracking-[0.12em] uppercase whitespace-nowrap"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                      <span>{contact.form.submittingBtn}</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5 text-[#E7A2B8]" aria-hidden="true" />
                      <span>{contact.form.submitBtn}</span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  onClick={() => trackContact('email', 'open')}
                  className="text-xs text-[#D9D9E0]/65 underline decoration-white/25 underline-offset-4 hover:text-white"
                >
                  {CONTACT_INFO.email}
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
