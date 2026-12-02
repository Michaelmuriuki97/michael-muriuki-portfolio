import { useEffect, useRef, useState } from 'react';
import {
  Mail,
  Phone,
  Instagram,
  Github,
  ArrowUpRight,
  Copy,
  Check,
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
import { TiltCard } from './TiltCard';
import { WhatsAppIcon } from './WhatsAppIcon';

export function ContactSection() {
  const { language } = useLanguage();
  const contact = PORTFOLIO_CONTENT[language].contact;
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
    }, sectionRef);

    return () => ctx.revert();
  }, [enableScrollReveal, reducedMotion]);

  const copyText = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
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
          <p className="text-xs font-medium tracking-[0.18em] text-[#8063B5] uppercase">
            {contact.sectionLabel}
          </p>
          <h2 className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight text-white sm:text-5xl [text-wrap:balance]">
            {contact.heading}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#D9D9E0]/85">
            {contact.intro}
          </p>
        </div>

        <div className="contact-info-col mt-8 space-y-5 sm:mt-12 sm:space-y-6">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
            <div className="contact-info-card h-full">
              <TiltCard maxTiltDeg={3} className="h-full">
                <div className="spatial-glass-elevated flex h-full flex-col justify-between rounded-2xl p-6">
                  <div>
                    <p className="text-xs font-medium tracking-[0.14em] text-[#D9D9E0]/75 uppercase">
                      {contact.phoneLabel}
                    </p>
                    <a
                      href={CONTACT_INFO.phoneHref}
                      className="mt-2.5 inline-flex items-center gap-2.5 font-display text-lg font-semibold text-white transition-colors hover:text-[#D9D9E0] tabular-nums sm:text-xl"
                    >
                      <Phone className="h-4 w-4 shrink-0 text-[#8063B5]" aria-hidden="true" />
                      <span>{CONTACT_INFO.phoneDisplay}</span>
                    </a>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2.5">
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

            <div className="contact-info-card h-full">
              <TiltCard maxTiltDeg={3} className="h-full">
                <div className="spatial-glass-elevated flex h-full flex-col justify-between rounded-2xl p-6">
                  <div>
                    <p className="text-xs font-medium tracking-[0.14em] text-[#D9D9E0]/75 uppercase">
                      {contact.emailLabel}
                    </p>
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="mt-2.5 inline-flex items-center gap-2.5 font-display text-lg font-semibold text-white transition-colors hover:text-[#D9D9E0] break-all sm:text-xl"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-[#8063B5]" aria-hidden="true" />
                      <span>{CONTACT_INFO.email}</span>
                    </a>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2.5">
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
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <a
              href={CONTACT_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-info-card spatial-glass flex min-h-[60px] items-center justify-between gap-3 rounded-2xl px-5 py-3.5 text-sm font-medium text-white transition-colors hover:border-[#8063B5]/50 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8063B5]"
            >
              <span className="inline-flex min-w-0 items-center gap-2.5">
                <Instagram className="h-4 w-4 shrink-0 text-[#8063B5]" aria-hidden="true" />
                <span className="shrink-0">{contact.instagramLabel}</span>
                <span className="text-[#D9D9E0]/70" aria-hidden="true">·</span>
                <span className="truncate font-mono text-xs text-[#D9D9E0]/85">
                  @{CONTACT_INFO.instagramHandle}
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#D9D9E0]/75" aria-hidden="true" />
            </a>

            <a
              href={CONTACT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${contact.whatsappLabel} (${CONTACT_INFO.phoneDisplay})`}
              className="contact-info-card spatial-glass flex min-h-[60px] items-center justify-between gap-3 rounded-2xl px-5 py-3.5 text-sm font-medium text-white transition-colors hover:border-[#8063B5]/50 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8063B5]"
            >
              <span className="inline-flex min-w-0 items-center gap-2.5">
                <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#8063B5]" />
                <span className="shrink-0">{contact.whatsappLabel}</span>
                <span className="text-[#D9D9E0]/70" aria-hidden="true">·</span>
                <span className="truncate font-mono text-xs text-[#D9D9E0]/85 tabular-nums">
                  {CONTACT_INFO.whatsappNumber}
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#D9D9E0]/75" aria-hidden="true" />
            </a>

            <a
              href={CONTACT_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-info-card spatial-glass flex min-h-[60px] items-center justify-between gap-3 rounded-2xl px-5 py-3.5 text-sm font-medium text-white transition-colors hover:border-[#8063B5]/50 hover:bg-white/[0.06] sm:col-span-2 lg:col-span-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8063B5]"
            >
              <span className="inline-flex min-w-0 items-center gap-2.5">
                <Github className="h-4 w-4 shrink-0 text-[#8063B5]" aria-hidden="true" />
                <span>{contact.githubLabel}</span>
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#D9D9E0]/75" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
