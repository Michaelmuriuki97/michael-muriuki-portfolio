import { useState } from 'react';
import { CONTACT_INFO } from '../data/portfolio';
import { usePortfolioContent } from '../hooks/usePortfolioContent';

interface PortraitFrameProps {
  compact?: boolean;
}

export function PortraitFrame({ compact: _compact = true }: PortraitFrameProps) {
  const aboutCopy = usePortfolioContent().about;
  const [imageError, setImageError] = useState(false);

  return (
    <div className="relative mx-auto w-full max-w-[360px]">
      <div className="relative overflow-hidden rounded-md bg-[#F5F5F5]">
        <div className="relative aspect-[896/1195] w-full overflow-hidden bg-[#EAEAEA]">
          {!imageError ? (
            <picture className="block h-full w-full">
              <source srcSet="/assets/optimized/portrait-frame.webp" type="image/webp" />
              <img
                src={CONTACT_INFO.portraitSrc}
                alt="Michael Muriuki in pharmaceutical laboratory coat"
                width={896}
                height={1195}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover object-center grayscale contrast-[1.06]"
              />
            </picture>
          ) : (
            <div className="relative flex h-full w-full flex-col justify-between bg-[#EAEAEA] p-6 sm:p-8">
              <div className="flex items-center justify-between text-xs text-[#525252]">
                <span>
                  {CONTACT_INFO.firstName} {CONTACT_INFO.lastName}
                </span>
                <span className="font-mono tabular-nums">MM</span>
              </div>
              <div className="my-auto text-center">
                <p className="font-display text-xl font-bold text-[#000000]">
                  {CONTACT_INFO.firstName} {CONTACT_INFO.lastName}
                </p>
                <p className="mt-1 text-xs text-[#525252]">
                  {aboutCopy.portraitCaptionRole}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Clean monochrome caption mat below portrait */}
        <div className="flex items-end justify-between gap-3 px-4 py-4">
          <div className="min-w-0">
            <p className="font-display text-sm font-bold tracking-tight text-[#000000] sm:text-base">
              {CONTACT_INFO.firstName} {CONTACT_INFO.lastName}
            </p>
            <p className="mt-0.5 truncate text-xs text-[#525252]">
              {aboutCopy.portraitCaptionRole}
            </p>
          </div>
          <span className="shrink-0 font-mono text-[13px] font-medium tracking-[0.14em] text-[#525252] tabular-nums">
            KENYA
          </span>
        </div>
      </div>
    </div>
  );
}
