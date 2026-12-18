import { ArrowUpRight, Github, Mail } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { WhatsAppIcon } from './WhatsAppIcon';

interface LandingPageProps {
  onEnterPortfolio: (sectionId?: string) => void;
}

interface LandingProjectPreview {
  index: string;
  title: string;
  domain: string;
  stage: string;
  summary: string;
  stack: string;
  liveUrl?: string;
  liveLabel?: string;
}

const LANDING_PROJECTS: LandingProjectPreview[] = [
  {
    index: '01',
    title: "Michael's Trading Journal",
    domain: 'Trading Technology & MT5',
    stage: 'Live Web App',
    summary:
      'Private MT5 journaling portal (PIP MINIMALIST) for structured trade logging, risk planning and post-trade evaluation alongside XAUUSD study.',
    stack: 'MT5 · XAUUSD · Risk Analytics · Vercel',
    liveUrl: 'https://trading-journal-kappa-six.vercel.app/',
    liveLabel: 'Live App',
  },
  {
    index: '02',
    title: 'Polypharm ADE',
    domain: 'Clinical Decision Support',
    stage: 'Live Clinical Prototype',
    summary:
      'Preventing adverse drug events among elderly patients on polypharmacy using AGS Beers Criteria and STOPP/START guidelines.',
    stack: 'Clinical Pharmacy · Python · FastAPI · React',
    liveUrl: 'https://polypharm-ade.vercel.app/',
    liveLabel: 'Live Prototype',
  },
  {
    index: '03',
    title: 'OpportunityBridge',
    domain: 'Platform Architecture',
    stage: 'Live Web App',
    summary:
      'Digital discovery platform connecting people with scholarships, international careers, grants, internships and learning pathways.',
    stack: 'TypeScript · React · Next.js · FastAPI · PostgreSQL',
    liveUrl: 'https://theopportunitybridge.vercel.app/',
    liveLabel: 'Live App',
  },
  {
    index: '04',
    title: 'AI Automation Systems',
    domain: 'Applied AI & Agentic Workflows',
    stage: 'Implemented Workflows & R&D',
    summary:
      'Production Gemini SSE streaming endpoints, strict JSON-schema validation and composable Python/TypeScript automation pipelines.',
    stack: 'LLM Orchestration · Python · FastAPI · TypeScript',
  },
];

export function LandingPage({ onEnterPortfolio }: LandingPageProps) {
  const goToPortfolio = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId?: string,
  ) => {
    event.preventDefault();
    onEnterPortfolio(sectionId);
  };

  return (
    <main
      id="main-content"
      className="min-h-[100dvh] w-full bg-[#09090D] bg-[radial-gradient(circle_at_50%_20%,rgba(74,7,31,0.52)_0%,rgba(41,8,19,0.45)_28%,#09090D_68%)] px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center">
        {/* Identity & Primary Entry */}
        <section className="flex w-full max-w-2xl flex-col items-center text-center pt-4 sm:pt-8">
          <BrandLogo variant="mark" size="lg" />

          <p className="mt-6 text-xs font-medium tracking-[0.26em] text-[#B79CED] uppercase">
            NAIROBI, KENYA · SOFTWARE ENGINEERING &amp; CLINICAL TECH
          </p>

          <h1 className="mt-3.5 font-display text-3xl font-extrabold tracking-[0.06em] text-silver-luminous sm:text-5xl md:text-6xl [text-wrap:balance]">
            MICHAEL MURIUKI
          </h1>

          <p className="mt-4 text-xs font-medium tracking-[0.18em] text-[#D9D9E0]/85 uppercase sm:tracking-[0.22em]">
            TECHNOLOGY, AI &amp; PHARMACEUTICAL SCIENCES
          </p>

          <div
            aria-hidden="true"
            className="mt-6 h-px w-16 bg-gradient-to-r from-transparent via-[#8063B5]/70 to-transparent"
          />

          <p className="mt-6 max-w-xl font-editorial text-xl italic leading-relaxed text-[#D9D9E0]/95 sm:text-2xl">
            Building Ideas. Engineering Possibilities. Creating Impact.
          </p>

          {/* Primary CTA + Quick Recruiter / Collaborator Actions */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            <a
              href="/portfolio"
              onClick={(e) => goToPortfolio(e)}
              className="action-link action-primary text-xs font-semibold tracking-[0.18em] uppercase whitespace-nowrap"
            >
              <span>OPEN FULL PORTFOLIO</span>
            </a>
            <a
              href="/portfolio#contact"
              onClick={(e) => goToPortfolio(e, 'contact')}
              className="action-link action-secondary text-xs font-semibold tracking-[0.16em] uppercase whitespace-nowrap"
            >
              <span>SEND INQUIRY</span>
            </a>
          </div>

          {/* Direct Channels Row */}
          <nav
            aria-label="Direct links and profiles"
            className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[#D9D9E0]/80"
          >
            <a
              href="mailto:michaelmuriuki707@gmail.com"
              className="action-link action-subtle text-xs font-medium whitespace-nowrap"
            >
              <Mail className="h-3.5 w-3.5 text-[#8063B5]" aria-hidden="true" />
              <span>michaelmuriuki707@gmail.com</span>
            </a>
            <a
              href="https://github.com/Michaelmuriuki97"
              target="_blank"
              rel="noopener noreferrer"
              className="action-link action-subtle text-xs font-medium whitespace-nowrap"
            >
              <Github className="h-3.5 w-3.5 text-[#8063B5]" aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              href="https://wa.me/254797746839"
              target="_blank"
              rel="noopener noreferrer"
              className="action-link action-subtle text-xs font-medium whitespace-nowrap"
            >
              <WhatsAppIcon className="h-3.5 w-3.5 text-[#8063B5]" />
              <span>WhatsApp</span>
            </a>
          </nav>
        </section>

        {/* Flagship Work Snapshot */}
        <section
          aria-labelledby="landing-projects-heading"
          className="mt-14 w-full border-t border-white/10 pt-10 sm:mt-16 sm:pt-12"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] text-[#9F83D5] uppercase">
                Selected Products &amp; Systems
              </p>
              <h2
                id="landing-projects-heading"
                className="mt-1.5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl [text-wrap:balance]"
              >
                Shipped software across clinical safety, opportunity access and AI workflows.
              </h2>
            </div>
            <a
              href="/portfolio#projects"
              onClick={(e) => goToPortfolio(e, 'projects')}
              className="action-link action-subtle w-fit text-xs tracking-[0.12em] uppercase whitespace-nowrap shrink-0"
            >
              <span>All Case Studies</span>
            </a>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
            {LANDING_PROJECTS.map((item) => (
              <article
                key={item.index}
                className="spatial-glass flex flex-col justify-between rounded-2xl p-5 sm:p-6 transition-colors hover:border-[#8063B5]/45"
              >
                <div>
                  <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#D9D9E0]/70">
                    <span className="font-mono tabular-nums text-[#B79CED]">
                      {item.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.domain}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#D9D9E0]/85">{item.stage}</span>
                  </p>

                  <h3 className="mt-2 font-display text-lg font-semibold text-white sm:text-xl">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#D9D9E0]/85">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-5 border-t border-white/[0.08] pt-4">
                  <p className="font-mono text-xs text-[#D9D9E0]/65">
                    {item.stack}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2">
                    <a
                      href="/portfolio#projects"
                      onClick={(e) => goToPortfolio(e, 'projects')}
                      className="action-link action-primary text-xs tracking-[0.1em] uppercase whitespace-nowrap"
                    >
                      <span>View Case Study</span>
                    </a>

                    {item.liveUrl && (
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="action-link action-subtle text-xs font-medium whitespace-nowrap"
                      >
                        <span>{item.liveLabel || 'Live Website'}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#8063B5]" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
