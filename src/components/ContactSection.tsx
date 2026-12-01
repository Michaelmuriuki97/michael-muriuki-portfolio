import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  Mail,
  Phone,
  Instagram,
  Github,
  ArrowUpRight,
  Copy,
  Check,
  Send,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CONTACT_INFO, PORTFOLIO_CONTENT } from '../data/portfolio';
import { useSpatialMotion } from '../hooks/useSpatialMotion';
import {
  animateScrollReveal,
  ensureGsapRegistered,
  getGsapMotionProfile,
  gsap,
} from '../lib/gsap';
import { MagneticButton } from './MagneticButton';
import { TiltCard } from './TiltCard';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  companyWebsite: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
  companyWebsite: '',
};

export function ContactSection() {
  const { language } = useLanguage();
  const contact = PORTFOLIO_CONTENT[language].contact;
  const { reducedMotion, enableScrollReveal } = useSpatialMotion();
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState<string>('');
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!enableScrollReveal || !sectionRef.current) return;

    ensureGsapRegistered();
    const profile = getGsapMotionProfile(reducedMotion);

    const ctx = gsap.context(() => {
      animateScrollReveal('.contact-header', profile, {
        y: Math.round(profile.yOffset * 0.8),
      });

      animateScrollReveal('.contact-info-card', profile, {
        trigger: '.contact-info-col',
        y: Math.round(profile.yOffset * 0.8),
        stagger: profile.stagger,
      });

      animateScrollReveal('.contact-form-card', profile, {
        trigger: '.contact-form-card',
        y: profile.yOffset,
        scale: profile.scaleFrom,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [enableScrollReveal, reducedMotion]);

  useEffect(() => {
    const onPrefill = (event: Event) => {
      const detail = (event as CustomEvent<{ subject?: string }>).detail;
      if (detail?.subject) {
        setForm((prev) => ({ ...prev, subject: detail.subject ?? prev.subject }));
        setStatus('idle');
        setFeedback('');
        window.setTimeout(() => {
          nameInputRef.current?.focus();
        }, 350);
      }
    };
    window.addEventListener('mm:prefill-contact', onPrefill);
    return () => window.removeEventListener('mm:prefill-contact', onPrefill);
  }, []);

  const copyText = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2200);
    } catch {
      setCopiedField(null);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setFieldErrors({});
    setFeedback('');

    const localErrors: Record<string, string> = {};
    if (form.name.trim().length < 2) {
      localErrors.name = contact.form.errName;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      localErrors.email = contact.form.errEmail;
    }
    if (form.subject.trim().length < 3) {
      localErrors.subject = contact.form.errSubject;
    }
    if (form.message.trim().length < 10) {
      localErrors.message = contact.form.errMessage;
    }

    if (Object.keys(localErrors).length > 0) {
      setFieldErrors(localErrors);
      setStatus('error');
      setFeedback(contact.form.errSummary);
      return;
    }

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const rawText = await response.text();
      let data: {
        ok?: boolean;
        message?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      } = {};
      if (rawText) {
        try {
          data = JSON.parse(rawText) as typeof data;
        } catch {
          data = {};
        }
      }

      if (!response.ok || data.ok !== true) {
        setFieldErrors(data.fieldErrors ?? {});
        setStatus('error');
        setFeedback(
          data.error ||
            `Server error (${response.status}). Please email ${CONTACT_INFO.email} directly.`,
        );
        return;
      }

      setStatus('success');
      setFeedback(data.message || contact.form.successFallback);
      setForm(INITIAL_FORM);
    } catch {
      setStatus('error');
      setFeedback(contact.form.errNetwork);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative z-20 scroll-mt-24 px-4 py-12 sm:px-6 sm:py-20 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="contact-header border-b border-white/10 pb-6 sm:pb-8">
          <p className="text-xs font-medium tracking-[0.18em] text-[#8063B5] uppercase">
            {contact.sectionLabel}
          </p>
          <h2 className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight text-white sm:text-5xl [text-wrap:balance]">
            {contact.heading}
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 sm:mt-12 lg:grid-cols-12 lg:gap-12">
          <div className="contact-info-col flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="space-y-4">
              <p className="contact-info-card text-base leading-relaxed text-[#D9D9E0]/85">
                {contact.intro}
              </p>

              <div className="contact-info-card">
                <TiltCard maxTiltDeg={3}>
                  <div className="spatial-glass-elevated rounded-2xl p-5">
                    <p className="text-xs font-medium tracking-[0.14em] text-[#D9D9E0]/75 uppercase">
                      {contact.phoneLabel}
                    </p>
                    <a
                      href={CONTACT_INFO.phoneHref}
                      className="mt-2 inline-flex items-center gap-2 font-display text-lg font-semibold text-white transition-colors hover:text-[#D9D9E0] tabular-nums"
                    >
                      <Phone className="h-4 w-4 shrink-0 text-[#8063B5]" aria-hidden="true" />
                      <span>{CONTACT_INFO.phoneDisplay}</span>
                    </a>

                    <div className="mt-3.5 flex flex-wrap gap-2.5">
                      <button
                        type="button"
                        onClick={() => copyText(CONTACT_INFO.phoneDisplay, 'phone')}
                        className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-white/[0.1] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8063B5]"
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
                        className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-[#4A071F] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#660c2c] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8063B5]"
                      >
                        <span>{contact.callBtn}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </TiltCard>
              </div>

              <div className="contact-info-card">
                <TiltCard maxTiltDeg={3}>
                  <div className="spatial-glass-elevated rounded-2xl p-5">
                    <p className="text-xs font-medium tracking-[0.14em] text-[#D9D9E0]/75 uppercase">
                      {contact.emailLabel}
                    </p>
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="mt-2 inline-flex items-center gap-2 font-display text-lg font-semibold text-white transition-colors hover:text-[#D9D9E0] break-all"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-[#8063B5]" aria-hidden="true" />
                      <span>{CONTACT_INFO.email}</span>
                    </a>

                    <div className="mt-3.5 flex flex-wrap gap-2.5">
                      <button
                        type="button"
                        onClick={() => copyText(CONTACT_INFO.email, 'email')}
                        className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-white/[0.1] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8063B5]"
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
                        className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-[#4A071F] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#660c2c] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8063B5]"
                      >
                        <span>{contact.openMailBtn}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </TiltCard>
              </div>

              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-info-card spatial-glass flex min-h-[58px] items-center justify-between rounded-2xl px-5 py-3.5 text-sm font-medium text-white transition-colors hover:border-[#8063B5]/50 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8063B5]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Instagram className="h-4 w-4 text-[#8063B5]" aria-hidden="true" />
                  <span>{contact.instagramLabel}</span>
                  <span className="text-[#D9D9E0]/70">·</span>
                  <span className="font-mono text-xs text-[#D9D9E0]/85">
                    @{CONTACT_INFO.instagramHandle}
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#D9D9E0]/75" aria-hidden="true" />
              </a>

              <div className="contact-info-card grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={CONTACT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${contact.whatsappLabel} (${CONTACT_INFO.phoneDisplay})`}
                  className="spatial-glass flex min-h-[52px] items-center justify-between gap-2 rounded-2xl px-5 py-3 text-sm font-medium text-white transition-colors hover:border-[#8063B5]/50 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8063B5]"
                >
                  <span className="inline-flex min-w-0 items-center gap-2.5">
                    <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#8063B5]" />
                    <span className="shrink-0">{contact.whatsappLabel}</span>
                    <span className="hidden font-mono text-[11px] text-[#D9D9E0]/75 tabular-nums xl:inline truncate">
                      {CONTACT_INFO.whatsappNumber}
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#D9D9E0]/75" aria-hidden="true" />
                </a>
                <a
                  href={CONTACT_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="spatial-glass flex min-h-[52px] items-center justify-between rounded-2xl px-5 py-3 text-sm font-medium text-white transition-colors hover:border-[#8063B5]/50 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8063B5]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Github className="h-4 w-4 text-[#8063B5]" aria-hidden="true" />
                    <span>{contact.githubLabel}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#D9D9E0]/75" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="contact-form-card lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="spatial-glass-elevated specular-surface rounded-3xl p-6 sm:p-8"
            >
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="companyWebsite">Company Website</label>
                <input
                  id="companyWebsite"
                  name="companyWebsite"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.companyWebsite}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, companyWebsite: e.target.value }))
                  }
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[#D9D9E0]/85"
                  >
                    {contact.form.nameLabel}
                  </label>
                  <input
                    ref={nameInputRef}
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined}
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder={contact.form.namePlaceholder}
                    className="mt-2 w-full rounded-xl border border-white/12 bg-[#09090D]/75 px-4 py-3 text-sm text-white placeholder:text-[#D9D9E0]/45 transition-colors focus:border-[#8063B5] focus:outline-none focus:ring-2 focus:ring-[#8063B5]/35"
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
                    className="block text-xs font-medium text-[#D9D9E0]/90"
                  >
                    {contact.form.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
                    value={form.email}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder={contact.form.emailPlaceholder}
                    className="mt-2 w-full rounded-xl border border-white/12 bg-[#09090D]/75 px-4 py-3 text-sm text-white placeholder:text-[#D9D9E0]/45 transition-colors focus:border-[#8063B5] focus:outline-none focus:ring-2 focus:ring-[#8063B5]/35"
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
                  className="block text-xs font-medium text-[#D9D9E0]/90"
                >
                  {contact.form.subjectLabel}
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  aria-invalid={Boolean(fieldErrors.subject)}
                  aria-describedby={fieldErrors.subject ? 'contact-subject-error' : undefined}
                  value={form.subject}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, subject: e.target.value }))
                  }
                  placeholder={contact.form.subjectPlaceholder}
                  className="mt-2 w-full rounded-xl border border-white/12 bg-[#09090D]/75 px-4 py-3 text-sm text-white placeholder:text-[#D9D9E0]/45 transition-colors focus:border-[#8063B5] focus:outline-none focus:ring-2 focus:ring-[#8063B5]/35"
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
                  className="block text-xs font-medium text-[#D9D9E0]/90"
                >
                  {contact.form.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={fieldErrors.message ? 'contact-message-error' : undefined}
                  value={form.message}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, message: e.target.value }))
                  }
                  placeholder={contact.form.messagePlaceholder}
                  className="mt-2 w-full resize-y rounded-xl border border-white/12 bg-[#09090D]/75 px-4 py-3 text-sm text-white placeholder:text-[#D9D9E0]/45 transition-colors focus:border-[#8063B5] focus:outline-none focus:ring-2 focus:ring-[#8063B5]/35"
                />
                {fieldErrors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs text-rose-300">
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              {feedback && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`mt-5 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm ${
                    status === 'success'
                      ? 'border-emerald-400/30 bg-emerald-950/30 text-emerald-200'
                      : 'border-rose-400/30 bg-rose-950/30 text-rose-200'
                  }`}
                >
                  {status === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                  <span>{feedback}</span>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-[#D9D9E0]/75">
                  {contact.form.validationHint}
                </span>
                <MagneticButton>
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#4A071F] px-6 py-3 text-sm font-semibold text-white border border-white/20 shadow-lg shadow-[#4A071F]/35 transition-all duration-200 hover:bg-[#660c2c] disabled:opacity-60 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8063B5]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {status === 'submitting'
                        ? contact.form.submittingBtn
                        : contact.form.submitBtn}
                    </span>
                  </button>
                </MagneticButton>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
