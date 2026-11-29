import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { CONTACT_INFO, PORTFOLIO_CONTENT } from '../data/portfolio';

interface PortraitFrameProps {
  compact?: boolean;
}

export function PortraitFrame({ compact = true }: PortraitFrameProps) {
  const { language } = useLanguage();
  const aboutCopy = PORTFOLIO_CONTENT[language].about;
  const [imageError, setImageError] = useState(false);

  return (
    <div className="relative mx-auto w-full max-w-[356px]">
      {/* Subtle architectural rim-glow aura behind glass frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 -z-10 rounded-[2rem] opacity-75"
        style={{
          background:
            'radial-gradient(circle at 28% 18%, rgba(128, 99, 181, 0.24) 0%, rgba(74, 7, 31, 0.34) 50%, transparent 78%)',
        }}
      />

      <div className="spatial-glass-elevated group relative overflow-hidden rounded-[1.75rem] p-2.5 sm:p-3">
        {/* Specular top edge hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
        />

        <div
          className={`relative w-full overflow-hidden rounded-[1.2rem] border border-white/15 bg-[#101016] shadow-inner ${
            compact ? 'aspect-[4/4.6]' : 'aspect-[3/3.8]'
          }`}
        >
          {!imageError ? (
            <>
              <img
                src={CONTACT_INFO.portraitSrc}
                alt="Michael Muriuki in pharmaceutical laboratory coat"
                width={3024}
                height={4032}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover object-[50%_13%] transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
              {/* Subtle internal glass edge rim without blocking the portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[1.2rem] ring-1 ring-inset ring-white/15"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#09090D]/50 to-transparent"
              />
            </>
          ) : (
            <div className="relative flex h-full w-full flex-col justify-between bg-[#121218] p-6 sm:p-8">
              <div className="relative z-10 flex items-center justify-between text-xs text-[#D9D9E0]/75">
                <span>
                  {CONTACT_INFO.firstName} {CONTACT_INFO.lastName}
                </span>
                <span className="font-mono tabular-nums">MM</span>
              </div>
              <div className="relative z-10 my-auto text-center">
                <p className="font-display text-xl font-bold text-white">
                  {CONTACT_INFO.firstName} {CONTACT_INFO.lastName}
                </p>
                <p className="mt-1 text-xs text-[#D9D9E0]/70">
                  {aboutCopy.portraitCaptionRole}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Clean architectural caption mat below portrait so subject stays 100% unobstructed */}
        <div className="mt-3 flex items-end justify-between gap-3 px-1.5 pb-1">
          <div className="min-w-0">
            <p className="font-display text-sm font-bold tracking-tight text-white sm:text-base">
              {CONTACT_INFO.firstName} {CONTACT_INFO.lastName}
            </p>
            <p className="mt-0.5 truncate text-xs text-[#D9D9E0]/80">
              {aboutCopy.portraitCaptionRole}
            </p>
          </div>
          <span className="shrink-0 font-mono text-[11px] font-medium tracking-[0.14em] text-[#B79CED] tabular-nums">
            KENYA
          </span>
        </div>
      </div>
    </div>
  );
}
