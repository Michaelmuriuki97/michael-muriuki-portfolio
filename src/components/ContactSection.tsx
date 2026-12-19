import { useEffect, useRef, useState } from 'react';
import { Mail, Phone, Instagram, Github, Copy, Check } from 'lucide-react';
import { useConsent } from '../context/ConsentContext';
import { CONTACT_INFO } from '../data/portfolio';
import { usePortfolioContent } from '../hooks/usePortfolioContent';
import { useSpatialMotion } from '../hooks/useSpatialMotion';
import { trackAnalyticsEvent } from '../lib/analytics';
import { TiltCard } from './TiltCard';
import { WhatsAppIcon } from './WhatsAppIcon';

export function ContactSection() {
  const { analyticsConsent } = useConsent();
  const content = usePortfolioContent();
  const contact = content.contact;
  const { reducedMotion, enableScrollReveal } = useSpatialMotion();
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const sectionRef = useRef<HTMLElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);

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

        <div className="contact-grid mt-8 grid grid-cols-1 gap-5 sm:mt-12 md:grid-cols-2 lg:gap-6">
          <div className="contact-info-card">
            <TiltCard maxTiltDeg={3}>
              <div className="spatial-glass-elevated flex h-full flex-col justify-between rounded-2xl p-6 sm:p-7">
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

                <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-2">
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
              <div className="spatial-glass-elevated flex h-full flex-col justify-between rounded-2xl p-6 sm:p-7">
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

                <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-2">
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

          <div className="contact-info-card spatial-glass rounded-2xl p-5 sm:p-6 md:col-span-2">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackContact('whatsapp', 'open')}
                className="action-link action-subtle w-full justify-start text-sm font-medium text-white"
              >
                <span className="inline-flex min-w-0 items-center gap-2.5">
                  <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#8063B5]" />
                  <span>{contact.whatsappLabel}</span>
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
